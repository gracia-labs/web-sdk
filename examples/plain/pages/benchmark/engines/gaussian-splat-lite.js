let depsPromise = null;
const load = () =>
    (depsPromise ??= Promise.all([import("three"), import("three/webgpu"), import("gaussian-splat-lite")]).then(
        ([THREE, webgpu, gsl]) => ({
            THREE,
            WebGPURenderer: webgpu.WebGPURenderer,
            ...gsl,
        }),
    ));

async function getStorageLimits() {
    const adapter = await navigator.gpu
        ?.requestAdapter({ powerPreference: "high-performance" })
        .catch(() => null);
    if (!adapter) return undefined;
    return {
        maxStorageBufferBindingSize: adapter.limits.maxStorageBufferBindingSize,
        maxBufferSize: adapter.limits.maxBufferSize,
    };
}

export const gaussianSplatLiteEngine = {
    id: "gaussian-splat-lite",
    name: "Gaussian-Splat-Lite",
    preload: load,

    async create({ canvas, width, height, sogBytes, sogMeta, flipX, contextOpts }) {
        const { THREE, WebGPURenderer, GaussianSplatRenderer, SplatMesh, SplatFileType } = await load();

        // Blend in sRGB like GSL's own viewer and the other engines; restore on dispose so shared THREE state stays clean.
        const prevWorkingColorSpace = THREE.ColorManagement.workingColorSpace;
        THREE.ColorManagement.workingColorSpace = THREE.SRGBColorSpace;

        let renderer = null;
        let splatRenderer = null;
        let splats = null;
        try {
            const requiredLimits = navigator.gpu ? await getStorageLimits() : undefined;
            renderer = new WebGPURenderer({
                canvas,
                antialias: contextOpts.antialias,
                alpha: contextOpts.alpha,
                depth: contextOpts.depth,
                stencil: contextOpts.stencil,
                powerPreference: contextOpts.powerPreference,
                requiredLimits,
            });
            await renderer.init();
            renderer.setPixelRatio(1);
            renderer.setSize(width, height, false);
            renderer.toneMapping = THREE.NoToneMapping;
            renderer.setClearColor(0x000000, 1);

            const isWebGpu = renderer.coordinateSystem === THREE.WebGPUCoordinateSystem;
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, width / height, 0.01, 1000);

            splatRenderer = new GaussianSplatRenderer({ renderer });
            scene.add(splatRenderer);

            splats = new SplatMesh({
                fileBytes: new Uint8Array(sogBytes),
                fileType: SplatFileType.SOG,
                fileName: "scene.sog",
            });
            if (flipX) splats.rotation.x = Math.PI;
            scene.add(splats);
            await splats.initialized;

            const syncCamera = (cam) => {
                camera.fov = cam.fovDeg;
                camera.aspect = cam.aspect;
                camera.near = cam.near;
                camera.far = cam.far;
                camera.position.set(cam.eye[0], cam.eye[1], cam.eye[2]);
                camera.quaternion.set(cam.quat[0], cam.quat[1], cam.quat[2], cam.quat[3]);
                camera.updateMatrixWorld();
                camera.updateProjectionMatrix();
            };

            return {
                backend: isWebGpu ? "WebGPU" : "WebGL2",
                sortMode: splatRenderer.synchronousSort ? "GPU" : "CPU",
                splatCount: splats.numSplats || sogMeta.count,
                async waitReady(cam) {
                    syncCamera(cam);
                    await splatRenderer.update({ scene, camera });
                },
                render(cam) {
                    syncCamera(cam);
                    renderer.render(scene, camera);
                },
                async dispose() {
                    scene.remove(splats);
                    splats.dispose?.();
                    scene.remove(splatRenderer);
                    await splatRenderer.dispose?.();
                    renderer.dispose();
                    THREE.ColorManagement.workingColorSpace = prevWorkingColorSpace;
                },
            };
        } catch (err) {
            splats?.dispose?.();
            await splatRenderer?.dispose?.().catch(() => {});
            renderer?.dispose?.();
            THREE.ColorManagement.workingColorSpace = prevWorkingColorSpace;
            throw err;
        }
    },
};
