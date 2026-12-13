import { GraciaWebPlayer } from "@gracia/web-sdk/wasm";

const IDENTITY = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
const FLIP_X = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1]);
const MAX_SPLATS = 10_000_000;

function maxSplatsFor(device, sceneCount) {
    const cap = Math.max(1, Math.floor(Math.min(device.limits.maxBufferSize, device.limits.maxStorageBufferBindingSize) / 32));
    return Math.min(sceneCount > 0 ? Math.min(sceneCount, MAX_SPLATS) : MAX_SPLATS, cap);
}

export const graciaEngine = {
    id: "gracia",
    name: "Gracia Web SDK",

    async create({ canvas, width, height, sogBytes, sogMeta, flipX }) {
        if (!navigator.gpu) throw new Error("WebGPU is required for Gracia Web SDK");

        const device = await GraciaWebPlayer.requestDevice();
        const format = navigator.gpu.getPreferredCanvasFormat();
        const ctx = canvas.getContext("webgpu");
        if (!ctx) throw new Error("Could not create WebGPU canvas context");
        ctx.configure({ device, format, alphaMode: "opaque" });

        const player = await GraciaWebPlayer.create({
            device,
            format,
            maxSplatsCount: maxSplatsFor(device, sogMeta.count),
        });
        const obj = await player.add({ type: "static", file: new File([sogBytes], "scene.sog") });
        if (obj.error) {
            player.dispose();
            throw new Error(`Gracia failed to load SOG (${obj.error.code ?? obj.error})`);
        }

        const model = flipX ? FLIP_X : IDENTITY;
        return {
            backend: "WebGPU",
            splatCount: sogMeta.count,
            get cutSplats() {
                return player.cutSplats ?? 0;
            },
            render(cam, _dt, now) {
                player.frame({
                    now,
                    width,
                    height,
                    color: ctx.getCurrentTexture(),
                    model,
                    camera: { pose: cam.pose, projection: cam.projZO },
                });
            },
            dispose() {
                player.dispose();
                try { ctx.unconfigure(); } catch {}
            },
        };
    },
};
