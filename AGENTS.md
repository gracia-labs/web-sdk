# AGENTS.md

Use this guide to integrate `@gracia/web-sdk`. See the [API overview](README.md#api-overview)
and the [type declarations](dist/GraciaSDK.d.ts) for the public contract.

## 1. Pick the entry point

| App stack | Import from | Main API |
| --- | --- | --- |
| React with the default UI | `@gracia/web-sdk/core` | `GraciaReactPlayer` |
| React with a custom UI | `@gracia/web-sdk/core` | `useGraciaPlayer`, `useGraciaPlaylist` |
| Plain HTML | `@gracia/web-sdk/aio` | `mountGraciaPlayer` or `GraciaApp` |
| Three.js | `@gracia/web-sdk/aio` or `/core` | `SplatsObject` and `loadGraciaPlayer` |
| PlayCanvas (WebGL2) | `@gracia/web-sdk/aio` or `/core` | `GraciaSplats` and `loadGraciaPlayer` |
| Custom WebGPU or WebGL2 engine | `@gracia/web-sdk/wasm` | `GraciaWebPlayer` |

## 2. Install

Follow [Install](README.md#install). The `/core` bundle imports all seven packages at
module load, even for one export. Check that the app can resolve `@preact/signals-core`
directly. The `/aio` bundle includes its own React and Three.js.

## 3. Configure the bundler and WASM file

Serve `GraciaWebPlayer.<hash>.js` as a static file. Keep its bytes intact.
Get the filename from the same [manifest](dist/gracia-manifest.json) as the SDK bundle.

### Vite (recommended)

- Use the [Vite plugin](README.md#vite-plugin-recommended). Spread the result of
  `graciaPlugin(...)` into `plugins`. Add the type reference to `src/vite-env.d.ts`.
- For a subpath, set `baseUrl` or `wasmBuildUrl` for production. Use `wasmDevUrl`
  for a custom URL on the dev server.
- For a local SDK outside the app, [deduplicate all seven packages](examples/react-vite/README.md#peer-resolution-in-this-example).

### Webpack, Next.js, or another bundler

[Copy the WASM module](README.md#webpack) to a public asset directory.
Run the player in the browser. The loader depends on the UI.

| UI | How to supply the module |
| --- | --- |
| `GraciaReactPlayer`, `mountGraciaPlayer` | Define `__GRACIA_MODULE_URL__` at build time or pass a stable `moduleFactory`. Neither accepts `moduleUrl`. |
| `useGraciaPlayer` | Pass `moduleUrl` or `moduleFactory` with `containerRef`. |
| Custom host | Call `await loadGraciaPlayer(wasmUrl)`. |

### Plain HTML

Use the [import map](README.md#plain-html) before the first module script.
Map both `@gracia/web-sdk/aio` and `@gracia/web-sdk/wasm`. The loader uses the second
entry when you call `loadGraciaPlayer()` without a URL.

## 4. Minimal correct integrations

### React (`GraciaReactPlayer`)

Use the [React example](README.md#react). Give the player a height. Keep the same
`sources`, `streaming` and `scenario` objects until the content changes. For custom
hooks, also keep the same plugin list and module factory between renders.

### Three.js (`SplatsObject`)

With the plain HTML import map, create the renderer and the player on the same device.
Get the required limits before you create the renderer.

```js
import { loadGraciaPlayer, SplatsObject, THREE, WebGPURenderer } from "@gracia/web-sdk/aio";

const Player = await loadGraciaPlayer();
const params = await Player.rendererParameters({ xrCompatible: true });
const renderer = new WebGPURenderer({ antialias: false, ...params });
await renderer.init();
const player = await Player.create({
  device: renderer.backend.device,
  format: navigator.gpu.getPreferredCanvasFormat(),
});
const splats = new SplatsObject(player, {
  source: { type: "grv", url: "https://example.com/scene.grv" },
});
const scene = new THREE.Scene();
scene.add(splats);
```

Use the [WebGPU example](examples/plain/pages/threejs-wgpu.html) for the camera and
render loop. Enable MSAA only if other meshes need it. For [WebGL2](examples/plain/pages/three.html),
pass `{ device, gl: glRenderer.getContext(), path: "hybrid" }` to `Player.create`.
Get the device from `await Player.requestDevice()`.

Stop the render loop before teardown. Call `splats.dispose()` before `player.dispose()`.
Release the renderer after the player.

### Raw engine (`GraciaWebPlayer`)

Use the plain HTML import map and a `<canvas>` element. Pass a `GPUTexture` to
`frame`. The player creates the texture view.

```js
import { GraciaWebPlayer } from "@gracia/web-sdk/wasm";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("webgpu");
const device = await GraciaWebPlayer.requestDevice();
const format = navigator.gpu.getPreferredCanvasFormat();
ctx.configure({ device, format, alphaMode: "premultiplied" });
const player = await GraciaWebPlayer.create({ device, format });
await player.add({ type: "grv", url: "https://example.com/scene.grv" });
player.play();

function draw(now) {
  const color = ctx.getCurrentTexture();
  player.frame({ now, width: canvas.width, height: canvas.height, color });
  frameId = requestAnimationFrame(draw);
}
let frameId = requestAnimationFrame(draw);
```

On teardown, call `cancelAnimationFrame(frameId)`, `player.dispose()` and `ctx.unconfigure()`
in that order. The host owns the device. Call `device.destroy()` after the last user releases it.

## 5. Sources, audio, XR, and privacy rules

- Use the [source fields](README.md#sources) for each format. Set `file` for local
  content. The player ignores `localFile`. Set `localFiles` to enable `openLocalFile()`.
- Enable audio from a user action. Call `app.enableAudio()` for a custom host.
  For Three.js, attach a `THREE.AudioListener` and call `splats.unlockAudio()` on a click.
  GRV audio needs a playback speed from `0.5` to `2.0`.
- Check [browser support](README.md#requirements) before mount. Test headset controls
  separately from screen controls. Set [XR scale](README.md#xr) before session entry.
- Check [playback reports](README.md#analytics-and-privacy) and the
  [integrator rules](PRIVACY.md#integrators). The optional `eventLogger` controls
  the app's own logs. The SDK has no client switch for playback reports.
- If you proxy the content API, forward the playback POST as well. See the
  [Vite example](examples/react-vite/README.md#demo-api-and-playback-reports).

## 6. Troubleshoot

| Symptom | Check |
| --- | --- |
| No `navigator.gpu` | Use HTTPS or localhost. Both the pure and hybrid paths need WebGPU. |
| WASM 404 or syntax error | Check the asset URL and response type. An HTML fallback can return HTTP 200 for a missing file. |
| Blank remote GRV | Check for HTTP 206 and cross-origin access. For `missing-head`, pass the head bytes as `head`. |
| Hybrid path drops splats | Check `player.cutSplats > 0`. The hybrid limit is 524,288 splats. Use pure WebGPU for larger scenes. |
| React restarts the scene | Check the identity of the source arrays, scenario and loader. |
| Three.js device limit error | Pass the result of `Player.rendererParameters()` to `WebGPURenderer` before `init()`. |
| Duplicate React or Three.js | Check the plugin's `dedupe` list and the origin of each import. |
| No sound | Check the user action, mute state and playback speed. |

## 7. Verify setup

Run the [local examples](README.md#examples). Test the source types that your app uses.

Build the production app. Check that the WASM file matches the manifest. Load a scene
and test play, pause, seek and resize. Check the console for errors. Unmount the player
and verify that the render loop stops.
