import { collectEnvironmentInfo, createGpuTimer, createProbe, isVsyncCapped, profileWebGPUFrame, summarizeMs } from "./probe.js";

const COOLDOWN_MS = 350;
const GPU_WARMUP_MS = 750;
const FIRST_FRAME_TIMEOUT_MS = 8000;

/** Shared context attributes handed to every engine so all engines initialize the exact same environment. */
export const CONTEXT_OPTS = Object.freeze({
    antialias: false,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
});

const WARMUP_WGSL = `
@group(0) @binding(0) var<storage, read_write> data: array<f32>;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
    let i = id.x;
    if (i >= arrayLength(&data)) { return; }
    var x = f32(i) * 0.0001 + data[i];
    for (var k = 0u; k < 64u; k++) { x = sin(x) * cos(x) + 0.5; }
    data[i] = x;
}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

let probeCtx = null;
function canvasHasVisiblePixels(canvas) {
    try {
        if (!probeCtx) {
            const c = Object.assign(document.createElement("canvas"), { width: 16, height: 16 });
            probeCtx = c.getContext("2d", { willReadFrequently: true });
        }
        probeCtx.fillStyle = "#000";
        probeCtx.fillRect(0, 0, 16, 16);
        probeCtx.drawImage(canvas, 0, 0, 16, 16);
        const d = probeCtx.getImageData(0, 0, 16, 16).data;
        for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 6) return true;
        return false;
    } catch {
        return true;
    }
}

/** Measures stage backing dimensions once so every engine renders identical canvas dimensions. */
export function measureStage(stage) {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.max(320, Math.round(rect.width));
    const cssH = Math.max(240, Math.round(rect.height));
    return { cssW, cssH, dpr, pixelW: Math.floor(cssW * dpr), pixelH: Math.floor(cssH * dpr) };
}

/**
 * Mounts one engine inside a fresh canvas with the shared frozen environment and runtime probe.
 * Used identically by both interactive preview and the benchmark suite.
 */
export async function mountEngine(engine, { stage, dims, sogBytes, sogMeta, flipX, track = false, isolate = true }) {
    stage.replaceChildren();
    const canvas = Object.assign(document.createElement("canvas"), { width: dims.pixelW, height: dims.pixelH });
    canvas.style.width = `${dims.cssW}px`;
    canvas.style.height = `${dims.cssH}px`;
    stage.appendChild(canvas);

    // Allocate the isolated input copy before installing the probe and never retain env on mounted.
    const env = Object.freeze({
        canvas,
        cssWidth: dims.cssW,
        cssHeight: dims.cssH,
        width: dims.pixelW,
        height: dims.pixelH,
        dpr: dims.dpr,
        sogBytes: isolate ? sogBytes.slice(0) : sogBytes,
        sogMeta,
        flipX,
        contextOpts: CONTEXT_OPTS,
    });
    const probe = createProbe(canvas, track);

    try {
        const instance = await engine.create(env);
        if (!track) probe.unhook();
        return { canvas, instance, probe };
    } catch (err) {
        await releaseMounted({ instance: null, probe }, stage, false);
        throw err;
    }
}

/** Disposes an engine, destroys every GPU device/WebGL context it opened, and verifies stage cleanup. */
export async function releaseMounted(mounted, stage, cooldown = true) {
    if (!mounted) { stage.replaceChildren(); return; }
    mounted.gpuTimer?.dispose();
    try { await mounted.instance?.dispose(); } catch {}

    for (const dev of mounted.probe?.allDevices ?? []) {
        try { await dev.queue.onSubmittedWorkDone(); } catch {}
        try { dev.destroy(); await Promise.race([dev.lost, sleep(500)]); } catch {}
    }
    for (const gl of mounted.probe?.allGl ?? []) {
        try {
            gl.finish();
            if (!gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {}
    }

    mounted.probe?.unhook();
    stage.replaceChildren();
    if (stage.childElementCount !== 0) throw new Error("Stage cleanup verification failed");
    if (cooldown) {
        globalThis.gc?.();
        await nextFrame();
        await nextFrame();
        await sleep(COOLDOWN_MS);
    }
}

async function warmupGpu(signal, onProgress) {
    const report = (p) => onProgress({ label: "GPU", phase: "warming up GPU", busy: true, progress: p });
    report(0);
    const t0 = performance.now();

    if (navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
        const dev = adapter ? await adapter.requestDevice() : null;
        if (dev) {
            const count = 262144;
            const buf = dev.createBuffer({ size: count * 4, usage: GPUBufferUsage.STORAGE });
            const pipe = dev.createComputePipeline({
                layout: "auto",
                compute: { module: dev.createShaderModule({ code: WARMUP_WGSL }), entryPoint: "main" },
            });
            const bg = dev.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
            try {
                while (performance.now() - t0 < GPU_WARMUP_MS) {
                    if (signal.aborted) throw new DOMException("Aborted", "AbortError");
                    const enc = dev.createCommandEncoder();
                    const pass = enc.beginComputePass();
                    pass.setPipeline(pipe); pass.setBindGroup(0, bg); pass.dispatchWorkgroups(count / 64); pass.end();
                    dev.queue.submit([enc.finish()]);
                    await dev.queue.onSubmittedWorkDone();
                    report(Math.min(1, (performance.now() - t0) / GPU_WARMUP_MS));
                }
            } finally {
                buf.destroy();
                dev.destroy();
            }
            await sleep(150);
            return;
        }
    }

    const c = Object.assign(document.createElement("canvas"), { width: 512, height: 512 });
    const gl = c.getContext("webgl2", { powerPreference: "high-performance" });
    if (gl) {
        try {
            while (performance.now() - t0 < GPU_WARMUP_MS) {
                if (signal.aborted) throw new DOMException("Aborted", "AbortError");
                gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.finish();
                await nextFrame();
            }
        } finally {
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
    }
    await sleep(150);
}

async function waitForFirstFrame(mounted, camera, dims, config, signal) {
    camera.setStep(0, config.measuredFrames, config.cameraMode);
    const cam = camera.snapshot(dims.pixelW, dims.pixelH);
    await mounted.instance.waitReady?.(cam);

    const dev = mounted.instance.backend === "WebGPU" ? mounted.probe.primaryDevice : null;
    const deadline = performance.now() + FIRST_FRAME_TIMEOUT_MS;
    while (performance.now() < deadline) {
        if (signal.aborted) throw new DOMException("Aborted", "AbortError");
        const now = await nextFrame();
        mounted.instance.render(cam, 1 / 60, now);
        if (canvasHasVisiblePixels(mounted.canvas)) {
            if (dev) await dev.queue.onSubmittedWorkDone();
            await nextFrame();
            return;
        }
        if (dev) await dev.queue.onSubmittedWorkDone();
    }
}

async function measureEngine({ engine, stage, dims, sogBytes, sogMeta, camera, config, display, signal, onProgress }) {
    const say = (phase, busy, progress = 0, liveMs = 0) =>
        onProgress({ engineId: engine.id, label: engine.name, phase, busy, progress, liveMs });

    say("loading", true, 0);
    // Isolate buffer before timing so loadMs measures engine decoding, not harness copy.
    const isolatedBytes = sogBytes.slice(0);
    const tLoad0 = performance.now();
    let mounted = null;

    try {
        mounted = await mountEngine(engine, { stage, dims, sogBytes: isolatedBytes, sogMeta, flipX: config.flipX, track: true, isolate: false });
        mounted.gpuTimer = createGpuTimer(mounted.probe, mounted.instance.backend);

        say("waiting first frame", true, 0);
        await waitForFirstFrame(mounted, camera, dims, config, signal);
        const loadMs = performance.now() - tLoad0;
        const actualWidth = mounted.canvas.width;
        const actualHeight = mounted.canvas.height;

        const rafSamples = [], cpuSamples = [];
        const total = config.warmupFrames + config.measuredFrames;
        let prevNow = 0;
        let workerStart = 0;

        for (let step = 0; step < total; step++) {
            if (signal.aborted) throw new DOMException("Aborted", "AbortError");
            const now = await nextFrame();
            const dt = prevNow ? Math.min(Math.max((now - prevNow) / 1000, 0), 0.1) : 1 / 60;
            const idx = step - config.warmupFrames;
            const recording = idx >= 0;
            if (idx === 0) workerStart = mounted.probe.workerMessages;
            if (idx > 0 && prevNow) rafSamples.push(now - prevNow);
            prevNow = now;

            camera.setStep(idx, config.measuredFrames, config.cameraMode);
            const cam = camera.snapshot(dims.pixelW, dims.pixelH);

            mounted.gpuTimer.begin(recording);
            const tCpu0 = performance.now();
            mounted.instance.render(cam, dt, now);
            const cpuMs = performance.now() - tCpu0;
            mounted.gpuTimer.end();
            mounted.gpuTimer.poll();

            if (recording) cpuSamples.push(cpuMs);
            if (step % 10 === 0 || step === total - 1) {
                say(recording ? "measuring" : "warmup", false, (step + 1) / total, rafSamples.at(-1) ?? 0);
            }
        }
        if (config.measuredFrames > 0 && !signal.aborted) {
            const endNow = await nextFrame();
            if (prevNow) rafSamples.push(endNow - prevNow);
        }

        const workerSorts = Math.max(0, mounted.probe.workerMessages - workerStart);
        const memory = mounted.probe.snapshot();
        await mounted.gpuTimer.flush();

        const raf = summarizeMs(rafSamples);
        const rafDeltas = [];
        for (let i = 1; i < rafSamples.length; i++) rafDeltas.push(Math.abs(rafSamples[i] - rafSamples[i - 1]));
        const rafJitter = summarizeMs(rafDeltas, { allowZero: true });
        const cpu = summarizeMs(cpuSamples, { allowZero: true });
        const gpu = summarizeMs(mounted.gpuTimer.samples);
        const gpuMethod = gpu ? mounted.gpuTimer.method : null;
        const gpuPasses = mounted.gpuTimer.avgPasses ?? 0;
        const gpuPassOverflow = mounted.gpuTimer.passOverflow ?? 0;
        const timerDiag = mounted.gpuTimer.diagnostics?.() ?? null;
        const dev = mounted.probe.primaryDevice;
        const deviceFeatures = dev?.features ? [...dev.features].sort() : null;

        // Capture a 1-frame WebGPU command breakdown after measurement so timed frames stay untouched.
        let frameProfile = null;
        if (!signal.aborted && mounted.instance.backend === "WebGPU" && dev) {
            mounted.gpuTimer.dispose();
            mounted.gpuTimer = null;
            const now = await nextFrame();
            camera.setStep(0, config.measuredFrames, config.cameraMode);
            const cam = camera.snapshot(dims.pixelW, dims.pixelH);
            frameProfile = await mounted.probe.withoutTracking(() =>
                profileWebGPUFrame(dev, () => mounted.instance.render(cam, 1 / 60, now)),
            ).catch((e) => ({ error: String(e) }));
        }

        const sortMode = mounted.instance.sortMode ?? (mounted.instance.backend === "WebGPU" ? "GPU" : "CPU");
        const gpuErrors = mounted.probe.gpuErrors;
        return {
            id: engine.id,
            name: engine.name,
            status: "ok",
            backend: mounted.instance.backend,
            sortMode,
            workerSorts,
            gpuPasses,
            gpuPassOverflow,
            splatCount: mounted.instance.splatCount ?? sogMeta.count,
            cutSplats: mounted.instance.cutSplats ?? 0,
            loadMs,
            actualWidth,
            actualHeight,
            resolutionMatch: actualWidth === dims.pixelW && actualHeight === dims.pixelH,
            raf,
            cpu,
            gpu,
            gpuMethod,
            fps: raf ? 1000 / raf.mean : 0,
            low1Fps: raf ? 1000 / raf.p99 : 0,
            estGpuFps: gpu ? 1000 / gpu.mean : null,
            vsyncCapped: isVsyncCapped(raf, gpu, display),
            memory,
            diag: {
                deviceFeatures,
                rafJitter: rafJitter
                    ? { mean: +rafJitter.mean.toFixed(2), p95: +rafJitter.p95.toFixed(2), max: +rafJitter.max.toFixed(2) }
                    : null,
                timer: timerDiag,
                frameProfile,
                ...(gpuErrors.length ? { gpuErrors } : {}),
            },
            rafSeries: rafSamples,
        };
    } finally {
        say("releasing resources", true, 1);
        await releaseMounted(mounted, stage, true);
    }
}

/** Preloads bundles, warms up the GPU, then benchmarks every registered engine sequentially in the same environment. */
export async function runBenchmark({ engines, stage, sogBytes, sogMeta, camera, config, display, signal, onProgress, onResult }) {
    const dims = measureStage(stage);
    const env = await collectEnvironmentInfo();
    const results = [];
    camera.clearInput();
    camera.captureAnchor();

    try {
        for (let i = 0; i < engines.length; i++) {
            if (signal.aborted) break;
            const e = engines[i];
            if (!e.preload) continue;
            onProgress({ engineId: e.id, label: e.name, phase: "preloading bundle", busy: true, progress: i / engines.length });
            try { await e.preload(); } catch {}
        }
        if (!signal.aborted) await warmupGpu(signal, onProgress);

        for (const engine of engines) {
            if (signal.aborted) break;
            let result;
            try {
                result = await measureEngine({ engine, stage, dims, sogBytes, sogMeta, camera, config, display, signal, onProgress });
            } catch (err) {
                if (err?.name === "AbortError") break;
                result = { id: engine.id, name: engine.name, status: "error", error: err?.message || String(err) };
            }
            results.push(result);
            onResult(result);
        }
    } finally {
        camera.restoreAnchor();
    }
    return { dims, env, results };
}
