import { attachSpaceshipInput, BenchmarkCamera } from "./camera.js";
import { ENGINES } from "./engines/index.js";
import { measureStage, mountEngine, releaseMounted, runBenchmark } from "./harness.js";
import { detectRefreshRate } from "./probe.js";
import { parseSogMeta } from "./sog.js";
import { formatMarkdown, renderResults } from "./ui.js";

const WARMUP_FRAMES = 60;
const MEASURED_FRAMES = 240;
const $ = (id) => document.getElementById(id);

const dom = Object.fromEntries(
    [
        "fileBtn", "emptyFileBtn", "fileInput", "urlInput", "sogBadge", "camMode", "flipX", "runBtn",
        "emptyState", "previewBar", "previewSelect", "resetCamBtn", "stage", "flyHint", "speedVal",
        "liveHud", "liveEngine", "livePhase", "liveMs", "liveFill", "loadingOverlay", "loadingText",
        "resultsPanel", "runSummary", "tableWrap", "footnote", "copyMdBtn", "copyJsonBtn",
        "toggleResultsBtn", "dropHint",
    ].map((id) => [id, $(id)]),
);

const state = {
    cameraMode: "fly",
    flipX: false,
    sogName: "",
    sogBytes: null,
    sogMeta: null,
    display: { hz: 60, periodMs: 1000 / 60 },
    running: false,
    abort: null,
    lastRun: null,
    preview: { id: ENGINES[0]?.id ?? "", mounted: null, raf: 0, seq: 0, dims: null },
};

const camera = new BenchmarkCamera();
const updateSpeed = () => { dom.speedVal.textContent = camera.speed.toFixed(1); };
attachSpaceshipInput(dom.stage, camera, () => !state.running && Boolean(state.preview.mounted), updateSpeed);

const setBadge = (t) => { dom.sogBadge.textContent = t; dom.sogBadge.classList.toggle("hidden", !t); };
const setLoading = (t) => { dom.loadingText.textContent = t || ""; dom.loadingOverlay.classList.toggle("hidden", !t); };

function syncUi() {
    const hasSog = Boolean(state.sogBytes);
    dom.runBtn.disabled = !hasSog;
    dom.runBtn.textContent = state.running ? "Stop" : "Run";
    dom.runBtn.classList.toggle("danger", state.running);
    dom.runBtn.classList.toggle("primary", !state.running);
    dom.emptyState.classList.toggle("hidden", hasSog || state.running);
    dom.previewBar.classList.toggle("hidden", !hasSog || state.running);
    dom.flyHint.classList.toggle("hidden", !hasSog || state.running);
    dom.copyMdBtn.disabled = !state.lastRun;
    dom.copyJsonBtn.disabled = !state.lastRun;
}

async function stopPreview() {
    state.preview.seq++;
    if (state.preview.raf) { cancelAnimationFrame(state.preview.raf); state.preview.raf = 0; }
    const mounted = state.preview.mounted;
    state.preview.mounted = null;
    await releaseMounted(mounted, dom.stage, false);
}

async function startPreview(engineId) {
    await stopPreview();
    state.preview.id = engineId;
    if (dom.previewSelect.value !== engineId) dom.previewSelect.value = engineId;
    if (!engineId || !state.sogBytes || state.running) return;
    const engine = ENGINES.find((e) => e.id === engineId);
    if (!engine) return;

    const seq = ++state.preview.seq;
    setLoading(`Loading ${engine.name}…`);
    const dims = measureStage(dom.stage);

    try {
        const mounted = await mountEngine(engine, {
            stage: dom.stage, dims, sogBytes: state.sogBytes, sogMeta: state.sogMeta, flipX: state.flipX, track: false,
        });
        if (seq !== state.preview.seq) { await releaseMounted(mounted, dom.stage, false); return; }
        state.preview.mounted = mounted;
        state.preview.dims = dims;
        await mounted.instance.waitReady?.(camera.snapshot(dims.pixelW, dims.pixelH));
        setLoading("");

        let prev = performance.now();
        const tick = (now) => {
            if (seq !== state.preview.seq || state.running) return;
            const dt = Math.min(Math.max((now - prev) / 1000, 0), 0.1);
            prev = now;
            camera.update(dt);
            mounted.instance.render(camera.snapshot(dims.pixelW, dims.pixelH), dt, now);
            state.preview.raf = requestAnimationFrame(tick);
        };
        state.preview.raf = requestAnimationFrame(tick);
    } catch (err) {
        if (seq === state.preview.seq) { setLoading(""); setBadge(`Preview error: ${err?.message || err}`); }
    }
}

async function setSog(name, buffer) {
    const meta = await parseSogMeta(buffer);
    state.sogName = name;
    state.sogBytes = buffer;
    state.sogMeta = meta;
    camera.frameSog(meta, state.flipX);
    updateSpeed();
    setBadge(`${meta.count.toLocaleString()} splats · ${(meta.byteLength / 1048576).toFixed(1)} MB`);
    syncUi();
    if (!state.running) await startPreview(state.preview.id);
}

async function fetchWithProgress(url, onProgress) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const total = Number(res.headers.get("content-length")) || 0;
    if (!res.body || !total) return res.arrayBuffer();
    const reader = res.body.getReader();
    const chunks = [];
    let loaded = 0;
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.byteLength;
        onProgress(loaded, total);
    }
    return new Blob(chunks).arrayBuffer();
}

async function loadUrl(url) {
    setBadge("Downloading…");
    try {
        const buf = await fetchWithProgress(url, (l, t) => setBadge(`Downloading ${Math.round((l / t) * 100)}%`));
        await setSog(url.split("/").pop()?.split("?")[0] || url, buf);
    } catch (err) {
        setBadge(`Load failed: ${err?.message || err}`);
    }
}

async function loadFile(file) {
    if (!file) return;
    setBadge(`Reading ${file.name}…`);
    try { await setSog(file.name, await file.arrayBuffer()); }
    catch (err) { setBadge(`Invalid SOG: ${err?.message || err}`); }
}

async function runSuite() {
    if (state.running) { state.abort?.abort(); return; }
    if (!state.sogBytes) return;

    await stopPreview();
    state.running = true;
    state.abort = new AbortController();
    syncUi();
    dom.liveHud.classList.remove("hidden");
    dom.resultsPanel.classList.remove("hidden", "collapsed");
    dom.toggleResultsBtn.textContent = "Hide";

    const config = { cameraMode: state.cameraMode, flipX: state.flipX, warmupFrames: WARMUP_FRAMES, measuredFrames: MEASURED_FRAMES };
    const partial = [];
    const runMeta = { sogName: state.sogName, sogMeta: state.sogMeta, config, display: state.display, dims: measureStage(dom.stage), results: partial };

    try {
        const out = await runBenchmark({
            engines: ENGINES, stage: dom.stage, sogBytes: state.sogBytes, sogMeta: state.sogMeta,
            camera, config, display: state.display, signal: state.abort.signal,
            onProgress(p) {
                dom.liveEngine.textContent = p.label || "";
                dom.livePhase.textContent = p.phase;
                dom.liveMs.textContent = p.liveMs ? `${p.liveMs.toFixed(1)} ms` : "";
                dom.liveFill.style.width = `${Math.round((p.progress ?? 0) * 100)}%`;
                setLoading(p.busy ? `${p.label ? `${p.label}: ` : ""}${p.phase}…` : "");
            },
            onResult(r) {
                partial.push(r);
                renderResults({ tableWrap: dom.tableWrap, footnote: dom.footnote, summaryEl: dom.runSummary }, runMeta);
            },
        });
        runMeta.dims = out.dims;
        runMeta.env = out.env;
        state.lastRun = runMeta;
        const diagDump = {
            scene: {
                name: runMeta.sogName,
                splats: runMeta.sogMeta.count,
                shBands: runMeta.sogMeta.shBands,
                mb: +(runMeta.sogMeta.byteLength / 1048576).toFixed(2),
                cameraMode: runMeta.config.cameraMode,
                flipX: runMeta.config.flipX,
            },
            dims: runMeta.dims,
            display: runMeta.display,
            env: runMeta.env,
            engines: runMeta.results.map((r) =>
                r.status !== "ok"
                    ? { id: r.id, name: r.name, status: r.status, error: r.error }
                    : {
                          id: r.id,
                          name: r.name,
                          backend: r.backend,
                          sortMode: r.sortMode,
                          workerSorts: r.workerSorts,
                          fps: +r.fps.toFixed(1),
                          low1Fps: +r.low1Fps.toFixed(1),
                          vsyncCapped: r.vsyncCapped,
                          loadMs: Math.round(r.loadMs),
                          rafMs: r.raf ? { mean: +r.raf.mean.toFixed(3), p50: +r.raf.p50.toFixed(3), p95: +r.raf.p95.toFixed(3) } : null,
                          cpuMs: r.cpu ? { mean: +r.cpu.mean.toFixed(3), p50: +r.cpu.p50.toFixed(3), p95: +r.cpu.p95.toFixed(3) } : null,
                          gpuMethod: r.gpuMethod,
                          gpuMs: r.gpu ? { mean: +r.gpu.mean.toFixed(3), p50: +r.gpu.p50.toFixed(3), p95: +r.gpu.p95.toFixed(3), n: r.gpu.count } : null,
                          vramPeakMb: r.memory ? +(r.memory.vramPeakBytes / 1048576).toFixed(1) : null,
                          diag: r.diag,
                      },
            ),
        };
        console.table(
            diagDump.engines.map((e) => ({
                engine: e.name,
                backend: e.backend,
                sort: e.sortMode,
                fps: e.fps,
                jitterMs: e.diag?.rafJitter?.mean ?? null,
                gpuMethod: e.gpuMethod,
                gpuMeanMs: e.gpuMs?.mean ?? null,
                sumMs: e.diag?.timer?.sumMs?.mean ?? null,
                compMs: e.diag?.timer?.computeMs?.mean ?? null,
                rendMs: e.diag?.timer?.renderMs?.mean ?? null,
                cpuMs: e.cpuMs?.mean ?? null,
                submits: e.diag?.frameProfile?.submits ?? null,
                queueDoneMs: e.diag?.frameProfile?.queueDoneMs ?? null,
                subgroups: e.diag?.deviceFeatures?.includes("subgroups") ?? null,
                f16: e.diag?.deviceFeatures?.includes("shader-f16") ?? null,
            })),
        );
        console.log("[SOG-BENCH-DIAG]\n" + JSON.stringify(diagDump, null, 2));
    } finally {
        state.running = false;
        state.abort = null;
        dom.liveHud.classList.add("hidden");
        setLoading("");
        syncUi();
        if (state.preview.id) await startPreview(state.preview.id);
    }
}

for (const e of ENGINES) dom.previewSelect.appendChild(Object.assign(document.createElement("option"), { value: e.id, textContent: e.name }));
dom.previewSelect.value = state.preview.id;

const pickFile = () => dom.fileInput.click();
dom.fileBtn.onclick = pickFile;
dom.emptyFileBtn.onclick = pickFile;
dom.fileInput.onchange = (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void loadFile(f); };
dom.urlInput.onkeydown = (e) => { if (e.key === "Enter" && dom.urlInput.value.trim()) void loadUrl(dom.urlInput.value.trim()); };
dom.camMode.onclick = (e) => {
    const btn = e.target.closest("button[data-mode]");
    if (!btn || state.running) return;
    state.cameraMode = btn.dataset.mode;
    for (const b of dom.camMode.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === btn));
};
dom.flipX.onchange = async () => {
    state.flipX = dom.flipX.checked;
    if (state.sogMeta) { camera.frameSog(state.sogMeta, state.flipX); updateSpeed(); }
    if (!state.running && state.sogBytes) await startPreview(state.preview.id);
};
dom.previewSelect.onchange = () => void startPreview(dom.previewSelect.value);
dom.resetCamBtn.onclick = () => camera.reset();
dom.runBtn.onclick = () => void runSuite();
dom.toggleResultsBtn.onclick = () => {
    dom.toggleResultsBtn.textContent = dom.resultsPanel.classList.toggle("collapsed") ? "Show" : "Hide";
};

const flashCopy = async (btn, label, text) => {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = label; }, 1200);
};
dom.copyMdBtn.onclick = () => state.lastRun && void flashCopy(dom.copyMdBtn, "Copy MD", formatMarkdown(state.lastRun));
dom.copyJsonBtn.onclick = () =>
    state.lastRun &&
    void flashCopy(dom.copyJsonBtn, "Copy JSON", JSON.stringify({
        ...state.lastRun,
        results: state.lastRun.results.map(({ rafSeries: _s, ...rest }) => rest),
    }, null, 2));

let dragDepth = 0;
window.addEventListener("dragenter", (e) => { e.preventDefault(); if (++dragDepth === 1) dom.dropHint.classList.remove("hidden"); });
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; dom.dropHint.classList.add("hidden"); } });
window.addEventListener("drop", (e) => {
    e.preventDefault(); dragDepth = 0; dom.dropHint.classList.add("hidden");
    const f = [...(e.dataTransfer?.files ?? [])].find((x) => x.name.toLowerCase().endsWith(".sog"));
    if (f) void loadFile(f);
});

new ResizeObserver(() => {
    if (!state.running && state.preview.mounted && state.preview.dims) {
        const next = measureStage(dom.stage);
        if (next.pixelW !== state.preview.dims.pixelW || next.pixelH !== state.preview.dims.pixelH) {
            void startPreview(state.preview.id);
        }
    }
}).observe(dom.stage);

syncUi();
globalThis.graciaBenchmark = { state, run: runSuite, loadUrl, preview: startPreview };
state.display = await detectRefreshRate();
