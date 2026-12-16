# Gracia Web SDK

The Gracia Web SDK plays volumetric video and displays static Gaussian splats in a browser.
Use one JavaScript package for a screen, VR or AR.

Start with the [quick start](#quick-start) or the [agent guide](AGENTS.md).
Read [Analytics and privacy](#analytics-and-privacy) before you deploy the player.

[Player demo](https://demo.gracia.ai/) · [Vanilla UI](https://demo.gracia.ai/vanilla.html) · [React](https://demo.gracia.ai/react.html) · [Three.js](https://demo.gracia.ai/three.html) · [PlayCanvas](https://demo.gracia.ai/playcanvas.html)

## Highlights

- **WebGPU + WASM** — hardware-accelerated static 3DGS and 4DGS video playback
- **Cross-platform** — 2D, VR, and AR from one SDK (Meta Quest 3/3S, Pico 4 Ultra, Apple Vision Pro)
- **Adaptive range fetch** — seek, buffer, and switch scenes over HTTP range requests
- **Multiple stacks** — styled React player, React hooks, Three.js (`WebGPURenderer` and `WebGLRenderer`), PlayCanvas, vanilla `GraciaApp`, or raw `GraciaWebPlayer`
- **Built-in XR** — hand and controller manipulation, in-headset controls, spatial audio, environment relight

## Distribution

| Export | Artifact in `dist/` | Description |
| --- | --- | --- |
| `@gracia/web-sdk/core` | `GraciaSDK.<hash>.js` + `.d.ts` | Modular ESM bundle (player, Three.js, PlayCanvas, React hooks, styled player, XR) with external peer imports |
| `@gracia/web-sdk/aio` | `GraciaAIO.<hash>.js` | Self-contained ESM bundle with vendored React, Three.js, and helpers (zero external imports) |
| `@gracia/web-sdk/wasm` | `GraciaWebPlayer.<hash>.js` + `.d.ts` | Precompiled WASM core and `GraciaWebPlayer` (zero JS dependencies) |
| `@gracia/web-sdk/manifest` | `gracia-manifest.json` | JSON manifest with hashed filenames, SHA-256 hashes, and sizes |
| `@gracia/web-sdk/vite-plugin` | `vite-plugin/index.mjs` + `.d.ts` | Vite plugin for module aliases, WASM files and build constants |

`GraciaAIO.<hash>.js` bundles third-party libraries unmodified under their original licenses.

## Install

These examples use the `grv` branch. For a reproducible build, replace `grv` with
the commit ID of the SDK you tested.

```sh
npm install "github:gracia-labs/web-sdk#grv"
```

The `/core` bundle imports seven packages at the top level. Install all seven, even if you
only use one export. Match the six peer versions in [`package.json`](package.json).
Add `@preact/signals-core` as a direct dependency.

```sh
npm install --save-exact react@19.2.7 react-dom@19.2.7 three@0.187.0 \
  @react-three/fiber@9.6.1 @react-three/uikit@1.0.74 \
  @pmndrs/pointer-events@6.6.30 @preact/signals-core@1.14.3
```

The `/aio` bundle includes these packages. The `/wasm` module has no JavaScript dependencies.
For a PlayCanvas app, supply your own PlayCanvas engine.

| Core dependency | Used by |
| --- | --- |
| `react`, `react-dom` | `useGraciaPlayer`, `useGraciaPlaylist`, `GraciaReactPlayer`, `mountGraciaPlayer` |
| `three` | `SplatsObject`, `XROverlay`, `BoundaryRenderer`, `ModernControls`, `GraciaReactPlayer` |
| `@react-three/fiber`, `@react-three/uikit`, `@pmndrs/pointer-events`, `@preact/signals-core` | `XROverlay`, `ModernControls`, `GraciaReactPlayer` |

## Quick start

The styled player installs the default styles under `.gr-player`. Give the player or its
container a height. Replace `content-id` and `view-token` with the values for your Gracia stream.
For direct URLs and local files, see [Sources](#sources).

### React

Set up the [Vite plugin](#vite-plugin-recommended) or [serve the WASM module yourself](#serve-graciawebplayerjs-non-vite).

```tsx
import { GraciaReactPlayer } from "@gracia/web-sdk/core";
import { useMemo } from "react";

export function Player() {
  const streaming = useMemo(
    () => [{ streamingId: "content-id", token: "view-token", label: "Demo" }],
    [],
  );

  if (!navigator.gpu) return <p>WebGPU is required.</p>;
  return (
    <GraciaReactPlayer
      streaming={streaming}
      localFiles
      sceneSelector="menu"
      style={{ height: "70vh" }}
    />
  );
}
```

Run this component in the browser. Keep the same array between renders to avoid a reload.

### Plain HTML

Serve the two files from `dist/`. Replace the filenames below with `aio.filename` and
`wasm.filename` from [the manifest](dist/gracia-manifest.json). Each file has its own hash.

```html
<script type="importmap">{ "imports": {
  "@gracia/web-sdk/aio": "/dist/GraciaAIO.<hash>.js",
  "@gracia/web-sdk/wasm": "/dist/GraciaWebPlayer.<hash>.js"
} }</script>
<div id="player" style="height: 70vh"></div>
<script type="module">
  import { mountGraciaPlayer } from "@gracia/web-sdk/aio";

  const mounted = mountGraciaPlayer(document.querySelector("#player"), {
    streaming: [{ streamingId: "content-id", token: "view-token", label: "Demo" }],
    localFiles: true,
    sceneSelector: "menu",
  });
</script>
```

Call `mounted.update(props)` to replace the full set of props. Call `mounted.unmount()`
when you remove the player from the page.

## Sources

Pass `streaming` or `sources` to the styled player. A nonempty `streaming` array takes priority.
The player gets stream metadata from the Gracia market API by default.

| Content | Prop | One array item |
| --- | --- | --- |
| Gracia stream | `streaming` | `{ streamingId: "content-id", token: "view-token", label: "Demo" }` |
| Direct GRV video | `sources` | `{ type: "grv", url: "https://example.com/scene.grv" }` |
| Direct MINT video | `sources` | `{ url: "https://example.com/scene.mint" }` |
| Static SOG scene | `sources` | `{ type: "static", url: "https://example.com/room.sog" }` |

For a direct video URL, the server must honor byte ranges with HTTP 206.
Allow cross-origin requests if the file has a different origin.
If a `.grv` needs a separate head, pass its bytes as `head` (`ArrayBuffer` or
`Uint8Array`). Set `sounds: false` to omit the GRV audio tracks.

Set `localFiles` to enable the file picker. For a file with a separate head, select both
`scene.grv` and `scene.grv.head`. To pass a local file in code, set `file` to a `File`.
For video, you can also pass a `FileSystemFileHandle`. A local `GraciaSource` can use
`{ type: "grv", file, url: "local://scene.grv" }`.

`GraciaApp.open(source)` takes one source. Call `app.start()` to run the frame loop.
To convert stream items to sources, call `await buildApiSources(items, baseUrl)`.

## Examples

Clone the repository. Run `bun install` and `bun run serve` at its root.
Open `https://localhost:6931`. The server reads the manifest at startup.
Restart the server if you replace the bundles.

Use the [React + Vite example](examples/react-vite/README.md) to test Gracia streams
through a local proxy. The plain HTML server only forwards the demo list under
`/api/market`. Stop it before you run `bun run serve:vite` at the repository root.
Both servers use port 6931.

| Integration | Demo | Source | Description |
| --- | --- | --- | --- |
| **Styled player** — `mountGraciaPlayer` | [Player](https://demo.gracia.ai/) | [`examples/plain/pages/index.html`](examples/plain/pages/index.html) | Styled player, playlist, local files, WebGPU/WebGL switch, XR |
| **Branching pack** — `mountGraciaPlayer` | — | [`examples/plain/pages/branching/index.html`](examples/plain/pages/branching/index.html) | Interactive branching scenario in 2D and XR |
| **Vanilla JS** — `GraciaApp` | [Vanilla UI](https://demo.gracia.ai/vanilla.html) | [`examples/plain/pages/vanilla.html`](examples/plain/pages/vanilla.html) | Low-level `GraciaApp` with custom controls and XR plugins |
| **React hooks** — `useGraciaPlayer` | [React](https://demo.gracia.ai/react.html) | [`examples/plain/pages/react.html`](examples/plain/pages/react.html) | Declarative React hooks and playlist |
| **Three.js (WebGL2)** — `SplatsObject` | [Three.js](https://demo.gracia.ai/three.html) | [`examples/plain/pages/three.html`](examples/plain/pages/three.html) | Splats in Three.js `WebGLRenderer` with SH relight and optional coarse-mesh shadows |
| **Three.js (WebGPU)** — `SplatsObject` | [Three.js WebGPU](https://demo.gracia.ai/threejs-wgpu.html) | [`examples/plain/pages/threejs-wgpu.html`](examples/plain/pages/threejs-wgpu.html) | Native WebGPU 2D/VR/AR splats with MSAA depth occlusion, multi-scene, and 3D XR menu |
| **8th Wall AR** — `XR8.Threejs` + `SplatsObject` | [8th Wall AR](https://demo.gracia.ai/8thwall.html) | [`examples/plain/pages/8thwall.html`](examples/plain/pages/8thwall.html) | Mobile WebAR 6DoF SLAM with tap-to-place, drag/pinch gestures, AR light presets, and HUD |
| **PlayCanvas** — `GraciaSplats` | [PlayCanvas](https://demo.gracia.ai/playcanvas.html) | [`examples/plain/pages/playcanvas.html`](examples/plain/pages/playcanvas.html) | Splats with depth test and opt-in shadow cast (`enableMesh = true`) |
| **Multi-instance** — shared `GPUDevice` | [Multi-instance](https://demo.gracia.ai/multi-instance.html) | [`examples/plain/pages/multi-instance.html`](examples/plain/pages/multi-instance.html) | Side-by-side `GraciaWebPlayer` instances on one `GPUDevice` |
| **XR UI testbed** — `ModernControls` | [XR UI](https://demo.gracia.ai/testbed-ui.html) | [`examples/plain/pages/testbed-ui.html`](examples/plain/pages/testbed-ui.html) | Desktop preview of `ModernControls` with custom `backgroundColor`, `borderColor`, and `tint` |
| **Scene editor** — `SplatsObject` | — | [`examples/plain/pages/editor/index.html`](examples/plain/pages/editor/index.html) | Scene transform, viewpoint, and boundary metadata editor |

### Full project examples

| Stack | Source | Description |
| --- | --- | --- |
| **React + Vite + TypeScript** | [`examples/react-vite`](examples/react-vite) | Vite setup with `graciaPlugin`, `GraciaReactPlayer`, HTTPS, Strict Mode, and cleanup |

## Vite plugin (recommended)

`graciaPlugin` sets the module aliases and the URL for the WASM module. It serves the module
in development and copies it into the production build.

```ts
import { graciaPlugin } from "@gracia/web-sdk/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), ...graciaPlugin({ bundle: "core", dedupe: true })],
});
```

Add `/// <reference types="@gracia/web-sdk/vite-plugin" />` to `src/vite-env.d.ts`.
The styled player uses `__GRACIA_MODULE_URL__` automatically. For a custom React UI, pass
`moduleUrl: __GRACIA_MODULE_URL__` to `useGraciaPlayer`.

| Option | Purpose |
| --- | --- |
| `bundle` | Select `"core"` or `"aio"`. Required. |
| `dedupe` | Set `true` to share one copy of React, React DOM, Three.js and `@react-three/fiber`. Pass a list of package names for a [local SDK](examples/react-vite/README.md#peer-resolution-in-this-example). |
| `distPath` | Local directory with the manifest and bundles. |
| `manifest` | Manifest object to use in place of the JSON file. |
| `assetsDir` | Output directory for the WASM module. The default is `assets`. |
| `baseUrl` | Base URL for the WASM module in production. Set it if the app runs under a subpath. |
| `wasmDevUrl` | Override the WASM module URL in development. |
| `wasmBuildUrl` | Override the full WASM module URL in production. |
| `streamingBaseUrl` | Set `__GRACIA_STREAMING_BASE_URL__` for the styled player's `streaming` prop. |

If you use a proxy, route both the content requests and the playback reports. For example,
the configuration below sends reports to `/api/market/api/v1/streaming/playback`.

```ts
const plugins = graciaPlugin({
  bundle: "core",
  streamingBaseUrl: "/api/market/api/v1/streaming/content",
});
```

## Serve `GraciaWebPlayer.js` (non-Vite)

`GraciaWebPlayer.<hash>.js` is precompiled Emscripten output. Serve it as a static file and never
process it through a bundler.

Read the manifest at `@gracia/web-sdk/manifest`. Each entry has a filename, a SHA-256 hash
and a size in bytes.

```json
{
  "core": { "filename": "GraciaSDK.<hash16>.js", "hash": "<sha256>", "size": 0 },
  "aio":  { "filename": "GraciaAIO.<hash16>.js", "hash": "<sha256>", "size": 0 },
  "wasm": { "filename": "GraciaWebPlayer.<hash16>.js", "hash": "<sha256>", "size": 0 }
}
```

### Webpack

Add this plugin to the Webpack configuration.

```js
import CopyPlugin from "copy-webpack-plugin";
import manifest from "@gracia/web-sdk/manifest";

const wasmFile = manifest.wasm.filename;

export default {
  plugins: [
    new CopyPlugin({
      patterns: [{
        from: `node_modules/@gracia/web-sdk/dist/${wasmFile}`,
        to: `assets/${wasmFile}`,
      }],
    }),
  ],
};
```

Use the copied URL in your app. For `useGraciaPlayer`, pass it as `moduleUrl`.
For the styled player, define `__GRACIA_MODULE_URL__` with `DefinePlugin` or supply a
stable `moduleFactory` function. Pass the function to the component or the mount helper.

```js
import { loadGraciaPlayer } from "@gracia/web-sdk/core";
import manifest from "@gracia/web-sdk/manifest";

const moduleFactory = () => loadGraciaPlayer(`/assets/${manifest.wasm.filename}`);
```

## Cache

Each of the three bundles uses a 16-digit hexadecimal content hash in its filename. Read
`manifest.wasm.filename` from `@gracia/web-sdk/manifest` (`dist/gracia-manifest.json`) so upgrades
automatically fetch the new file. Vite users get this from `graciaPlugin`.

Use these HTTP `Cache-Control` headers.

| Pattern | `Cache-Control` |
| --- | --- |
| `*.<hash16>.js` | `public, max-age=31536000, immutable` |
| Unhashed `*.js` | `no-cache, must-revalidate` |
| `*.html` | `no-cache, no-store, must-revalidate` |

## API overview

### Core

| Export | Description |
| --- | --- |
| `loadGraciaPlayer` (`loadGraciaModule`) | Loads `GraciaWebPlayer` from `@gracia/web-sdk/wasm` (call `Player.rendererParameters()` for Three.js `WebGPURenderer` limits or `Player.requestDevice()`) |
| `GraciaApp` | Browser host over `GraciaWebPlayer` (`<canvas>`, 2D loop, WebXR session, multi-scene `add`/`remove`, `GraciaPlugin` hooks) |
| `ExternalAudio` | Web Audio bridge for `.grv` spatial audio and legacy `.mint` `<audio>` tracks |
| `SplatsObject` | Three.js `Mesh` subclass for one `.grv`, `.mint`, or `.sog` over a shared `GraciaWebPlayer` (native WebGPU and WebGL2 2D/VR/AR, MSAA depth occlusion, independent playback, `visibility`, SH relight, opt-in `enableMesh` shadows, `AudioListener` bridge) |
| `GraciaSplats` | PlayCanvas WebGL2 adapter over `GraciaWebPlayer` (`path: "hybrid"`), with depth test and opt-in `enableMesh` shadow cast |

### React hooks and styled player

| Export | Description |
| --- | --- |
| `useGraciaPlayer(options)` | Manages `GraciaApp` lifecycle and returns reactive state (`playback`, `camera`, `xr`, `open`, `close`, `dispose`) |
| `useGraciaPlaylist(gracia, options?)` | Multi-source playlist (`next`, `prev`, `goTo`, `loadFromApi`) |
| `GraciaReactPlayer` | Styled React player component |
| `mountGraciaPlayer(container, props)` | Mounts the styled player and returns `{ player, update, unmount, openLocalFile }` |
| `GRACIA_PLAYER_DEFAULT_CSS` | Scoped default CSS string |
| `installGraciaPlayerStyles(target?)` | Installs default CSS into `document.head` or a `ShadowRoot` |

### Styled player

`GraciaReactPlayer` and `mountGraciaPlayer` share `GraciaPlayerProps`.
See [Sources](#sources) for file and stream formats.

| Prop | Default | Description |
| --- | --- | --- |
| `sources` / `streaming` | `[]` | Pre-built `GraciaSource` items, or `streamingId` + `token` pairs |
| `scenario` | — | Root configuration for a [branching pack](#branching) |
| `controls` | `true` | Show the on-screen controls. Use `xrOverlay` for the headset UI. |
| `sceneSelector` | `"stepper"` | `"stepper"`, `"tabs"` or `"menu"` for playlists. A branching pack always uses `"menu"`. |
| `cameraControls` | `false` | 2D camera selector (`orbit` / `look`) |
| `localFiles` | `false` | Adds local open-file button for `.grv`, `.mint`, `.sog`, and paired `<scene>.grv.head` |
| `muted` | `false` | Initial mute state on first ready only |
| `xrOverlay` | `{ bannerText: "EARLY BETA" }` | Set `false` to disable the headset UI or set `bannerText` at mount. |
| `xrBackend` | `"auto"` | `"auto"`, `"webgpu"`, or `"webgl"` (read at mount) |
| `xrScale` | `0.85` | XR resolution scale for the next XR session |
| `moduleFactory` | — | Optional async loader for `GraciaWebPlayer` when `__GRACIA_MODULE_URL__` is not used |
| `style` / `className` | — | Root styles and `--gr-player-*` CSS variables |
| `children` | — | Extra elements or render function `({ gracia, playlist }) => ReactNode` |
| Callbacks | — | `onReady`, `onProgress`, `onModeChange`, `onXRStart`, `onXREnd`, `onSceneChange`, `onError` |
| `eventLogger` | — | Optional UI and error callbacks `{ event?, error? }`. These are separate from [playback reports](#analytics-and-privacy). |

Use `ref.current` in React or `mounted.player` in plain JavaScript. The handle can be
`null` outside the mount. It provides these methods and read-only properties.

| Task | API |
| --- | --- |
| Playback | `play`, `pause`, `seek`, `open`, `close`, `openLocalFile` |
| Playlist | `next`, `prev`, `goTo` |
| View | `resetCamera`, `setCameraControls`, `setMode`, `toggleFullscreen` |
| State | `gracia`, `playlist`, `cameraControlsType` |

For fully custom UI, use `useGraciaPlayer`, `useGraciaPlaylist`, and `XROverlay`.

### Branching

At a fork, the viewer selects the next scene in 2D or XR. Use these fields on each item
in `streaming` or `sources`.

| Scene field | Description |
| --- | --- |
| `sceneOrder` | Unique numeric scene ID. The default is the zero-based index. The player reserves `-1` for the start prompt. |
| `nextSceneOrders` | IDs of the next scenes. Omit the field for the next item in the list. Use `[]` to end the story or two or more IDs for a fork. |
| `modalTitle` | Question at the fork for this scene |
| `scenarioName` | Choice label that leads to this scene |

The first scene is the default start. Use `scenario` to select a different start or to offer a choice.

| `scenario` field | Description |
| --- | --- |
| `roots` | IDs of possible start scenes. Two or more cause a prompt before playback. |
| `defaultRoot` | ID of the first choice at the start prompt. The player adds this ID to `roots` if necessary. It selects this choice on timeout. |
| `modalTitle` | Question at the start prompt |

```js
mountGraciaPlayer(root, {
  streaming: [
    { streamingId: "<intro>", token, label: "Intro", nextSceneOrders: [1, 2], modalTitle: "Where next?" },
    { streamingId: "<rooftop>", token, label: "Rooftop", scenarioName: "The rooftop", nextSceneOrders: [] },
    { streamingId: "<inside>", token, label: "Inside", scenarioName: "Stay inside" },
    { streamingId: "<party>", token, label: "Party", nextSceneOrders: [] },
  ],
});
```

See the [complete example](examples/plain/pages/branching/index.html).

- A fork prompt appears as the scene ends and holds the last frame. After 15 s with no answer, the
  player takes the first choice.
- The scene menu lists the path taken and lets the viewer revisit a fork to change their choice.
- A duplicate scene ID or a link to an unknown scene stops the pack load.
  The player calls `onError` with phase `"scenario"`.
- `eventLogger` receives `scenario_prompt` `{ from, reopened }` and `scenario_choose`
  `{ from, to, scenarioName }` (auto-selected countdown choices do not emit `scenario_choose`).
- Keep the same `sources`, `streaming` and `scenario` objects between renders.
  A new object restarts the story.

### XR

| Export | Description |
| --- | --- |
| `SceneManipulator` | Standalone `GraciaPlugin` for WebXR hand, controller, and transient-pointer grab, rotate, scale, and thumbstick movement (no Three.js or React) |
| `XRInputReader`, `XRControls` | Low-level WebXR input reader and scene transform controller used by `SceneManipulator` |
| `XROverlay` | `GraciaPlugin` for R3F/uikit XR panels, pointer rays, settings, and branching prompts |
| `BoundaryRenderer` | `GraciaPlugin` for 2D and XR boundary outline, walls, and fade from source `bounds` |
| `ModernControls` | VR control panel with play/pause, seek, A/B loop, mute, lock, speed, drag-to-reposition, and theme options (`backgroundColor`, `borderColor`, `tint`) |

XR projection layers use `0.85` of native resolution by default. Set `xrScale` on
`GraciaReactPlayer`, `mountGraciaPlayer`, `useGraciaPlayer` or `GraciaApp.create`.
For `GraciaWebPlayer.enterXR`, set `scale`. Try `0.70` to `0.80` for a higher frame rate
or `1.0` for a sharper image. Changes take effect at the next VR or AR session.

### Utilities

| Export | Description |
| --- | --- |
| `buildApiSources(items, baseUrl)` | Resolves streaming items into playable `GraciaSource` objects |
| `fetchStreamingMetadata(baseUrl, id, token)` | Fetches metadata for one streaming item |
| `ENV_PRESETS`, `envCoefsFromPreset` | Hand-tuned AR light presets for `player.setEnvLighting(...)` (use `Player.envCoefsFromSH` for probe SH) |
| `PLAYBACK_SPEEDS` | Preset slow-motion speeds `[1, 0.75, 0.5, 0.25]` |
| `screenView(center, origin?)` | Computes a default 2D `{ eye, target }` view from a scene center |
| `SceneBoundary`, `isValidBounds`, `boundsShape`, `sectorApexShift`, `XR_LOOK`, `SCREEN_LOOK`, `SECTOR_TILT_MAX`, `POLYGON_MAX_CORNERS`, `POLYGON_MAX_LAYERS` | Boundary geometry helpers and constants |

## Modes

| Mode | Key |
| --- | --- |
| 2D (WebGPU) | `pw` |
| 2D (WebGL2 hybrid, 524,288 splat cap) | `hw` |
| VR | `vr` |
| AR | `ar` |

## Requirements

- Check `navigator.gpu` before you mount the player. The hybrid WebGL2 path also needs
  [WebGPU](https://caniuse.com/webgpu).
- Use HTTPS or `localhost` for a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).
- For VR or AR, check WebXR support for the requested session type. Start the session
  from a user action.

## Gracia Streaming Infrastructure

Gracia hosts and serves volumetric scenes with access control for each scene. See
**[docs.gracia.ai/streaming-usage](https://docs.gracia.ai/streaming-usage)**.

## Analytics and privacy

The styled player and React hooks use `GraciaApp.open`. It reports playback of Gracia
streams and direct HTTP or HTTPS video URLs to Gracia Labs. Local files, static scenes
and independent objects from `app.add()` do not produce playback reports.
The standalone `GraciaWebPlayer` has no playback reporter.

Reports include playback events and the available page origin and path. A stream
report includes the stream ID and Gracia view token. A direct file report includes
the file origin and path. The SDK strips URL credentials, query strings and fragments.
Keep personal data out of SDK inputs and URL paths. Describe the player in your
privacy notice.

The SDK uses `localStorage` for a random viewer ID (`gr-viewer`) and a queue of
reports (`gr-outbox`). The [privacy notice](PRIVACY.md) explains the report fields,
retry period, IP address hash and retention periods.

The SDK has no client switch for playback reports. Contact [Gracia](mailto:support@gracia.ai)
to disable collection for a partner account. The player can still send requests.
See [Retention and reporting](PRIVACY.md#retention-and-reporting) and
[LICENSE, Part A, Section 9](LICENSE).

## Acknowledgements

Thanks to [Martin Valigursky](https://github.com/mvaligursky) for help with the PlayCanvas
integration.

## License

[`LICENSE`](./LICENSE) sets the terms for the SDK and the examples.

| Scope | License | Section |
| --- | --- | --- |
| **Gracia Web SDK** — `dist/**` (`GraciaWebPlayer`, `GraciaSDK`, `GraciaAIO`, WASM modules, type definitions, and Vite plugin) | Proprietary | [`LICENSE`](./LICENSE) — Part A |
| **Examples, samples, and documentation** | MIT | [`LICENSE`](./LICENSE) — Part B |

Third-party dependencies keep their own licenses. Demo 4DGS content is for demonstration
and evaluation only. See [CONTENT-LICENSE](CONTENT-LICENSE). For enterprise terms,
write to [support@gracia.ai](mailto:support@gracia.ai).
