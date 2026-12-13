# Gracia Web SDK

Volumetric video player for the web. Render Gaussian-splat scenes in the browser (flat screen, VR,
or AR) with one JavaScript package.

For coding agents that set up this SDK in an application, start with [`AGENTS.md`](AGENTS.md).

**Live demos:** [Player](https://demo.gracia.ai/) · [Vanilla UI](https://demo.gracia.ai/vanilla.html) · [React](https://demo.gracia.ai/react.html) · [Three.js](https://demo.gracia.ai/three.html) · [PlayCanvas](https://demo.gracia.ai/playcanvas.html)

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
| `@gracia/web-sdk/vite-plugin` | `vite-plugin/index.mjs` + `.d.ts` | Vite plugin for aliases, dev WASM serve, build copy, and defines |

`GraciaAIO.<hash>.js` bundles third-party libraries unmodified under their original licenses.

## Install

```sh
npm install github:gracia-labs/web-sdk
```

Or add to `package.json`:

```json
"@gracia/web-sdk": "github:gracia-labs/web-sdk"
```

`@gracia/web-sdk/core` is one ESM module with top-level static imports for React, Three.js, and R3F
XR UI packages. When a bundler resolves `@gracia/web-sdk/core`, install all seven peer packages
(match the versions in `package.json`, plus `@preact/signals-core`):

```sh
npm install react react-dom three @react-three/fiber @react-three/uikit @pmndrs/pointer-events @preact/signals-core
```

For apps without React or R3F (plain HTML, Three.js-only, PlayCanvas, or custom engines), import
from `@gracia/web-sdk/aio` (no peer packages required) or import `GraciaWebPlayer` directly from
`@gracia/web-sdk/wasm` (no JS dependencies).

| Peer dependency | Used by |
| --- | --- |
| `react`, `react-dom` | `useGraciaPlayer`, `useGraciaPlaylist`, `GraciaReactPlayer`, `mountGraciaPlayer` |
| `three` | `SplatsObject`, `XROverlay`, `BoundaryRenderer`, `ModernControls`, `GraciaReactPlayer` |
| `@react-three/fiber`, `@react-three/uikit`, `@pmndrs/pointer-events`, `@preact/signals-core` | `XROverlay`, `ModernControls`, `GraciaReactPlayer` |
| `playcanvas` | `GraciaSplats` (peer of your PlayCanvas app) |

## Quick start

The fastest path is the styled player: drop-in playback, seek, scene switch, fullscreen, local file
open, and VR/AR launch where supported. Default styles install automatically and scope under
`.gr-player`.

React apps import `GraciaReactPlayer` from `@gracia/web-sdk/core`. Plain HTML pages import
`mountGraciaPlayer` from `@gracia/web-sdk/aio`.

### React

```tsx
import { GraciaReactPlayer } from "@gracia/web-sdk/core";
import { useMemo } from "react";

export function Player() {
  const streaming = useMemo(
    () => [{ streamingId: "content-id", token: "view-token", label: "Demo" }],
    [],
  );

  return <GraciaReactPlayer streaming={streaming} localFiles sceneSelector="menu" />;
}
```

With the Vite plugin, `__GRACIA_MODULE_URL__` wires the WASM module at build time. Streaming tokens
resolve against the Gracia market API by default.

### Plain HTML

```html
<script type="importmap">{ "imports": {
  "@gracia/web-sdk/aio": "/dist/GraciaAIO.<hash>.js",
  "@gracia/web-sdk/wasm": "/dist/GraciaWebPlayer.<hash>.js"
} }</script>
<div id="player"></div>
<script type="module">
  import { mountGraciaPlayer } from "@gracia/web-sdk/aio";

  const mounted = mountGraciaPlayer(document.querySelector("#player"), {
    streaming: [{ streamingId: "content-id", token: "view-token", label: "Demo" }],
    localFiles: true,
    sceneSelector: "menu",
  });

  mounted.update({ streaming: [{ streamingId: "next-id", token: "view-token", label: "Next" }] });
  mounted.unmount();
</script>
```

Run the local demos: clone this repository, run `bun install` and `bun run serve`, then open
`https://localhost:6931`. Run the React + Vite example with `bun run serve:vite`.

## Examples

Each HTML demo is self-contained. Open its source for a complete integration.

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
| **SOG benchmark** — `GraciaWebPlayer` | — | [`examples/plain/pages/benchmark/index.html`](examples/plain/pages/benchmark/index.html) | Minimal `.sog` renderer comparison against PlayCanvas, SparkJS, and Babylon.js (FPS, GPU/CPU ms, VRAM) |

### Full project examples

| Stack | Source | Description |
| --- | --- | --- |
| **React + Vite + TypeScript** | [`examples/react-vite`](examples/react-vite) | Vite setup with `graciaPlugin`, `GraciaReactPlayer`, HTTPS, Strict Mode, and cleanup |

## Vite plugin (recommended)

`graciaPlugin` configures aliases, WASM dev serve, build copy, and defines in one call:

```ts
import { graciaPlugin } from "@gracia/web-sdk/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), ...graciaPlugin({ bundle: "core", dedupe: true })],
});
```

Add `/// <reference types="@gracia/web-sdk/vite-plugin" />` to `src/vite-env.d.ts` for TypeScript
globals (`__GRACIA_MODULE_URL__`, `__GRACIA_STREAMING_BASE_URL__`).

Plugin options:

- `bundle` — `"core"` or `"aio"` (required)
- `dedupe` — `true` (dedupes `react`, `react-dom`, `three`, `@react-three/fiber`) or an explicit
  `string[]` of package names
- `baseUrl` / `assetsDir` / `wasmDevUrl` / `wasmBuildUrl` — override asset paths (pass `baseUrl` or
  explicit WASM URLs when Vite `base` is not `"/"`)
- `distPath` / `manifest` — override where `gracia-manifest.json` loads from
- `streamingBaseUrl` — override the default Gracia market API base URL (for example a dev proxy):

```ts
...graciaPlugin({
  bundle: "core",
  streamingBaseUrl: "/api/market/api/v1/streaming/content",
})
```

## Serve `GraciaWebPlayer.js` (non-Vite)

`GraciaWebPlayer.<hash>.js` is precompiled Emscripten output. Serve it as a static file and never
process it through a bundler.

Read the manifest at `@gracia/web-sdk/manifest`. Its JSON structure is:

```json
{
  "core": { "filename": "GraciaSDK.<hash16>.js", "hash": "<sha256>", "size": 0 },
  "aio":  { "filename": "GraciaAIO.<hash16>.js", "hash": "<sha256>", "size": 0 },
  "wasm": { "filename": "GraciaWebPlayer.<hash16>.js", "hash": "<sha256>", "size": 0 }
}
```

**Webpack example:**

```js
import manifest from "@gracia/web-sdk/manifest";

const wasmFile = manifest.wasm.filename;

new CopyPlugin({
  patterns: [{
    from: `node_modules/@gracia/web-sdk/dist/${wasmFile}`,
    to: `assets/${wasmFile}`,
  }],
});
```

Pass the copied URL to the player:

- For `useGraciaPlayer`: `useGraciaPlayer({ containerRef, moduleUrl: \`/assets/${wasmFile}\` })`
- For `GraciaReactPlayer` or `mountGraciaPlayer`: define `__GRACIA_MODULE_URL__` with `DefinePlugin`
  or pass `moduleFactory={() => loadGraciaPlayer(\`/assets/${wasmFile}\`)}`

## Cache

Each SDK artifact uses a deterministic 16-hex-character content hash in its filename. Read
`manifest.wasm.filename` from `@gracia/web-sdk/manifest` (`dist/gracia-manifest.json`) so upgrades
automatically fetch the new file. Vite users get this from `graciaPlugin`.

Recommended HTTP `Cache-Control` headers:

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
| `mountGraciaPlayer(container, props)` | Vanilla mount helper; returns `{ player, update, unmount, openLocalFile }` |
| `GRACIA_PLAYER_DEFAULT_CSS` | Scoped default CSS string |
| `installGraciaPlayerStyles(target?)` | Installs default CSS into `document.head` or a `ShadowRoot` |

### Styled player

`GraciaReactPlayer` and `mountGraciaPlayer` share `GraciaPlayerProps`. Pass `sources` or `streaming`
(`streamingId` + `token`); when both are non-empty, `streaming` wins. Metadata resolves against the
Gracia market API by default; override only with `graciaPlugin({ streamingBaseUrl })` or
`buildApiSources(items, baseUrl)`.

| Prop | Default | Description |
| --- | --- | --- |
| `sources` / `streaming` | `[]` | Pre-built `GraciaSource` items, or `streamingId` + `token` pairs |
| `scenario` | — | Root configuration for a branching pack; see [Branching](#branching) |
| `controls` | `true` | Built-in playback, scene, and XR UI |
| `sceneSelector` | `"stepper"` | `"stepper"`, `"tabs"`, or `"menu"` for playlists (forced to `"menu"` when branching) |
| `cameraControls` | `false` | 2D camera selector (`orbit` / `look`) |
| `localFiles` | `false` | Adds local open-file button for `.grv`, `.mint`, `.sog`, and paired `<scene>.grv.head` |
| `muted` | `false` | Initial mute state on first ready only |
| `xrOverlay` | `{ bannerText: "EARLY BETA" }` | `false` disables in-headset UI; object customizes `bannerText` |
| `xrBackend` | `"auto"` | `"auto"`, `"webgpu"`, or `"webgl"` (read at mount) |
| `xrScale` | `0.85` | XR resolution scale (`0.5`–`1.0`), applied on next XR entry |
| `moduleFactory` | — | Optional async loader for `GraciaWebPlayer` when `__GRACIA_MODULE_URL__` is not used |
| `style` / `className` | — | Root styles; customize look with `--gr-player-*` CSS variables |
| `children` | — | Extra elements or render function `({ gracia, playlist }) => ReactNode` |
| Callbacks | — | `onReady`, `onProgress`, `onModeChange`, `onXRStart`, `onXREnd`, `onSceneChange`, `onError` |
| `eventLogger` | — | Structured UI and error logger `{ event?, error? }` |

Imperative handle (`ref.current` or `mountGraciaPlayer(...).player`): `play`, `pause`, `seek`,
`open`, `close`, `next`, `prev`, `goTo`, `resetCamera`, `setCameraControls`, `setMode`,
`toggleFullscreen`, `openLocalFile`, plus readonly `gracia`, `playlist`, and `cameraControlsType`.

For fully custom UI, use `useGraciaPlayer`, `useGraciaPlaylist`, and `XROverlay`.

### Branching

A pack branches when scenes declare which scenes follow them. At a fork, the viewer selects the
next scene in 2D or XR. Add these fields to items of `streaming` or `sources`:

| Scene field | Description |
| --- | --- |
| `sceneOrder` | Unique scene id in the pack (defaults to its 0-based index) |
| `nextSceneOrders` | Ids of scenes that can follow: unset plays the next item, `[]` ends the story, two or more create a fork |
| `modalTitle` | Question shown at this scene's fork |
| `scenarioName` | Choice label that leads to this scene |

Pass `scenario` only when the pack can open at more than one root scene:

| `scenario` field | Description |
| --- | --- |
| `roots` | Scene ids where the story can open (two or more prompt before playback starts) |
| `defaultRoot` | Opening scene selected on timeout |
| `modalTitle` | Question shown at the opening fork |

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

`sources` accept the same fields beside `url`. See
[`examples/plain/pages/branching/index.html`](examples/plain/pages/branching/index.html).

- A fork prompt appears as the scene ends and holds the last frame. After 15 s with no answer, the
  player takes the first choice.
- The scene menu lists the path taken and lets the viewer revisit a fork to change their choice.
  Branching packs always use `"menu"` regardless of `sceneSelector`.
- A link to a missing scene id stops the player and emits `onError` with phase `"scenario"`.
- `eventLogger` receives `scenario_prompt` `{ from, reopened }` and `scenario_choose`
  `{ from, to, scenarioName }` (auto-selected countdown choices do not emit `scenario_choose`).
- `sources`, `streaming`, and `scenario` restart the story when their object identity changes:
  memoize them.

### XR

| Export | Description |
| --- | --- |
| `SceneManipulator` | Standalone `GraciaPlugin` for WebXR hand, controller, and transient-pointer grab, rotate, scale, and thumbstick movement (no Three.js or React) |
| `XRInputReader`, `XRControls` | Low-level WebXR input reader and scene transform controller used by `SceneManipulator` |
| `XROverlay` | `GraciaPlugin` for R3F/uikit XR panels, pointer rays, settings, and branching prompts |
| `BoundaryRenderer` | `GraciaPlugin` for 2D and XR boundary outline, walls, and fade from source `bounds` |
| `ModernControls` | VR control panel with play/pause, seek, A/B loop, mute, lock, speed, drag-to-reposition, and theme options (`backgroundColor`, `borderColor`, `tint`) |

**XR resolution scale (`xrScale` / `scale`):** XR projection layers render at `0.85` of native
resolution by default (`xrScale` on `GraciaReactPlayer`, `mountGraciaPlayer`, `useGraciaPlayer`,
and `GraciaApp.create`, or `scale` on `GraciaWebPlayer.enterXR`). Lower it (for example `0.70` to
`0.80`) for heavy scenes to hold headset frame rate, or raise it up to `1.0` for sharper output.
Changes take effect on the next VR or AR entry.

### Utilities

| Export | Description |
| --- | --- |
| `buildApiSources(items, baseUrl)` | Resolves streaming items into playable `GraciaSource` objects |
| `fetchStreamingMetadata(baseUrl, id, token)` | Fetches metadata for one streaming item |
| `ENV_PRESETS`, `envCoefsFromPreset` | Hand-tuned AR light presets for `player.setEnvLighting(...)` (use `Player.envCoefsFromSH` for probe SH) |
| `PLAYBACK_SPEEDS` | Preset slow-motion speeds `[1, 0.75, 0.5, 0.25]` |
| `screenView(center, origin?)` | Computes a default 2D `{ eye, target }` view from a scene center |
| `SceneBoundary`, `isValidBounds`, `boundsShape`, `sectorApexShift`, `XR_LOOK`, `SCREEN_LOOK`, `SECTOR_TILT_MAX`, `POLYGON_MAX_CORNERS`, `POLYGON_MAX_LAYERS` | Boundary geometry helpers and constants |
| `WatchTime`, `watchTime` | Watch-time tracker for Gracia streams |

## Modes

| Mode | Key |
| --- | --- |
| 2D (WebGPU) | `pw` |
| 2D (WebGL2 hybrid, 524,288 splat cap) | `hw` |
| VR | `vr` |
| AR | `ar` |

## Requirements

- **WebGPU** — `navigator.gpu` is required ([support](https://caniuse.com/webgpu)): Chrome 113+,
  Edge 113+, Safari 26+ (macOS, iOS, visionOS 26; or WebGPU feature flag on older Safari), Firefox
  Nightly (flag)
- **HTTPS** — WebGPU and WebXR require a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)
  on non-localhost origins
- **WebXR** — required for VR and AR modes (Meta Quest Browser, Pico Browser, Apple Vision Pro)

## Gracia Streaming Infrastructure

Gracia hosts and serves volumetric scenes with access control for each scene. See
**[docs.gracia.ai/streaming-usage](https://docs.gracia.ai/streaming-usage)**.

## Analytics and privacy

For scenes streamed from Gracia, the player sends playback reports to Gracia Labs. See
[PRIVACY.md](PRIVACY.md) for full details.

- **Sent** — content ID, seconds played and played ranges, random IDs for the page load and tab
- **Never sent** — names, emails, user or account IDs, cookies, page URLs, location
- **IP address** — used only transiently for rate limits, not stored with reports
- **Browser storage** — random tab ID in `sessionStorage` under `gr-wt` until the tab closes
- **Integrators** — do not pass personal data (user IDs, emails, user tokens) to the SDK

To turn reports off, set this before you open a scene (from the bundle that your app uses, `/core`
or `/aio`):

```js
import { GraciaApp } from "@gracia/web-sdk/core";

GraciaApp.reportWatchTime = false;
```

## Acknowledgements

Thanks to [Martin Valigursky](https://github.com/mvaligursky) for help with the PlayCanvas
integration.

## License

This repository uses two licenses in [`LICENSE`](./LICENSE):

| Scope | License | Section |
| --- | --- | --- |
| **Gracia Web SDK** — `dist/**` (`GraciaWebPlayer`, `GraciaSDK`, `GraciaAIO`, WASM modules, type definitions, and Vite plugin) | Proprietary | [`LICENSE`](./LICENSE) — Part A |
| **Examples, samples, and documentation** | MIT | [`LICENSE`](./LICENSE) — Part B |

Third-party dependencies keep their own licenses. Demo 4DGS content is for demonstration and
evaluation only; see [CONTENT-LICENSE](CONTENT-LICENSE). For enterprise licensing, write to
support@gracia.ai.
