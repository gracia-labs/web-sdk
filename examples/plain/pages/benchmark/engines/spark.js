let depsPromise = null;
const load = () =>
    (depsPromise ??= Promise.all([import("three"), import("@sparkjsdev/spark")]).then(([THREE, spark]) => ({
        THREE,
        ...spark,
    })));

export const sparkEngine = {
    id: "spark",
    name: "SparkJS",
    preload: load,

    async create({ canvas, width, height, sogBytes, sogMeta, flipX, contextOpts }) {
        const { THREE, SparkRenderer, SplatMesh, SplatFileType } = await load();

        const renderer = new THREE.WebGLRenderer({ canvas, ...contextOpts });
        renderer.setPixelRatio(1);
        renderer.setSize(width, height, false);
        renderer.toneMapping = THREE.NoToneMapping;
        renderer.setClearColor(0x000000, 1);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, width / height, 0.01, 1000);
        const spark = new SparkRenderer({ renderer, enableLod: false });
        scene.add(spark);

        const splats = new SplatMesh({
            fileBytes: new Uint8Array(sogBytes),
            fileType: SplatFileType.PCSOGSZIP,
            fileName: "scene.sog",
            lod: false,
        });
        if (flipX) splats.rotation.x = Math.PI;
        scene.add(splats);
        await splats.initialized;

        return {
            backend: "WebGL2",
            sortMode: "CPU",
            splatCount: splats.numSplats ?? splats.packedSplats?.numSplats ?? sogMeta.count,
            render(cam) {
                camera.fov = cam.fovDeg;
                camera.aspect = cam.aspect;
                camera.near = cam.near;
                camera.far = cam.far;
                camera.position.set(cam.eye[0], cam.eye[1], cam.eye[2]);
                camera.quaternion.set(cam.quat[0], cam.quat[1], cam.quat[2], cam.quat[3]);
                camera.updateMatrixWorld();
                camera.updateProjectionMatrix();
                renderer.render(scene, camera);
            },
            dispose() {
                scene.remove(splats);
                splats.dispose?.();
                scene.remove(spark);
                spark.dispose?.();
                renderer.dispose();
            },
        };
    },
};
