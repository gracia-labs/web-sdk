const fmtMs = (v) => (Number.isFinite(v) ? v.toFixed(2) : "—");
const fmtFps = (v) => (Number.isFinite(v) && v > 0 ? Math.round(v).toLocaleString() : "—");
const fmtMb = (b) => (Number.isFinite(b) ? (b / 1048576).toFixed(1) : "—");

function el(tag, attrs = {}, children = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else if (v !== undefined && v !== null) n.setAttribute(k, String(v));
    }
    for (const c of children) if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    return n;
}

function sparkline(series, targetMs) {
    const w = 104, h = 24;
    const c = el("canvas", { class: "spark", width: w, height: h });
    const ctx = c.getContext("2d");
    if (!series?.length) return c;
    const maxV = Math.max(targetMs * 2, ...series, 1);
    const bw = w / series.length;
    for (let i = 0; i < series.length; i++) {
        const v = series[i];
        const bh = Math.max(1, (v / maxV) * h);
        ctx.fillStyle = v > targetMs * 1.4 ? "#f87171" : v > targetMs * 1.1 ? "#fbbf24" : "#38bdf8";
        ctx.fillRect(i * bw, h - bh, Math.max(1, bw - 0.3), bh);
    }
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.fillRect(0, Math.round(h - (targetMs / maxV) * h), w, 1);
    return c;
}

const fmtVram = (m) =>
    m ? { main: `${fmtMb(m.vramLiveBytes)} / ${fmtMb(m.vramPeakBytes)} MB`, sub: `buf ${fmtMb(m.vramBufBytes)} · tex ${fmtMb(m.vramTexBytes)}` }
      : { main: "—", sub: "" };

const gpuRatio = (r, bestGpu) => {
    if (!r.gpu || !(bestGpu > 0)) return "";
    const x = r.gpu.mean / bestGpu;
    return x <= 1.02 ? "1.0×" : `${x.toFixed(2)}×`;
};

const sortTag = (r, measuredFrames) => {
    if (r.sortMode === "CPU") {
        return r.workerSorts > 0 && measuredFrames > 0
            ? `CPU sort (${r.workerSorts}/${measuredFrames})`
            : "CPU sort";
    }
    return "GPU sort";
};

function renderRow(r, bestGpu, periodMs, measuredFrames) {
    if (r.status !== "ok") {
        return el("tr", { class: "err" }, [
            el("td", {}, [el("span", { class: "eng-name", text: r.name })]),
            el("td", { colspan: 7, text: `Error: ${r.error}` }),
        ]);
    }
    const vram = fmtVram(r.memory);
    const gpuBest = Boolean(r.gpu && r.gpu.mean === bestGpu);
    const ratio = gpuRatio(r, bestGpu);
    const resWarn = r.resolutionMatch === false ? ` · ${r.actualWidth}×${r.actualHeight}!` : "";
    const overflowWarn = r.gpuPassOverflow > 0 ? ` · ${r.gpuPassOverflow} pass overflow!` : "";

    return el("tr", { class: gpuBest ? "best" : "" }, [
        el("td", {}, [
            el("span", { class: "eng-name", text: r.name }),
            el("span", { class: `tag ${r.backend === "WebGPU" ? "wgpu" : "wgl"}`, text: r.backend }),
            el("span", { class: "tag method", text: sortTag(r, measuredFrames) }),
            el("span", { class: "eng-sub", text: `${(r.splatCount ?? 0).toLocaleString()} splats${r.cutSplats ? ` (${r.cutSplats.toLocaleString()} cut)` : ""}${resWarn}${overflowWarn}` }),
        ]),
        el("td", { text: `${Math.round(r.loadMs)} ms` }),
        el("td", {}, [
            el("span", { text: `${fmtFps(r.fps)} fps` }),
            r.vsyncCapped ? el("span", { class: "tag vsync", text: "VSync" }) : null,
            el("span", { class: "subval", text: `1% low ${fmtFps(r.low1Fps)} fps` }),
        ]),
        el("td", {}, [
            el("span", { text: `${fmtMs(r.raf?.mean)} ms` }),
            el("span", { class: "subval", text: `p50 ${fmtMs(r.raf?.p50)} · p95 ${fmtMs(r.raf?.p95)} · p99 ${fmtMs(r.raf?.p99)}` }),
        ]),
        el("td", {}, [
            el("span", { text: `${fmtMs(r.cpu?.mean)} ms` }),
            el("span", { class: "subval", text: `p50 ${fmtMs(r.cpu?.p50)} · p95 ${fmtMs(r.cpu?.p95)}` }),
        ]),
        el("td", { class: gpuBest ? "best-cell" : "" }, [
            el("span", { text: r.gpu ? `${fmtMs(r.gpu.mean)} ms` : "N/A" }),
            ratio ? el("span", { class: "tag method", text: ratio }) : null,
            r.gpuMethod ? el("span", { class: "tag method", text: r.gpuMethod }) : null,
            el("span", { class: "subval", text: r.gpu ? `p50 ${fmtMs(r.gpu.p50)} · p95 ${fmtMs(r.gpu.p95)} · ~${fmtFps(r.estGpuFps)} fps` : "no browser GPU timer" }),
        ]),
        el("td", {}, [
            el("span", { text: vram.main }),
            el("span", { class: "subval", text: vram.sub }),
        ]),
        el("td", {}, [sparkline(r.rafSeries, periodMs)]),
    ]);
}

function stat(label, val, sub, hl = false) {
    return el("div", { class: `m-stat${hl ? " best-cell" : ""}` }, [
        el("span", { class: "m-lbl", text: label }),
        el("span", { class: "m-val", text: val }),
        sub ? el("span", { class: "m-sub", text: sub }) : null,
    ]);
}

function renderCard(r, bestGpu, measuredFrames) {
    if (r.status !== "ok") {
        return el("div", { class: "m-card err" }, [
            el("div", { class: "m-head" }, [el("span", { class: "eng-name", text: r.name })]),
            el("div", { class: "m-err", text: `Error: ${r.error}` }),
        ]);
    }
    const vram = fmtVram(r.memory);
    const gpuBest = Boolean(r.gpu && r.gpu.mean === bestGpu);
    const ratio = gpuRatio(r, bestGpu);
    return el("div", { class: `m-card${gpuBest ? " best" : ""}` }, [
        el("div", { class: "m-head" }, [
            el("div", {}, [
                el("span", { class: "eng-name", text: r.name }),
                el("span", { class: `tag ${r.backend === "WebGPU" ? "wgpu" : "wgl"}`, text: r.backend }),
                el("span", { class: "tag method", text: sortTag(r, measuredFrames) }),
                r.vsyncCapped ? el("span", { class: "tag vsync", text: "VSync" }) : null,
            ]),
            el("span", { class: "eng-sub", text: `${(r.splatCount ?? 0).toLocaleString()} splats` }),
        ]),
        el("div", { class: "m-grid" }, [
            stat("GPU Time", r.gpu ? `${fmtMs(r.gpu.mean)} ms${ratio ? ` (${ratio})` : ""}` : "N/A",
                r.gpu ? `${r.gpuMethod} · p95 ${fmtMs(r.gpu.p95)} · ~${fmtFps(r.estGpuFps)} fps` : "no browser GPU timer", gpuBest),
            stat("Delivered FPS", `${fmtFps(r.fps)} fps`, `1% low ${fmtFps(r.low1Fps)} fps`),
            stat("Frame Time", `${fmtMs(r.raf?.mean)} ms`, `p50 ${fmtMs(r.raf?.p50)} · p95 ${fmtMs(r.raf?.p95)} · p99 ${fmtMs(r.raf?.p99)}`),
            stat("CPU Submit", `${fmtMs(r.cpu?.mean)} ms`, `p50 ${fmtMs(r.cpu?.p50)} · p95 ${fmtMs(r.cpu?.p95)}`),
            stat("VRAM (Live / Peak)", vram.main, vram.sub),
            stat("Load (1st frame)", `${Math.round(r.loadMs)} ms`, ""),
        ]),
    ]);
}

/** Renders desktop comparison table and mobile stacked cards. */
export function renderResults({ tableWrap, footnote, summaryEl }, run) {
    const { results, dims, sogName, sogMeta, config, display } = run;
    const dprStr = Number(dims.dpr.toFixed(2));
    summaryEl.textContent =
        `${sogName} (${sogMeta.count.toLocaleString()} splats, SH${sogMeta.shBands}) · ` +
        `${dims.pixelW}×${dims.pixelH} @${dprStr}x · ~${display.hz} Hz · ` +
        `${config.cameraMode} (${config.warmupFrames}w + ${config.measuredFrames}f)`;

    const withGpu = results.filter((r) => r.status === "ok" && r.gpu);
    const bestGpu = withGpu.length ? Math.min(...withGpu.map((r) => r.gpu.mean)) : -1;

    const headers = ["Engine", "Load", "Delivered FPS", "Frame Time", "CPU Submit", "GPU Time", "VRAM (Live / Peak)", "Pace"];
    const table = el("table", { class: "bench" }, [
        el("thead", {}, [el("tr", {}, headers.map((h) => el("th", { text: h })))]),
        el("tbody", {}, results.map((r) => renderRow(r, bestGpu, display.periodMs, config.measuredFrames))),
    ]);
    const cards = el("div", { class: "cards-list" }, results.map((r) => renderCard(r, bestGpu, config.measuredFrames)));
    tableWrap.replaceChildren(table, cards);

    footnote.textContent =
        `rAF is VSync-limited (~${display.hz} Hz); compare GPU Time (ms) when VSync-capped. ` +
        `WebGPU "GPU pass" sums active compute + render passes (includes GPU sorting); ` +
        `WebGL2 "GL timer" measures frame GPU work (excludes async CPU worker sorting; unavailable on Safari/WebKit). ` +
        `Fly forces continuous sorting; Static lets engines skip sorting when idle. ` +
        `VRAM = tracked live/peak GPU buffers + textures.`;
}

/** Formats a benchmark run as a Markdown table. */
export function formatMarkdown(run) {
    const { results, dims, sogName, sogMeta, config, display } = run;
    const lines = [
        "### SOG Benchmark",
        `- **Scene:** ${sogName} (${sogMeta.count.toLocaleString()} splats, SH${sogMeta.shBands}, ${(sogMeta.byteLength / 1048576).toFixed(2)} MB)`,
        `- **Canvas:** ${dims.pixelW}×${dims.pixelH} (DPR ${Number(dims.dpr.toFixed(2))}) · Display ~${display.hz} Hz · Camera: ${config.cameraMode} (${config.warmupFrames}w + ${config.measuredFrames}f)`,
        "",
        "| Engine | Backend | Sort | Load (ms) | FPS (1% low) | Frame mean / p50 / p95 / p99 (ms) | CPU mean / p95 (ms) | GPU mean / p95 (ms) | Est. GPU FPS | VRAM Live / Peak (MB) |",
        "| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ];
    for (const r of results) {
        if (r.status !== "ok") {
            lines.push(`| ${r.name} | Error: ${r.error} | — | — | — | — | — | — | — | — |`);
            continue;
        }
        const vs = r.vsyncCapped ? " (VSync)" : "";
        const gpu = r.gpu ? `${fmtMs(r.gpu.mean)} / ${fmtMs(r.gpu.p95)} (${r.gpuMethod})` : "N/A";
        const vram = r.memory ? `${fmtMb(r.memory.vramLiveBytes)} / ${fmtMb(r.memory.vramPeakBytes)}` : "—";
        lines.push(
            `| ${r.name} | ${r.backend} | ${sortTag(r, config.measuredFrames)} | ${Math.round(r.loadMs)} | ${fmtFps(r.fps)}${vs} (${fmtFps(r.low1Fps)}) | ${fmtMs(r.raf?.mean)} / ${fmtMs(r.raf?.p50)} / ${fmtMs(r.raf?.p95)} / ${fmtMs(r.raf?.p99)} | ${fmtMs(r.cpu?.mean)} / ${fmtMs(r.cpu?.p95)} | ${gpu} | ${fmtFps(r.estGpuFps)} | ${vram} |`,
        );
    }
    return lines.join("\n");
}
