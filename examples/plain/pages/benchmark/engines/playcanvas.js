let modPromise = null;
const load = () => (modPromise ??= import("playcanvas"));

function loadSog(pc, app, sogBytes) {
    const asset = new pc.Asset("scene", "gsplat", { url: "scene.sog", filename: "scene.sog", contents: sogBytes });
    app.assets.add(asset);
    return new Promise((resolve, reject) => {
        asset.once("load", () => resolve(asset));
        asset.once("error", (err) => reject(new Error(typeof err === "string" ? err : err?.message || "PlayCanvas SOG load failed")));
        app.assets.load(asset);
    });
}

export const playCanvasEngine = {
    id: "playcanvas",
    name: "PlayCanvas",
    preload: load,

    async create({ canvas, width, height, sogBytes, sogMeta, flipX, contextOpts }) {
        const pc = await load();
        const deviceTypes = navigator.gpu ? [pc.DEVICETYPE_WEBGPU, pc.DEVICETYPE_WEBGL2] : [pc.DEVICETYPE_WEBGL2];
        const graphicsDevice = await pc.createGraphicsDevice(canvas, { deviceTypes, ...contextOpts });

        const opts = new pc.AppOptions();
        opts.graphicsDevice = graphicsDevice;
        opts.componentSystems = [pc.CameraComponentSystem, pc.GSplatComponentSystem];
        opts.resourceHandlers = [pc.TextureHandler, pc.GSplatHandler];

        const app = new pc.AppBase(canvas);
        app.init(opts);
        app.autoRender = false;
        app.graphicsDevice.maxPixelRatio = 1;
        app.graphicsDevice.setResolution(width, height);
        app.scene.clusteredLightingEnabled = false;

        const camEntity = new pc.Entity("camera");
        camEntity.addComponent("camera", {
            clearColor: new pc.Color(0, 0, 0, 1),
            fov: 60,
            horizontalFov: false,
            nearClip: 0.01,
            farClip: 1000,
            toneMapping: pc.TONEMAP_NONE,
        });
        app.root.addChild(camEntity);

        const asset = await loadSog(pc, app, sogBytes);
        const splatEntity = new pc.Entity("splats");
        splatEntity.addComponent("gsplat", { asset });
        if (flipX) splatEntity.setLocalEulerAngles(180, 0, 0);
        app.root.addChild(splatEntity);

        return {
            backend: graphicsDevice.isWebGPU ? "WebGPU" : "WebGL2",
            get sortMode() {
                return app.scene.gsplat?.currentRenderer === pc.GSPLAT_RENDERER_RASTER_GPU_SORT ? "GPU" : "CPU";
            },
            splatCount: asset.resource?.splatData?.numSplats ?? sogMeta.count,
            render(cam, dt) {
                camEntity.camera.fov = cam.fovDeg;
                camEntity.camera.nearClip = cam.near;
                camEntity.camera.farClip = cam.far;
                camEntity.setPosition(cam.eye[0], cam.eye[1], cam.eye[2]);
                camEntity.setRotation(cam.quat[0], cam.quat[1], cam.quat[2], cam.quat[3]);
                app.update(dt);
                app.render();
            },
            dispose() {
                splatEntity.destroy();
                asset.unload();
                app.destroy();
            },
        };
    },
};
