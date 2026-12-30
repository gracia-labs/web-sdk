# Gracia Web SDK — Migration Guide (`main` to v1)

This guide updates browser, React, Three.js, PlayCanvas, and WebXR code from `main` to v1
(`@gracia/web-sdk` and `GraciaWebPlayer`). No legacy compatibility shims remain.

## 1. Symbol Map

| `main` symbol, import, or call | v1 replacement |
| --- | --- |
| `import { ... } from "@gracia/web-sdk/core"` | `import { ... } from "@gracia/web-sdk"` (`GraciaSDK.<hash>.js` + `GraciaSDK.d.ts`) |
| `SplatsMesh` | `SplatsObject` |
| `GraciaReactPlayer` | `GraciaPlayer` |
| `graciaPlugin({ bundle: "core", dedupe: [...] })` | `graciaPlugin({ dedupe: true })` |
| `buildApiSources(items, baseUrl, signal)` | `resolveSources(sources, { streamingBaseUrl, signal })` |
| `<GraciaReactPlayer streaming={...} moduleUrl={...} xrBackend={...} />` | `<GraciaPlayer sources={...} streamingBaseUrl={...} wasmUrl={...} xrRenderer={...} plugins={...} />` |
| `source.audio` / `source.localFile` / `source.type = "static"` | `source.audioUrl` / `source.file` / `source.format = "sog"` |
| `player.path` (`"pure"` \| `"hybrid"`), `setPath(...)`, `?path=pure\|hybrid` | `player.renderer` (`"webgpu"` \| `"webgl"`), `setRenderer(...)`, `?renderer=webgpu\|webgl` |
| `app.mode` / `app.backend` / `app.supports("vr")` / `app.setMode(...)` | `app.renderer` (`"webgpu"` \| `"webgl"`), `app.xrMode` (`"none"` \| `"vr"` \| `"ar"`), `app.supportsXR("vr")`, `app.setRenderer(...)`, `app.enterXR(...)` / `app.exitXR()` |
| `onModeChange` | `onRendererChange` and `onXRChange` |
| `player.add(src)` / `addSog` / `addMint` / `addGrv` | Explicit transport openers: `await player.openSogFile(file, opts)`, `await player.openSogUrl(url, opts)`, `player.openSogBytes(bytes, opts)`, `player.openMintFile(file, opts)`, `player.openMintStream(url, opts)`, `player.openMintApi(url, token, opts)`, `player.openGrvFile(file, opts)`, `player.openGrvStream(url, opts)` |
| `object.isVideo` / `object.type` | `object.isDynamic` / `object.format` (`"sog"` \| `"mint"` \| `"grv"`) |
| `playback.currentTime` (60 Hz React state) | `usePlaybackTime(playback)` (or `playback.getTime()` + `playback.subscribeTime(fn)`) |
| `player.frame(...)` / `prepare(...)` / `renderView(...)` / `preprocess(...)` | `player.renderFrame({...})` (standalone) or `player.beginFrame({...})` + `player.draw({...})` + `player.endFrame()` (engine pass) |
| `player.renderMesh(mvp, vp)` | `player.drawMesh({ mvp, viewport })` |
| `player.box()` / `object.box()` / `object.scene.getBBox()` | `player.bounds()` / `object.bounds` |
| `player.setEnvLighting(sh12, strength)` | `player.setEnvLighting(sh4x4)` or `player.setEnvLighting({ coeffs, strength })` |
| `camera.setMode(m)` / `setFov(f)` / `setLimits(l)` / `frame(b, a, p)` / `zoom(k)` | `camera.configure({ mode, fov, limits, reverseZ })` / `camera.frame({ bounds, adaptive, pivot })` / `camera.input({ zoom, rotate, pan })` |
| `camera.pose(out)` + `camera.projection(out)` | `const { pose, projection } = camera.view(aspect)` |
| `XrMode`, `XrHeadset`, `XrFrameEvent`, `XrDrawTarget`, `XrSession`, `xr.device` | `XRMode`, `XRHeadset`, `XRFrameEvent`, `XRDrawTarget`, `GraciaXRSession`, `xr.headset`; pass `{ mode, onFrame, onDraw, onReset, onEnd }` to `player.enterXR(options)` |
| `loadGraciaModule`, `PLAYBACK_SPEEDS`, `XRControls`, `player.view = "mesh"` | Removed |

## 2. Structural and Behavior Rules

1. **Single clean SDK entry point:** Import JS/TS symbols from `@gracia/web-sdk`
   (`GraciaSDK.<hash>.js` + `GraciaSDK.d.ts`), plain HTML vendored bundle from `@gracia/web-sdk/aio`,
   and the standalone WASM core from `@gracia/web-sdk/wasm` (`GraciaWebPlayer.<hash>.js` + `GraciaWebPlayer.d.ts`).
2. **Use explicit transport openers on `GraciaWebPlayer`:** `openSogFile` and `openSogUrl` are async
   (`Promise<GraciaObject>`). `openSogBytes`, `openMintFile`, `openMintStream`, `openMintApi`,
   `openGrvFile`, and `openGrvStream` return a `GraciaObject` synchronously. All eight share one
   `GraciaObject` class (`format`, `isDynamic`, `bounds`, `remove()`).
3. **Renderer selection uses `"webgpu"` and `"webgl"`:** `GraciaWebPlayer`, `GraciaApp`,
   `<GraciaPlayer />`, and preview URLs use `"webgpu" | "webgl"` (never `"pure"` or `"hybrid"`).
4. **Opt in to WebXR UI explicitly:** Pass `plugins={[new SceneManipulator(), new XROverlay(THREE)]}`
   to `GraciaApp`, `useGraciaPlayer`, or `<GraciaPlayer />`.
5. **Three.js shadows work on WebGPU and WebGL2:** Set `splats.castShadow = true` on
   `SplatsObject`. Both `WebGPURenderer` (`PCFShadowMap` and `VSMShadowMap`) and `WebGLRenderer`
   cast coarse-mesh shadows.
6. **Pass any mix of sources in `sources`:** Strings, URL objects, local `File` handles, and
   `{ streamingId, token }` objects share one `GraciaSource` union. Legacy `.mint` sidecar audio
   (`audioUrl`) loads automatically in `GraciaApp`.
7. **Subscribe to playhead time in leaf components:** Use `usePlaybackTime(gracia.playback)` where
   you render a seek bar or clock so React does not re-render the whole tree at 60 Hz.
8. **TypeScript definitions are auto-generated:** `GraciaSDK.d.ts`, `GraciaWebPlayer.d.ts`, and
   `vite-plugin/index.d.ts` emit directly from source declarations.

## 3. Before and After

```tsx
// main
import { GraciaReactPlayer } from "@gracia/web-sdk/core";
<GraciaReactPlayer streaming={items} xrBackend="auto" onModeChange={onMode} />

// v1
import { GraciaPlayer, SceneManipulator, XROverlay } from "@gracia/web-sdk";
import { useMemo } from "react";
import * as THREE from "three";

const plugins = useMemo(() => [new SceneManipulator(), new XROverlay(THREE)], []);
<GraciaPlayer
  sources={items}
  streamingBaseUrl={base}
  plugins={plugins}
  xrRenderer="auto"
  onRendererChange={onRenderer}
  onXRChange={onXR}
/>
```

```js
// main (low-level player)
const obj = await player.add(url);
if (obj.isVideo) obj.seek(1.0);
await player.setPath("hybrid");

// v1 (low-level player)
const sog = await player.openSogUrl(sogUrl);
const grv = player.openGrvStream(grvUrl);
if (grv.isDynamic) grv.seek(1.0);
await player.setRenderer("webgl");
```

## 4. Verification Checklist

1. Confirm zero legacy symbols remain:
   `rg "@gracia/web-sdk/core|GraciaReactPlayer|SplatsMesh|buildApiSources|loadGraciaModule|setMode\\(|setPath\\(|xrBackend|playback\\.currentTime|\\b(isVideo|XrMode|XrHeadset|XrFrameEvent|XrDrawTarget|XrSession)\\b" src/`
2. Build and test your app (`bun run build && bun test`).
