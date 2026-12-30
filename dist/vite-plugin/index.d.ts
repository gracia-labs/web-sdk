import { Plugin } from 'vite';

interface GraciaArtifact {
    filename: string;
    hash: string;
    size: number;
}
interface GraciaManifest {
    core: GraciaArtifact;
    aio: GraciaArtifact;
    wasm: GraciaArtifact;
}
interface GraciaPluginOptions {
    /** Defaults to `gracia-manifest.json` in `distPath`. */
    manifest?: GraciaManifest;
    /** Which SDK bundle the app imports: `"core"` (default, `@gracia/web-sdk`) or `"aio"`. */
    bundle?: "core" | "aio";
    /** Local directory containing hashed artifacts. */
    distPath?: string;
    /** Production asset origin. Defaults to Vite `base`. */
    baseUrl?: string;
    /** Output subdirectory for WASM in production builds. Default: `assets`. */
    assetsDir?: string;
    /** Override dev-time WASM URL. Defaults to `/<vite-base>/<manifest.wasm.filename>`. */
    wasmDevUrl?: string;
    /** Override production WASM URL. Defaults to `<baseUrl>/<assetsDir>/<manifest.wasm.filename>`. */
    wasmBuildUrl?: string;
    /** Dedupe shared peers when using React/Three/R3F alongside the SDK. */
    dedupe?: boolean | string[];
    /**
     * Streaming API base injected as `__GRACIA_STREAMING_BASE_URL__` for
     * `<GraciaPlayer />` when resolving `{ streamingId, token }` items in `sources`.
     */
    streamingBaseUrl?: string;
}
declare global {
    /** Injected by `graciaPlugin` — hashed WASM module URL. */
    const __GRACIA_MODULE_URL__: string;
    /** Injected by `graciaPlugin` when `streamingBaseUrl` is set. */
    const __GRACIA_STREAMING_BASE_URL__: string | undefined;
}
declare function graciaPlugin(opts?: GraciaPluginOptions): Plugin[];

export { type GraciaArtifact, type GraciaManifest, type GraciaPluginOptions, graciaPlugin };
