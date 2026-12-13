const EOCD_SIG = 0x06054b50;
const CD_SIG = 0x02014b50;
const LOCAL_SIG = 0x04034b50;
const MAX_SAMPLES = 65536;
const GRID_N = 16;

const invLog = (v) => Math.sign(v) * (Math.exp(Math.abs(v)) - 1);
const pct = (arr, p) => arr[Math.min(arr.length - 1, Math.max(0, Math.floor((arr.length - 1) * p)))];

function indexZip(view, bytes) {
    let eocd = -1;
    for (let i = view.byteLength - 22, min = Math.max(0, view.byteLength - 65557); i >= min; i--) {
        if (view.getUint32(i, true) === EOCD_SIG) {
            eocd = i;
            break;
        }
    }
    if (eocd < 0) throw new Error("Not a valid .sog ZIP archive");

    const entries = new Map();
    const dec = new TextDecoder();
    const count = view.getUint16(eocd + 10, true);
    for (let i = 0, off = view.getUint32(eocd + 16, true); i < count && off + 46 <= view.byteLength; i++) {
        if (view.getUint32(off, true) !== CD_SIG) break;
        const nameLen = view.getUint16(off + 28, true);
        const name = dec.decode(bytes.subarray(off + 46, off + 46 + nameLen));
        entries.set(name, {
            name,
            method: view.getUint16(off + 10, true),
            compSize: view.getUint32(off + 20, true),
            localOff: view.getUint32(off + 42, true),
        });
        off += 46 + nameLen + view.getUint16(off + 30, true) + view.getUint16(off + 32, true);
    }
    return entries;
}

function findEntry(entries, filename) {
    if (!filename) return null;
    if (entries.has(filename)) return entries.get(filename);
    const suffix = `/${filename}`;
    for (const [k, v] of entries) if (k.endsWith(suffix)) return v;
    return null;
}

async function readEntry(view, bytes, entry) {
    if (view.getUint32(entry.localOff, true) !== LOCAL_SIG) throw new Error(`Corrupt entry: ${entry.name}`);
    const off = entry.localOff + 30 + view.getUint16(entry.localOff + 26, true) + view.getUint16(entry.localOff + 28, true);
    const raw = bytes.subarray(off, off + entry.compSize);
    if (entry.method === 0) return raw;
    if (entry.method === 8) {
        const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        return new Uint8Array(await new Response(stream).arrayBuffer());
    }
    throw new Error(`Unsupported ZIP method ${entry.method}`);
}

async function decodeWebp(webpBytes) {
    if (typeof createImageBitmap !== "function") return null;
    const bmp = await createImageBitmap(new Blob([webpBytes], { type: "image/webp" }), {
        colorSpaceConversion: "none",
        premultiplyAlpha: "none",
    });
    try {
        const c =
            typeof OffscreenCanvas !== "undefined"
                ? new OffscreenCanvas(bmp.width, bmp.height)
                : Object.assign(document.createElement("canvas"), { width: bmp.width, height: bmp.height });
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(bmp, 0, 0);
        return ctx.getImageData(0, 0, bmp.width, bmp.height).data;
    } finally {
        bmp.close();
    }
}

function forNeighbors(gx, gy, gz, fn) {
    for (let dx = -1; dx <= 1; dx++) {
        const nx = gx + dx;
        if (nx < 0 || nx >= GRID_N) continue;
        for (let dy = -1; dy <= 1; dy++) {
            const ny = gy + dy;
            if (ny < 0 || ny >= GRID_N) continue;
            for (let dz = -1; dz <= 1; dz++) {
                const nz = gz + dz;
                if (nz >= 0 && nz < GRID_N) fn((nx * GRID_N + ny) * GRID_N + nz);
            }
        }
    }
}

async function computeMassCenter(view, bytes, entries, meta) {
    const meansEntry = findEntry(entries, meta.means?.files?.[1]);
    if (!meansEntry || !meta.count) return null;
    const meansRgba = await decodeWebp(await readEntry(view, bytes, meansEntry));
    if (!meansRgba) return null;
    const sh0Entry = findEntry(entries, meta.sh0?.files?.[0]);
    const sh0Rgba = sh0Entry ? await decodeWebp(await readEntry(view, bytes, sh0Entry)) : null;

    const n = Math.min(meta.count, Math.floor(meansRgba.length / 4));
    const stride = Math.max(1, Math.floor(n / MAX_SAMPLES));
    const mins = meta.means.mins;
    const span = [meta.means.maxs[0] - mins[0], meta.means.maxs[1] - mins[1], meta.means.maxs[2] - mins[2]];
    const xs = [], ys = [], zs = [], ws = [];

    for (let i = 0; i < n; i += stride) {
        const p = i * 4;
        const a = sh0Rgba ? sh0Rgba[p + 3] : 255;
        if (a < 16) continue;
        const x = invLog(mins[0] + (meansRgba[p] / 255) * span[0]);
        const y = invLog(mins[1] + (meansRgba[p + 1] / 255) * span[1]);
        const z = invLog(mins[2] + (meansRgba[p + 2] / 255) * span[2]);
        if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
            xs.push(x); ys.push(y); zs.push(z); ws.push(a / 255);
        }
    }
    if (xs.length < 16) return null;

    const sx = Float32Array.from(xs).sort();
    const sy = Float32Array.from(ys).sort();
    const sz = Float32Array.from(zs).sort();
    const lo = [pct(sx, 0.1), pct(sy, 0.1), pct(sz, 0.1)];
    const hi = [pct(sx, 0.9), pct(sy, 0.9), pct(sz, 0.9)];
    const coreRadius = Math.max(
        0.5 * Math.hypot(pct(sx, 0.85) - pct(sx, 0.15), pct(sy, 0.85) - pct(sy, 0.15), pct(sz, 0.85) - pct(sz, 0.15)),
        0.2,
    );

    const cells = GRID_N ** 3;
    const grid = new Float32Array(cells);
    const sumX = new Float32Array(cells);
    const sumY = new Float32Array(cells);
    const sumZ = new Float32Array(cells);
    const rx = Math.max(hi[0] - lo[0], 1e-4);
    const ry = Math.max(hi[1] - lo[1], 1e-4);
    const rz = Math.max(hi[2] - lo[2], 1e-4);

    for (let i = 0; i < xs.length; i++) {
        const x = xs[i], y = ys[i], z = zs[i];
        if (x < lo[0] || x > hi[0] || y < lo[1] || y > hi[1] || z < lo[2] || z > hi[2]) continue;
        const gx = Math.min(GRID_N - 1, Math.floor(((x - lo[0]) / rx) * GRID_N));
        const gy = Math.min(GRID_N - 1, Math.floor(((y - lo[1]) / ry) * GRID_N));
        const gz = Math.min(GRID_N - 1, Math.floor(((z - lo[2]) / rz) * GRID_N));
        const c = (gx * GRID_N + gy) * GRID_N + gz;
        const w = ws[i];
        grid[c] += w; sumX[c] += x * w; sumY[c] += y * w; sumZ[c] += z * w;
    }

    let bestScore = -1, best = [0, 0, 0];
    for (let gx = 0; gx < GRID_N; gx++) {
        for (let gy = 0; gy < GRID_N; gy++) {
            for (let gz = 0; gz < GRID_N; gz++) {
                let s = 0;
                forNeighbors(gx, gy, gz, (c) => { s += grid[c]; });
                if (s > bestScore) { bestScore = s; best = [gx, gy, gz]; }
            }
        }
    }

    let pw = 0, px = 0, py = 0, pz = 0;
    forNeighbors(best[0], best[1], best[2], (c) => {
        pw += grid[c]; px += sumX[c]; py += sumY[c]; pz += sumZ[c];
    });
    const massCenter = pw > 0
        ? [px / pw, py / pw, pz / pw]
        : [pct(sx, 0.5), pct(sy, 0.5), pct(sz, 0.5)];
    return { massCenter, coreRadius };
}

/** Parses SOG v2 `meta.json` and estimates the densest splat mass center directly from an ArrayBuffer. */
export async function parseSogMeta(buffer) {
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);
    const entries = indexZip(view, bytes);
    const metaEntry = findEntry(entries, "meta.json");
    if (!metaEntry) throw new Error("meta.json not found in .sog archive");
    const meta = JSON.parse(new TextDecoder().decode(await readEntry(view, bytes, metaEntry)));

    const mins = meta.means?.mins ?? [-1, -1, -1];
    const maxs = meta.means?.maxs ?? [1, 1, 1];
    const min = mins.map(invLog);
    const max = maxs.map(invLog);
    const center = [(min[0] + max[0]) * 0.5, (min[1] + max[1]) * 0.5, (min[2] + max[2]) * 0.5];
    const radius = Math.max(0.5 * Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]), 0.1);
    const mass = await computeMassCenter(view, bytes, entries, meta).catch(() => null);

    return {
        version: meta.version ?? 0,
        count: meta.count ?? 0,
        shBands: meta.shN?.bands ?? 0,
        byteLength: buffer.byteLength,
        center,
        radius,
        massCenter: mass?.massCenter ?? center,
        coreRadius: mass?.coreRadius ?? radius,
    };
}
