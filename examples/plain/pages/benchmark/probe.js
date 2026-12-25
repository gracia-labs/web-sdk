const MAX_PASSES = 256;
const SLOT_COUNT = 8;

const WGPU_BPP = {
    r8unorm: 1, r8snorm: 1, r8uint: 1, r8sint: 1, stencil8: 1,
    r16uint: 2, r16sint: 2, r16float: 2, rg8unorm: 2, rg8snorm: 2, rg8uint: 2, rg8sint: 2, depth16unorm: 2,
    r32uint: 4, r32sint: 4, r32float: 4, rg16uint: 4, rg16sint: 4, rg16float: 4,
    rgba8unorm: 4, "rgba8unorm-srgb": 4, rgba8snorm: 4, rgba8uint: 4, rgba8sint: 4,
    bgra8unorm: 4, "bgra8unorm-srgb": 4, rgb10a2uint: 4, rgb10a2unorm: 4, rg11b10ufloat: 4, rgb9e5ufloat: 4,
    depth24plus: 4, "depth24plus-stencil8": 4, depth32float: 4,
    rg32uint: 8, rg32sint: 8, rg32float: 8, rgba16uint: 8, rgba16sint: 8, rgba16float: 8, "depth32float-stencil8": 8,
    rgba32uint: 16, rgba32sint: 16, rgba32float: 16,
};

const pct = (s, p) => s[Math.min(s.length - 1, Math.max(0, Math.floor((s.length - 1) * p)))];

/** Summarizes finite millisecond samples into mean/min/max and p50/p95/p99. */
export function summarizeMs(values, { allowZero = false } = {}) {
    const clean = values.filter((v) => Number.isFinite(v) && (allowZero ? v >= 0 : v > 0));
    if (!clean.length) return null;
    clean.sort((a, b) => a - b);
    let sum = 0;
    for (const v of clean) sum += v;
    return {
        count: clean.length,
        mean: sum / clean.length,
        min: clean[0],
        max: clean[clean.length - 1],
        p50: pct(clean, 0.5),
        p95: pct(clean, 0.95),
        p99: pct(clean, 0.99),
    };
}

/** Estimates display refresh rate from a short empty rAF burst. */
export function detectRefreshRate(durationMs = 420) {
    return new Promise((resolve) => {
        const deltas = [];
        let prev = 0, start = 0;
        const tick = (now) => {
            if (!start) start = now;
            if (prev) deltas.push(now - prev);
            prev = now;
            if (now - start >= durationMs && deltas.length >= 12) {
                const s = summarizeMs(deltas);
                resolve({ hz: s ? Math.round(1000 / s.p50) : 60, periodMs: s ? s.p50 : 1000 / 60 });
                return;
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
}

/** True when rAF cadence sits on the display refresh period while GPU work finishes below it. */
export function isVsyncCapped(raf, gpu, display) {
    if (!raf || !display?.periodMs) return false;
    if (Math.abs(raf.p50 / display.periodMs - 1) >= 0.06) return false;
    return !gpu || gpu.p50 < display.periodMs * 0.85;
}

function wgpuTexBytes(desc) {
    const sz = desc?.size;
    if (!sz) return 0;
    const w = Array.isArray(sz) ? sz[0] : (sz.width ?? 1);
    const h = Array.isArray(sz) ? (sz[1] ?? 1) : (sz.height ?? 1);
    const d = Array.isArray(sz) ? (sz[2] ?? 1) : (sz.depthOrArrayLayers ?? 1);
    const bpp = WGPU_BPP[desc.format] ?? 4;
    const samples = desc.sampleCount ?? 1;
    const mips = desc.mipLevelCount ?? 1;
    let total = 0;
    for (let m = 0; m < mips; m++) {
        total += Math.max(1, w >> m) * Math.max(1, h >> m) * (desc.dimension === "3d" ? Math.max(1, d >> m) : d) * bpp * samples;
    }
    return total;
}

function glBpp(gl, internal, fmt, type) {
    const known = {
        [gl.R8]: 1, [gl.R8_SNORM]: 1, [gl.R8UI]: 1, [gl.R8I]: 1,
        [gl.RG8]: 2, [gl.RG8_SNORM]: 2, [gl.RG8UI]: 2, [gl.RG8I]: 2, [gl.R16F]: 2, [gl.R16UI]: 2, [gl.R16I]: 2, [gl.DEPTH_COMPONENT16]: 2,
        [gl.RGB8]: 3, [gl.SRGB8]: 3, [gl.RGB8UI]: 3, [gl.RGB8I]: 3,
        [gl.RGBA8]: 4, [gl.SRGB8_ALPHA8]: 4, [gl.RGBA8_SNORM]: 4, [gl.RGBA8UI]: 4, [gl.RGBA8I]: 4,
        [gl.RG16F]: 4, [gl.RG16UI]: 4, [gl.RG16I]: 4, [gl.R32F]: 4, [gl.R32UI]: 4, [gl.R32I]: 4,
        [gl.RGB10_A2]: 4, [gl.RGB10_A2UI]: 4, [gl.R11F_G11F_B10F]: 4, [gl.RGB9_E5]: 4,
        [gl.DEPTH_COMPONENT24]: 4, [gl.DEPTH_COMPONENT32F]: 4, [gl.DEPTH24_STENCIL8]: 4,
        [gl.RGB16F]: 6, [gl.RGB16UI]: 6, [gl.RGB16I]: 6,
        [gl.RGBA16F]: 8, [gl.RGBA16UI]: 8, [gl.RGBA16I]: 8, [gl.RG32F]: 8, [gl.RG32UI]: 8, [gl.RG32I]: 8, [gl.DEPTH32F_STENCIL8]: 8,
        [gl.RGB32F]: 12, [gl.RGB32UI]: 12, [gl.RGB32I]: 12,
        [gl.RGBA32F]: 16, [gl.RGBA32UI]: 16, [gl.RGBA32I]: 16,
    }[internal];
    if (known) return known;
    const comps = [gl.RED, gl.RED_INTEGER, gl.ALPHA, gl.LUMINANCE].includes(fmt) ? 1
        : [gl.RG, gl.RG_INTEGER, gl.LUMINANCE_ALPHA].includes(fmt) ? 2
        : [gl.RGB, gl.RGB_INTEGER].includes(fmt) ? 3 : 4;
    const elem = [gl.FLOAT, gl.UNSIGNED_INT, gl.INT].includes(type) ? 4
        : [gl.HALF_FLOAT, gl.UNSIGNED_SHORT, gl.SHORT].includes(type) ? 2 : 1;
    return comps * elem;
}

const mipSum = (base, levels) => {
    let total = 0, cur = base;
    for (let i = 0; i < Math.max(1, levels); i++) { total += cur; cur = Math.max(1, cur / 4); }
    return Math.round(total);
};

/**
 * Intercepts GPU devices and WebGL2 contexts for one engine run to track live/peak VRAM
 * transparently so engines never need instrumentation code.
 */
export function createProbe(targetCanvas, trackAllocations = true) {
    let bufBytes = 0, texBytes = 0, peakVram = 0;
    let paused = false;
    let workerMsgs = 0;
    const devices = [], glContexts = [], cleanups = [];

    const bump = () => { if (bufBytes + texBytes > peakVram) peakVram = bufBytes + texBytes; };

    const hookWgpu = (device) => {
        if (!device || devices.includes(device)) return;
        devices.push(device);
        if (!trackAllocations) return;
        const sizes = new Map();
        const wrapAlloc = (method, isTex) => {
            const orig = device[method].bind(device);
            device[method] = (desc) => {
                const res = orig(desc);
                if (paused) return res;
                const sz = isTex ? wgpuTexBytes(desc) : (desc?.size ?? 0);
                sizes.set(res, sz);
                isTex ? (texBytes += sz) : (bufBytes += sz);
                bump();
                const origDel = res.destroy.bind(res);
                res.destroy = () => {
                    const prev = sizes.get(res);
                    if (prev !== undefined) {
                        sizes.delete(res);
                        isTex ? (texBytes = Math.max(0, texBytes - prev)) : (bufBytes = Math.max(0, bufBytes - prev));
                    }
                    return origDel();
                };
                return res;
            };
            cleanups.push(() => { device[method] = orig; });
        };
        wrapAlloc("createBuffer", false);
        wrapAlloc("createTexture", true);
    };

    const hookGl = (gl) => {
        if (!gl || glContexts.includes(gl)) return;
        glContexts.push(gl);
        if (!trackAllocations) return;
        const boundBuf = new Map(), boundTex = new Map(), bufs = new Map(), texs = new Map(), rbs = new Map();
        let activeUnit = gl.TEXTURE0, boundRb = null;
        const setAcc = (map, obj, sz, isTex) => {
            if (!obj) return;
            const prev = map.get(obj) ?? 0;
            isTex ? (texBytes = Math.max(0, texBytes - prev + sz)) : (bufBytes = Math.max(0, bufBytes - prev + sz));
            map.set(obj, sz);
            bump();
        };
        const delAcc = (map, obj, isTex) => {
            const prev = map.get(obj);
            if (prev === undefined) return;
            map.delete(obj);
            isTex ? (texBytes = Math.max(0, texBytes - prev)) : (bufBytes = Math.max(0, bufBytes - prev));
        };
        const patch = (name, fn) => {
            const orig = gl[name]?.bind(gl);
            if (!orig) return;
            gl[name] = (...a) => fn(orig, ...a);
            cleanups.push(() => { gl[name] = orig; });
        };
        const tKey = (t) => `${activeUnit}:${t}`;

        patch("bindBuffer", (o, t, b) => { boundBuf.set(t, b); return o(t, b); });
        patch("bufferData", (o, t, src, u, ...r) => {
            const res = o(t, src, u, ...r);
            const bpe = src?.BYTES_PER_ELEMENT ?? 1;
            const sz = typeof src === "number" ? src
                : r.length >= 2 && typeof r[1] === "number" && r[1] > 0 ? r[1] * bpe
                : r.length >= 1 && typeof r[0] === "number" ? Math.max(0, (src?.byteLength ?? 0) - r[0] * bpe)
                : (src?.byteLength ?? 0);
            setAcc(bufs, boundBuf.get(t), sz, false);
            return res;
        });
        patch("deleteBuffer", (o, b) => { delAcc(bufs, b, false); return o(b); });
        patch("activeTexture", (o, u) => { activeUnit = u; return o(u); });
        patch("bindTexture", (o, t, tx) => { boundTex.set(tKey(t), tx); return o(t, tx); });
        patch("texStorage2D", (o, t, lv, i, w, h) => {
            const res = o(t, lv, i, w, h);
            setAcc(texs, boundTex.get(tKey(t)), mipSum(w * h * glBpp(gl, i, 0, 0) * (t === gl.TEXTURE_CUBE_MAP ? 6 : 1), lv), true);
            return res;
        });
        patch("texStorage3D", (o, t, lv, i, w, h, d) => {
            const res = o(t, lv, i, w, h, d);
            setAcc(texs, boundTex.get(tKey(t)), mipSum(w * h * d * glBpp(gl, i, 0, 0), lv), true);
            return res;
        });
        patch("texImage2D", (o, t, lv, i, ...r) => {
            const res = o(t, lv, i, ...r);
            if (lv === 0) {
                const [w, h, fmt, type] = typeof r[0] === "number"
                    ? [r[0], r[1], r[3], r[4]]
                    : [r[2]?.width ?? r[2]?.videoWidth ?? 0, r[2]?.height ?? r[2]?.videoHeight ?? 0, r[0], r[1]];
                const bt = t >= gl.TEXTURE_CUBE_MAP_POSITIVE_X && t <= gl.TEXTURE_CUBE_MAP_NEGATIVE_Z ? gl.TEXTURE_CUBE_MAP : t;
                if (w > 0 && h > 0) setAcc(texs, boundTex.get(tKey(bt)), w * h * glBpp(gl, i, fmt, type), true);
            }
            return res;
        });
        patch("texImage3D", (o, t, lv, i, w, h, d, b, fmt, type, ...r) => {
            const res = o(t, lv, i, w, h, d, b, fmt, type, ...r);
            if (lv === 0 && w > 0 && h > 0 && d > 0) setAcc(texs, boundTex.get(tKey(t)), w * h * d * glBpp(gl, i, fmt, type), true);
            return res;
        });
        patch("deleteTexture", (o, tx) => { delAcc(texs, tx, true); return o(tx); });
        patch("bindRenderbuffer", (o, t, rb) => { boundRb = rb; return o(t, rb); });
        patch("renderbufferStorage", (o, t, i, w, h) => {
            const res = o(t, i, w, h); setAcc(rbs, boundRb, w * h * glBpp(gl, i, 0, 0), true); return res;
        });
        patch("renderbufferStorageMultisample", (o, t, s, i, w, h) => {
            const res = o(t, s, i, w, h); setAcc(rbs, boundRb, w * h * Math.max(1, s) * glBpp(gl, i, 0, 0), true); return res;
        });
        patch("deleteRenderbuffer", (o, rb) => { delAcc(rbs, rb, true); return o(rb); });
    };

    if (typeof GPUAdapter !== "undefined" && GPUAdapter.prototype?.requestDevice) {
        const orig = GPUAdapter.prototype.requestDevice;
        GPUAdapter.prototype.requestDevice = async function (desc = {}) {
            const feats = new Set(desc?.requiredFeatures ?? []);
            if (trackAllocations && this.features?.has("timestamp-query")) feats.add("timestamp-query");
            const dev = await orig.call(this, { ...desc, requiredFeatures: [...feats] });
            hookWgpu(dev);
            return dev;
        };
        cleanups.push(() => { GPUAdapter.prototype.requestDevice = orig; });
    }

    if (typeof HTMLCanvasElement !== "undefined") {
        const orig = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, attrs) {
            const ctx = orig.call(this, type, attrs);
            if (ctx && (type === "webgl2" || type === "webgl")) hookGl(ctx);
            return ctx;
        };
        cleanups.push(() => { HTMLCanvasElement.prototype.getContext = orig; });
    }

    if (trackAllocations && typeof globalThis.Worker === "function") {
        const OrigWorker = globalThis.Worker;
        globalThis.Worker = class extends OrigWorker {
            constructor(...args) {
                super(...args);
                this.addEventListener("message", () => { workerMsgs++; });
            }
        };
        cleanups.push(() => { globalThis.Worker = OrigWorker; });
    }

    return {
        withoutTracking(fn) { paused = true; try { return fn(); } finally { paused = false; } },
        get primaryDevice() { return devices.at(-1) ?? null; },
        get primaryGl() { return glContexts.find((g) => g.canvas === targetCanvas) ?? glContexts[0] ?? null; },
        get allDevices() { return devices; },
        get allGl() { return glContexts; },
        get workerMessages() { return workerMsgs; },
        snapshot() {
            return {
                vramLiveBytes: bufBytes + texBytes,
                vramPeakBytes: peakVram,
                vramBufBytes: bufBytes,
                vramTexBytes: texBytes,
            };
        },
        unhook() {
            for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i]();
            cleanups.length = 0;
        },
    };
}

function createWebGLTimer(gl) {
    const ext = gl?.getExtension?.("EXT_disjoint_timer_query_webgl2") ?? null;
    const samples = [];
    if (!ext) return { method: null, samples, begin() {}, end() {}, poll() {}, async flush() {}, dispose() {} };
    const pending = [];
    let active = null;
    const poll = () => {
        const disjoint = gl.getParameter(ext.GPU_DISJOINT_EXT);
        while (pending.length && gl.getQueryParameter(pending[0].q, gl.QUERY_RESULT_AVAILABLE)) {
            const item = pending.shift();
            if (!disjoint && item.record) {
                const ns = gl.getQueryParameter(item.q, gl.QUERY_RESULT);
                if (ns > 0) samples.push(ns / 1e6);
            }
            gl.deleteQuery(item.q);
        }
    };
    return {
        method: "GL timer",
        samples,
        begin(record) {
            if (active) return;
            const q = gl.createQuery();
            gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
            active = { q, record };
        },
        end() {
            if (!active) return;
            gl.endQuery(ext.TIME_ELAPSED_EXT);
            pending.push(active);
            active = null;
        },
        poll,
        async flush() {
            for (let i = 0; i < 6 && pending.length; i++) {
                await new Promise((r) => requestAnimationFrame(r));
                poll();
            }
        },
        dispose() {
            if (active) { try { gl.endQuery(ext.TIME_ELAPSED_EXT); gl.deleteQuery(active.q); } catch {} active = null; }
            for (const p of pending) gl.deleteQuery(p.q);
            pending.length = 0;
        },
    };
}

function createWebGPUTimer(device) {
    const samples = [], queueSamples = [];
    let useTimestamps = Boolean(device.features?.has("timestamp-query") && typeof GPUCommandEncoder !== "undefined");
    const slots = useTimestamps ? Array.from({ length: SLOT_COUNT }, () => {
        const count = MAX_PASSES * 2, byteSize = count * 8;
        return {
            querySet: device.createQuerySet({ type: "timestamp", count }),
            resolveBuf: device.createBuffer({ size: byteSize, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }),
            readBuf: device.createBuffer({ size: byteSize, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }),
            busy: false, passes: 0,
        };
    }) : [];

    let currentSlot = null, frameRecord = false, frameStart = 0, pendingReads = 0, disposed = false;
    let tsTried = 0, tsValid = 0, recordedPasses = 0, recordedPassFrames = 0, overflowed = 0;

    // Wrap GPUCommandEncoder.prototype so passes attach to the live frame slot even on pre-created encoders (e.g. Babylon).
    let restoreProto = null;
    if (useTimestamps) {
        const origCompute = GPUCommandEncoder.prototype.beginComputePass;
        const origRender = GPUCommandEncoder.prototype.beginRenderPass;
        const wrap = (orig) => function (desc) {
            const d = desc ?? {};
            const slot = currentSlot;
            if (useTimestamps && slot && !d.timestampWrites) {
                if (slot.passes < MAX_PASSES) {
                    const idx = slot.passes++;
                    return orig.call(this, {
                        ...d,
                        timestampWrites: { querySet: slot.querySet, beginningOfPassWriteIndex: idx * 2, endOfPassWriteIndex: idx * 2 + 1 },
                    });
                }
                if (frameRecord) overflowed++;
            }
            return orig.call(this, desc);
        };
        GPUCommandEncoder.prototype.beginComputePass = wrap(origCompute);
        GPUCommandEncoder.prototype.beginRenderPass = wrap(origRender);
        restoreProto = () => {
            GPUCommandEncoder.prototype.beginComputePass = origCompute;
            GPUCommandEncoder.prototype.beginRenderPass = origRender;
        };
    }

    const resolveSlot = (slot, record) => {
        const count = slot.passes * 2;
        const enc = device.createCommandEncoder();
        enc.resolveQuerySet(slot.querySet, 0, count, slot.resolveBuf, 0);
        enc.copyBufferToBuffer(slot.resolveBuf, 0, slot.readBuf, 0, count * 8);
        device.queue.submit([enc.finish()]);
        slot.busy = true;
        pendingReads++;
        slot.readBuf.mapAsync(GPUMapMode.READ, 0, count * 8)
            .then(() => {
                if (disposed) return;
                const words = new BigUint64Array(slot.readBuf.getMappedRange(0, count * 8));
                let ns = 0n;
                for (let i = 0; i < slot.passes; i++) {
                    const s = words[i * 2], e = words[i * 2 + 1];
                    if (s !== 0n && e > s) ns += e - s;
                }
                slot.readBuf.unmap();
                const ms = ns > 0n ? Number(ns) / 1e6 : 0;
                if (ms > 0) { tsValid++; if (record) samples.push(ms); }
            })
            .catch(() => {})
            .finally(() => { tsTried++; slot.busy = false; pendingReads--; });
    };

    return {
        get method() { return samples.length ? "GPU pass" : queueSamples.length ? "GPU queue" : null; },
        get samples() { return samples.length ? samples : queueSamples; },
        get avgPasses() { return recordedPassFrames ? recordedPasses / recordedPassFrames : 0; },
        get passOverflow() { return overflowed; },
        begin(record) {
            // Fall back cleanly to queue completion before measured frames if warmup timestamps produced zero valid values.
            if (record && useTimestamps && tsTried >= 8 && tsValid === 0) useTimestamps = false;
            frameRecord = record;
            frameStart = performance.now();
            if (!useTimestamps) return;
            const free = slots.find((s) => !s.busy);
            if (free) { free.passes = 0; currentSlot = free; }
        },
        end() {
            const slot = currentSlot;
            currentSlot = null;
            if (slot && slot.passes > 0) {
                if (frameRecord) { recordedPasses += slot.passes; recordedPassFrames++; }
                resolveSlot(slot, frameRecord);
            } else if (frameRecord) {
                const t0 = frameStart;
                pendingReads++;
                device.queue.onSubmittedWorkDone()
                    .then(() => { if (!disposed) queueSamples.push(performance.now() - t0); })
                    .catch(() => {})
                    .finally(() => { pendingReads--; });
            }
        },
        poll() {},
        async flush() {
            const deadline = performance.now() + 450;
            while (pendingReads > 0 && performance.now() < deadline) await new Promise((r) => setTimeout(r, 16));
        },
        dispose() {
            disposed = true;
            currentSlot = null;
            restoreProto?.();
            for (const s of slots) {
                try { s.querySet.destroy(); s.resolveBuf.destroy(); s.readBuf.destroy(); } catch {}
            }
            slots.length = 0;
        },
    };
}

/** Creates the appropriate non-stalling GPU timer from the probe's captured device/context. */
export function createGpuTimer(probe, backend) {
    return probe.withoutTracking(() => {
        if (backend === "WebGPU" && probe.primaryDevice) return createWebGPUTimer(probe.primaryDevice);
        if (backend === "WebGL2" && probe.primaryGl) return createWebGLTimer(probe.primaryGl);
        return { method: null, samples: [], begin() {}, end() {}, poll() {}, async flush() {}, dispose() {} };
    });
}
