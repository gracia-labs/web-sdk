# AGENTS.md

This file guides coding agents that set up and integrate `@gracia/web-sdk`. [`README.md`](README.md)
is the full API reference. Follow this path first to avoid bundler, WebGPU, and runtime traps.

## 1. Pick the entry point

| App stack | Import from | Main API |
| --- | --- | --- |
| React app with built-in UI (recommended) | `@gracia/web-sdk/core` | `GraciaReactPlayer` |
| React app with custom UI | `@gracia/web-sdk/core` | `useGraciaPlayer`, `useGraciaPlaylist` |
| Plain HTML / no bundler / vanilla page | `@gracia/web-sdk/aio` + `/wasm` | `mountGraciaPlayer` or `GraciaApp` |
| Three.js (`WebGPURenderer` or `WebGLRenderer`) | `@gracia/web-sdk/aio` or `/core` | `SplatsObject` + `loadGraciaPlayer` |
| PlayCanvas (WebGL2) | `@gracia/web-sdk/aio` or `/core` | `GraciaSplats` + `loadGraciaPlayer` |
| Custom WebGPU or WebGL2 engine (zero JS deps) | `@gracia/web-sdk/wasm` | `GraciaWebPlayer` |

## 2. Install

```sh
npm install github:gracia-labs/web-sdk
```

**Peer dependency rule for `@gracia/web-sdk/core`:** `GraciaSDK.<hash>.js` is one flat ESM module
with top-level static imports of seven packages. When a bundler resolves `@gracia/web-sdk/core`,
install all seven peers (match the versions in `package.json`, plus `@preact/signals-core`):

```sh
npm install react react-dom three @react-three/fiber @react-three/uikit @pmndrs/pointer-events @preact/signals-core
```

For stacks without React or R3F, import from `@gracia/web-sdk/aio` (self-contained, zero external
imports) or import `GraciaWebPlayer` directly from `@gracia/web-sdk/wasm` (zero JS dependencies).

## 3. Configure the bundler and WASM file

`GraciaWebPlayer.<hash>.js` is precompiled Emscripten code. Always serve it as a static file. Never
let a bundler transform or inline it.

### Vite (recommended)

```ts
// vite.config.ts
import { graciaPlugin } from "@gracia/web-sdk/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), ...graciaPlugin({ bundle: "core", dedupe: true })],
});
```

Add the global type reference in `src/vite-env.d.ts`:

```ts
/// <reference types="@gracia/web-sdk/vite-plugin" />
```

- `graciaPlugin` reads `dist/gracia-manifest.json`, resolves `/core`, `/aio`, and `/wasm`, serves
  the hashed WASM file in dev, copies it to `assets/` on build, excludes `/core` and `/aio` from
  `optimizeDeps`, and injects `__GRACIA_MODULE_URL__`.
- If Vite `base` is not `"/"`, also pass `baseUrl`, `wasmDevUrl`, or `wasmBuildUrl` explicitly in
  `graciaPlugin(...)`.
- If you install the SDK from a local path outside `node_modules`, pass all seven peer names in
  `dedupe: [...]` (see [`examples/react-vite/vite.config.ts`](examples/react-vite/vite.config.ts)).

### Webpack, Next.js, or another bundler

Read `@gracia/web-sdk/manifest`. Its JSON shape is `{ core, aio, wasm }`, each with
`{ filename, hash, size }`. `manifest.wasm.filename` already includes the 16-char hash:

```js
import manifest from "@gracia/web-sdk/manifest";

const wasmFile = manifest.wasm.filename; // "GraciaWebPlayer.<hash16>.js"
// Copy `node_modules/@gracia/web-sdk/dist/${wasmFile}` -> `<public>/assets/${wasmFile}`
```

- `useGraciaPlayer` takes `moduleUrl: \`/assets/${wasmFile}\``.
- **`GraciaReactPlayer` and `mountGraciaPlayer` do not accept `moduleUrl`.** Define
  `__GRACIA_MODULE_URL__` at build time, or pass
  `moduleFactory={() => loadGraciaPlayer(\`/assets/${wasmFile}\`)}`.

### Plain HTML

Map `@gracia/web-sdk/aio` and `@gracia/web-sdk/wasm` to their hashed filenames in an import map,
then call `mountGraciaPlayer` without `moduleUrl` (see
[`examples/plain/pages/index.html`](examples/plain/pages/index.html)).

## 4. Minimal correct integrations

### React (`GraciaReactPlayer`)

Check `navigator.gpu` before mount, and memoize `streaming`, `sources`, `scenario`, and `style`:

```tsx
import { GraciaReactPlayer } from "@gracia/web-sdk/core";
import { useMemo } from "react";

export function Viewer() {
  const streaming = useMemo(
    () => [{ streamingId: "content-id", token: "view-token", label: "Demo" }],
    [],
  );
  if (!navigator.gpu) return <p>WebGPU is required.</p>;
  return <GraciaReactPlayer streaming={streaming} localFiles sceneSelector="menu" />;
}
```

### Three.js (`SplatsObject`)

```js
import { loadGraciaPlayer, SplatsObject } from "@gracia/web-sdk/aio";

const Player = await loadGraciaPlayer(wasmUrl);

// WebGPU path (native 2D + VR/AR): pass rendererParameters() to WebGPURenderer
const params = await Player.rendererParameters({ xrCompatible: true });
const renderer = new WebGPURenderer({ antialias: true, ...params });
await renderer.init();
const player = await Player.create({
  device: renderer.backend.device,
  format: navigator.gpu.getPreferredCanvasFormat(),
});

// WebGL2 path (hybrid): pass a WebGPU device plus the WebGL2 context
// const device = await Player.requestDevice({ xrCompatible: true });
// const player = await Player.create({ device, gl: glRenderer.getContext(), path: "hybrid" });

const splats = new SplatsObject(player, {
  source: { type: "grv", url: "https://example.com/scene.grv" },
});
scene.add(splats);
// On teardown: splats.dispose(); player.dispose();
```

### Raw engine (`GraciaWebPlayer`)

```js
import { GraciaWebPlayer } from "@gracia/web-sdk/wasm";

const device = await GraciaWebPlayer.requestDevice();
const format = navigator.gpu.getPreferredCanvasFormat();
const player = await GraciaWebPlayer.create({ device, format });
await player.add({ type: "grv", url: "https://example.com/scene.grv" });
// Each animation frame: player.frame({ width, height, color: ctx.getCurrentTexture().createView() });
// On teardown: player.dispose();
```

## 5. Sources, audio, XR, and privacy rules

- **Source shapes:**
  - Gracia stream: `{ streamingId, token, label }` in `streaming` (or `buildApiSources`).
  - Direct `.grv`: `{ type: "grv", url, head?, sounds?: true }`. The server must support HTTP
    `Range` (`206 Partial Content`) and CORS. A `200` response plays nothing.
  - Direct `.sog`: `{ type: "static", url }`.
  - Local file: `{ type: "grv" | "static", file: File | FileSystemFileHandle, head? }`. Always pass
    `file`, never `localFile`.
- **Audio:** Browsers block audio until a user gesture. `GraciaReactPlayer` calls
  `app.enableAudio()` on first ready when `muted` is false; `SplatsObject` hooks into a
  `THREE.AudioListener` (call `splats.unlockAudio()` on a click). `.grv` audio plays only at
  playback speeds from `0.5` to `2.0`.
- **XR:** Requires HTTPS (or `localhost`). Projection layers default to `xrScale = 0.85` (applied
  on next XR entry; lower to `0.70`–`0.80` for heavy scenes). `enterXR` falls back to Hybrid WebGL2
  when WebGPU XR layers are unavailable.
- **No MSAA for splats:** Gaussian splats are antialiased on their own and need no antialiasing in any form. Keep `antialias: false` on Three.js or canvas contexts unless regular scene meshes require MSAA.
- **Watch-time analytics:** To disable reports for Gracia streams, set
  `GraciaApp.reportWatchTime = false` before you open a scene.

## 6. Looks broken, but is not

- **WebGPU unavailable** -> Serve over HTTPS (`localhost` or TLS). Safari requires Safari 26 (or
  the WebGPU feature flag on older Safari).
- **WASM 404 or syntax error** -> `GraciaWebPlayer.<hash>.js` was transformed by a bundler or
  copied without `dist/` in its path. Copy `node_modules/@gracia/web-sdk/dist/${manifest.wasm.filename}` verbatim.
- **`moduleUrl` has no effect on `GraciaReactPlayer` or `mountGraciaPlayer`** -> Neither accepts
  `moduleUrl`. Use `graciaPlugin`, `__GRACIA_MODULE_URL__`, or `moduleFactory`.
- **Direct `.grv` URL stays blank** -> Server returned `200` instead of `206 Partial Content`, CORS
  blocked range requests, or the file requires a head (`error.code === "missing-head"` -> pass
  `head: Uint8Array`).
- **Local file fails to open** -> Source passed `localFile` instead of `file`.
- **WebGL / Hybrid drops splats** -> Hybrid caps at 524,288 splats (`player.cutSplats === true`).
  Use Pure WebGPU (`mode: "pw"`) for larger scenes.
- **React player remounts or restarts scene on render** -> `sources`, `streaming`, `scenario`,
  `plugins`, or `overlay` changed identity. Memoize them.
- **Three.js `WebGPURenderer` throws a limit error** -> `Player.rendererParameters()` was not
  spread into `new WebGPURenderer(...)`.
- **Multiple React or Three instances error** -> Enable `dedupe` in `graciaPlugin`.
- **No sound** -> No user gesture yet, `muted` is true, or speed is outside `0.5`–`2.0`.

## 7. Verify setup

- Run the repo demos locally with `bun install` then `bun run serve` (`https://localhost:6931`) or
  `bun run serve:vite` for the React + Vite app.
- In your own app, run a production build (`vite build` / `npm run build`), confirm
  `GraciaWebPlayer.<hash>.js` lands as a static asset, load a scene with zero console errors, test
  play/pause/seek/resize, and confirm unmount disposes cleanly.
