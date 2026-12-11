# Gracia — React + Vite Example

Minimal React + TypeScript + Vite app over `@gracia/web-sdk`.

## Quick start

From the repository root:

```sh
bun install
bun run serve:vite
```

`serve:vite` installs dependencies inside this example directory before it starts Vite, because
this example has its own `package.json`.

Or run directly from this directory:

```sh
bun install
bun run dev
```

Open `https://localhost:6931` (`vite-plugin-mkcert` creates a local HTTPS certificate).

## LAN and device test

WebGPU and WebXR require a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).
`localhost` counts as secure, whereas LAN IP addresses such as `192.168.x.x` require HTTPS. With
`vite-plugin-mkcert`, open `https://<your-lan-ip>:6931` on a phone, tablet, or headset on the same
network.

## Integration

```ts
// vite.config.ts
import { graciaPlugin } from "@gracia/web-sdk/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import mkcert from "vite-plugin-mkcert";

export default defineConfig({
  plugins: [react(), mkcert(), ...graciaPlugin({ bundle: "core", dedupe: true })],
});
```

Add `/// <reference types="@gracia/web-sdk/vite-plugin" />` in `src/vite-env.d.ts` so TypeScript
knows `__GRACIA_MODULE_URL__` and `__GRACIA_STREAMING_BASE_URL__`.

`graciaPlugin` performs five tasks:

- Reads `dist/gracia-manifest.json` from the installed SDK
- Maps `@gracia/web-sdk/core`, `/aio`, and `/wasm` to their hashed artifacts
- Serves `GraciaWebPlayer.<hash>.js` in dev and copies it to `assets/` on build
- Injects `__GRACIA_MODULE_URL__` (and `__GRACIA_STREAMING_BASE_URL__` when set)
- Applies `dedupe` so React, Three.js, and R3F resolve to one instance

### Peer resolution in this example

In a normal app installed from git, `dedupe: true` (`react`, `react-dom`, `three`,
`@react-three/fiber`) is enough because the SDK sits inside your app's `node_modules`.

This example links the SDK with `file:../..` outside its own directory, so Vite resolves bare
imports in `../../dist/` outside this app's `node_modules`. For that reason `vite.config.ts` passes
`distPath` and lists all seven peer packages in `dedupe` (`@react-three/uikit`,
`@pmndrs/pointer-events`, and `@preact/signals-core` too), and `package.json` lists
`@preact/signals-core` directly so it hoists to top-level `node_modules`.

### App entry (`src/App.tsx`)

`src/main.tsx` checks `navigator.gpu` before it mounts `<App />` inside `<StrictMode>`.
`src/App.tsx` renders `<GraciaReactPlayer>` with memoized style and logger objects:

```tsx
import { GraciaReactPlayer } from "@gracia/web-sdk/core";

<GraciaReactPlayer
  streaming={streaming}
  localFiles
  cameraControls
  sceneSelector="menu"
  style={playerStyle}
  eventLogger={playerLogger}
/>
```

`GraciaReactPlayer` reads `__GRACIA_MODULE_URL__` automatically; do not pass `moduleUrl`. For
custom controls instead of the styled player, use `useGraciaPlayer({ containerRef, moduleUrl: __GRACIA_MODULE_URL__ })`.

## Demo-only config

This example proxies `/api/market` in `vite.config.ts`, passes
`streamingBaseUrl: "/api/market/api/v1/streaming/content"`, and loads public demo streams in
`src/App.tsx`. Remove the proxy and demo loader in your own app; the default streaming base URL
targets the Gracia market API directly.

## Peer dependencies

This example pins React 19, Three.js 0.187, `@react-three/fiber` 9, and `@react-three/uikit` 1 to
match the optional peer versions declared in the root `package.json`.
