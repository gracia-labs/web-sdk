# AGENTS.md

Use this guide to integrate `@gracia/web-sdk`. See the [API overview](README.md#api-overview),
the [v1 migration guide](MIGRATION-v1.md), and `dist/GraciaSDK.d.ts` / `dist/GraciaWebPlayer.d.ts`.

## 1. Pick the entry point

| App stack | Import from | Main API |
| --- | --- | --- |
| Bundled app (React, Three.js, PlayCanvas, XR, vanilla) | `@gracia/web-sdk` | `GraciaPlayer`, `mountGraciaPlayer`, `useGraciaPlayer`, `useGraciaPlaylist`, `usePlaybackTime`, `GraciaApp`, `SplatsObject`, `GraciaSplats`, `SceneManipulator`, `XROverlay`, `ModernControls`, `BoundaryRenderer` |
| Plain HTML | `@gracia/web-sdk/aio` | All exports with vendored React and Three.js |
| Custom WebGPU or WebGL2 engine | `@gracia/web-sdk/wasm` | `GraciaWebPlayer`, `Camera`, `CameraKey` |

## 2. Install

Follow [Install](README.md#install). `@gracia/web-sdk` externalizes optional peer dependencies
listed in [`package.json`](package.json). The `/aio` bundle includes its own React and Three.js,
and `/wasm` has zero JS dependencies.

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
| `GraciaPlayer`, `mountGraciaPlayer`, `useGraciaPlayer` | Pass `wasmUrl` (or `moduleFactory`), or define `__GRACIA_MODULE_URL__` with `graciaPlugin`. |
| Custom host | Call `await loadGraciaPlayer(wasmUrl)`. |

### Plain HTML

Use the [import map](README.md#plain-html) before the first module script.
Map both `@gracia/web-sdk/aio` and `@gracia/web-sdk/wasm`. The loader uses the second
entry when you call `loadGraciaPlayer()` without a URL.

## 4. Minimal correct integrations

### React (`GraciaPlayer`)

Use the [React example](README.md#react). Give the player a height. Pass any mix of URLs, local
files, and `{ streamingId, token }` items in `sources`. Subscribe to playhead time in leaf
components with `usePlaybackTime(gracia.playback)`. For WebXR controls, pass `plugins` such as
`SceneManipulator` and `XROverlay`.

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
  source: { format: "grv", url: "https://example.com/scene.grv" },
});
const scene = new THREE.Scene();
scene.add(splats);
```

Use the [WebGPU example](examples/plain/pages/threejs-wgpu.html) for the camera and
render loop. Enable MSAA only if other meshes need it. For [WebGL2](examples/plain/pages/three.html),
pass `{ device, gl: glRenderer.getContext(), renderer: "webgl" }` to `Player.create`.
Get the device from `await Player.requestDevice()`.

Stop the render loop before teardown. Call `splats.dispose()` before `player.dispose()`.
Release the renderer after the player.

### Raw engine (`GraciaWebPlayer`)

Use the plain HTML import map and a `<canvas>` element. Pass a `GPUTexture` to
`renderFrame`. The player creates the texture view.

```js
import { GraciaWebPlayer } from "@gracia/web-sdk/wasm";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("webgpu");
const device = await GraciaWebPlayer.requestDevice();
const format = navigator.gpu.getPreferredCanvasFormat();
ctx.configure({ device, format, alphaMode: "premultiplied" });
const player = await GraciaWebPlayer.create({ device, format });
player.openGrvStream("https://example.com/scene.grv");
player.play();

function draw(now) {
  const target = ctx.getCurrentTexture();
  player.renderFrame({ now, width: canvas.width, height: canvas.height, target });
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
| No `navigator.gpu` | Use HTTPS or localhost. Both the WebGPU and WebGL renderers need WebGPU compute. |
| WASM 404 or syntax error | Check the asset URL and response type. An HTML fallback can return HTTP 200 for a missing file. |
| Blank remote GRV | Check for HTTP 206 and cross-origin access. |
| WebGL renderer drops splats | Check `player.cutSplats > 0`. The WebGL limit is 524,288 splats. Use WebGPU for larger scenes. |
| React restarts the scene | Check the identity of the source arrays, scenario and loader. |
| Three.js device limit error | Pass the result of `Player.rendererParameters()` to `WebGPURenderer` before `init()`. |
| Duplicate React or Three.js | Check the plugin's `dedupe` list and the origin of each import. |
| No sound | Check the user action, mute state and playback speed. |

## 7. Verify setup

Run the [local examples](README.md#examples). Test the source types that your app uses.

Build the production app. Check that the WASM file matches the manifest. Load a scene
and test play, pause, seek and resize. Check the console for errors. Unmount the player
and verify that the render loop stops.
