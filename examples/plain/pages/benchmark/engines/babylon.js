const BABYLON_VERSION = "9.39.0";
const URLS = [
    `https://cdn.jsdelivr.net/npm/babylonjs@${BABYLON_VERSION}/babylon.js`,
    `https://cdn.jsdelivr.net/npm/babylonjs-loaders@${BABYLON_VERSION}/babylonjs.loaders.min.js`,
];

let modPromise = null;
const loadScript = (src) =>
    new Promise((resolve, reject) => {
        const s = Object.assign(document.createElement("script"), { src, async: false, onload: resolve, onerror: () => reject(new Error(`Failed to load ${src}`)) });
        document.head.appendChild(s);
    });

const load = () =>
    globalThis.BABYLON?.GaussianSplattingMesh
        ? Promise.resolve(globalThis.BABYLON)
        : (modPromise ??= (async () => {
              for (const u of URLS) await loadScript(u);
              if (!globalThis.BABYLON) throw new Error("BABYLON global missing");
              return globalThis.BABYLON;
          })());

async function createEngine(BABYLON, canvas, width, height, contextOpts) {
    if (navigator.gpu && (await BABYLON.WebGPUEngine?.IsSupportedAsync)) {
        try {
            const engine = new BABYLON.WebGPUEngine(canvas, {
                antialias: contextOpts.antialias,
                stencil: contextOpts.stencil,
                powerPreference: contextOpts.powerPreference,
                adaptToDeviceRatio: false,
                premultipliedAlpha: false,
                doNotHandleContextLost: true,
            });
            await engine.initAsync();
            engine.setSize(width, height);
            return { engine, isWebGpu: true };
        } catch {
            // Fall back to WebGL2 when WebGPU engine initialization fails.
        }
    }
    const engine = new BABYLON.Engine(canvas, false, contextOpts, false);
    engine.setSize(width, height);
    return { engine, isWebGpu: false };
}

export const babylonEngine = {
    id: "babylon",
    name: "Babylon.js",
    preload: load,

    async create({ canvas, width, height, sogBytes, sogMeta, flipX, contextOpts }) {
        const BABYLON = await load();
        const { engine, isWebGpu } = await createEngine(BABYLON, canvas, width, height, contextOpts);

        let scene = null;
        try {
            scene = new BABYLON.Scene(engine);
            scene.detachControl();
            scene.skipPointerMovePicking = true;
            scene.clearColor = new BABYLON.Color4(0, 0, 0, 1);

            const camera = new BABYLON.FreeCamera("cam", new BABYLON.Vector3(0, 0, -3), scene);
            camera.fovMode = BABYLON.Camera.FOVMODE_VERTICAL_FIXED;

            // Enable Babylon's WebGPU compute radix sorter before loading so it enters GPU mode directly.
            if (BABYLON.GaussianSplattingMeshBase) BABYLON.GaussianSplattingMeshBase.UseGpuSort = isWebGpu;
            if (isWebGpu) await BABYLON.GaussianSplattingGpuSorter?.LoadDependenciesAsync?.();

            const file = new File([sogBytes], "scene.sog", { type: "application/octet-stream" });
            const { meshes } = await BABYLON.ImportMeshAsync(file, scene, { pluginExtension: ".sog" });
            const mesh = meshes.find((m) => m.splatCount > 0 || m instanceof BABYLON.GaussianSplattingMesh) ?? meshes[0];
            if (!mesh) throw new Error("Babylon.js did not produce a splat mesh");

            // Replace Babylon's default SOG Y-flip and map canonical RH (+Y up, -Z fwd) to Babylon LH (+Z fwd).
            mesh.scaling.set(1, flipX ? -1 : 1, flipX ? 1 : -1);
            mesh.alwaysSelectAsActiveMesh = true;
            mesh.computeWorldMatrix(true);

            const targetVec = new BABYLON.Vector3();
            const syncCamera = (cam) => {
                camera.fov = (cam.fovDeg * Math.PI) / 180;
                camera.minZ = cam.near;
                camera.maxZ = cam.far;
                camera.position.set(cam.eye[0], cam.eye[1], -cam.eye[2]);
                camera.upVector.set(cam.up[0], cam.up[1], -cam.up[2]);
                targetVec.set(cam.target[0], cam.target[1], -cam.target[2]);
                camera.setTarget(targetVec);
            };

            return {
                backend: isWebGpu ? "WebGPU" : "WebGL2",
                get sortMode() {
                    return mesh._isGpuSortActive ? "GPU" : "CPU";
                },
                splatCount: mesh.renderedSplatCount || mesh.splatCount || sogMeta.count,
                async waitReady(cam) {
                    syncCamera(cam);
                    await scene.whenReadyAsync();
                },
                render(cam) {
                    syncCamera(cam);
                    engine.beginFrame();
                    scene.render();
                    engine.endFrame();
                },
                dispose() {
                    scene.dispose();
                    engine.dispose();
                },
            };
        } catch (err) {
            scene?.dispose();
            engine.dispose();
            throw err;
        }
    },
};
