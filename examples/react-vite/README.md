# Gracia Web SDK with React and Vite

This TypeScript example uses the styled player, the local SDK bundles and a Vite
development proxy for Gracia streams.

## Quick start

Stop the plain HTML server first. Both servers use port 6931.
Run these commands at the repository root.

```sh
bun install
bun run serve:vite
```

The second command installs this example's dependencies and starts Vite.
To start from this directory, run `bun install` and `bun run dev` here.

Open `https://localhost:6931`. The `vite-plugin-mkcert` plugin creates a local
HTTPS certificate.

## LAN and device test

For a phone, tablet or headset on the same network, run `bun run dev --host`
from this directory. Open the HTTPS network URL that Vite prints. The device must
trust the certificate for that address. See [browser requirements](../../README.md#requirements).

## Integration

For a new app, start with the [Vite plugin](../../README.md#vite-plugin-recommended).
This example adds a local SDK path, HTTPS and a proxy in [vite.config.ts](vite.config.ts).
The [Vite type reference](src/vite-env.d.ts) declares `__GRACIA_MODULE_URL__` and
`__GRACIA_STREAMING_BASE_URL__` for TypeScript.

### Peer resolution in this example

[package.json](package.json) links the SDK with `file:../..`. The bundle lives outside
the app. Vite can look for its imports outside this app's `node_modules`.

The plugin uses `distPath` to read [the local manifest](../../dist/gracia-manifest.json).
Its `dedupe` list names all seven [core dependencies](../../README.md#install) so that
Vite resolves each one from this app. Keep `@preact/signals-core` in the app's direct
dependencies.

### App entry

[main.tsx](src/main.tsx) checks `navigator.gpu` before it mounts the app in React
Strict Mode. [App.tsx](src/App.tsx) stores the stream list in state. It defines
the styles and the logger outside the component.

```tsx
<GraciaPlayer
  sources={sources}
  localFiles
  cameraControls
  sceneSelector="menu"
  style={playerStyle}
  eventLogger={playerLogger}
/>
```

The styled player and `useGraciaPlayer` use `__GRACIA_MODULE_URL__` automatically. For an explicit
URL, pass `useGraciaPlayer({ containerRef, wasmUrl: __GRACIA_MODULE_URL__ })`.

## Demo API and playback reports

The Vite development server removes the `/api/market` prefix and forwards requests
to `https://market.gracia.ai`.

| Request | Local path |
| --- | --- |
| Demo list from `App.tsx` | `/api/market/api/v1/demo` |
| Content base URL from `streamingBaseUrl` | `/api/market/api/v1/streaming/content` |
| Playback reports for these streams | `POST /api/market/api/v1/streaming/playback` |

The example's `eventLogger` writes UI events and errors to the console. It has no
effect on [playback reports](../../README.md#analytics-and-privacy). Read the
[privacy notice](../../PRIVACY.md) before deployment.

## Production build

Run `bun run build` in this directory. The output includes the static WASM module.
It does not include the Vite development proxy.

Replace the demo loader and token with your own stream list and Gracia view tokens.
Remove `streamingBaseUrl` to use the Gracia market API directly. If you keep the
custom URL, configure the production proxy for both content and playback requests.
