import { babylonEngine } from "./babylon.js";
import { gaussianSplatLiteEngine } from "./gaussian-splat-lite.js";
import { graciaEngine } from "./gracia.js";
import { playCanvasEngine } from "./playcanvas.js";
import { sparkEngine } from "./spark.js";

/**
 * Registered benchmark engines. Adding another engine requires only one adapter implementing
 * `{ id, name, preload?, create(env) => { backend, sortMode?, splatCount, cutSplats?, waitReady?, render, dispose } }`.
 */
export const ENGINES = [graciaEngine, playCanvasEngine, gaussianSplatLiteEngine, sparkEngine, babylonEngine];
