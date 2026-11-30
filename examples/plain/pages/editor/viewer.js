import {
    FlyControls,
    isValidBounds,
    loadGraciaPlayer,
    OrbitControls,
    SplatsRendererW3,
    screenView,
    THREE,
    TrackballControls,
    TransformControls,
    WebGPURenderer,
} from "@gracia/web-sdk/aio";
import { BoundsObject } from "./bounds.js";
import { ShapeHandles } from "./handles.js";
import { defaultBounds, IDENTITY_TRS } from "./metadata.js";
import {
    createCenterMarker,
    createEyeMarker,
    createGrid,
    createHeadMarker,
    createHuman,
    createOriginMarker,
} from "./refs.js";

const DEFAULT_EYE = new THREE.Vector3(-2, 2.5, -4);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.4, 0);
const EYE_HEIGHT = 1.6;
const CENTER_AHEAD = 2;
const SCREEN_FOV = 60;
const SCREEN_COLOR = 0xffb020;
const EDITOR_FOV = 55;
const FRAME_MARGIN = 1.15;
const UNIT_BOX = new THREE.Box3(
    new THREE.Vector3(-0.5, -0.5, -0.5),
    new THREE.Vector3(0.5, 0.5, 0.5),
);
const FRAME_FROM = new THREE.Vector3(-2, 4.5, -4).normalize();

const bboxCenter = (bb, out) =>
    out.set(
        (bb.min[0] + bb.max[0]) / 2,
        (bb.min[1] + bb.max[1]) / 2,
        (bb.min[2] + bb.max[2]) / 2,
    );

const trsOf = (obj) => ({
    translation: { x: obj.position.x, y: obj.position.y, z: obj.position.z },
    rotation: { x: obj.quaternion.x, y: obj.quaternion.y, z: obj.quaternion.z, w: obj.quaternion.w },
    scale: { x: obj.scale.x, y: obj.scale.y, z: obj.scale.z },
});

function applyTrs(obj, trs) {
    if (!trs) return;
    obj.position.set(trs.translation.x, trs.translation.y, trs.translation.z);
    obj.quaternion.set(trs.rotation.x, trs.rotation.y, trs.rotation.z, trs.rotation.w);
    obj.scale.set(trs.scale.x, trs.scale.y, trs.scale.z);
    obj.updateMatrix();
}

const _local = new THREE.Matrix4();
const _point = new THREE.Vector3();
const _turn = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);

// A sector's radius is `min(scale.x, scale.z)`, and a sphere must stay round.
const LINKED_AXES = { sector: ["x", "z"], sphere: ["x", "y", "z"] };

/**
 * Everything three.js: renderer, splat roots, gizmo, boundary volume, render loop. The panels
 * drive it through these methods and never reach into the scene graph themselves.
 */
export class Viewer {
    #player;
    #splats;
    #videoObj = null;
    #staticObj = null;
    #videoSeq = 0;
    #staticPivot = new THREE.Object3D();
    #viewerRig = new THREE.Group();
    #overlay = new THREE.Scene();
    #gizmo;
    #handles;
    #part = new THREE.Object3D();
    #mode = "translate";
    #upright = false;
    #controls = null;
    #controlsType = "orbit";
    #refs;
    #onFloor = new THREE.Group();
    #origin = "floor";
    slowMo = false;
    #screenCamera = createEyeMarker(
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 0.5 },
        SCREEN_FOV,
        "2D camera",
        SCREEN_COLOR,
        { x: 0, y: 0.1, z: 0.35 },
    );
    #screenTarget = new THREE.Vector3();
    #sceneCenter = null;
    #centerMarker = createCenterMarker(SCREEN_COLOR);
    #throughEye = null;
    #bounds = null;
    #target = "video";
    #content = { video: null, environment: null };
    #listeners = new Map();
    #timer = new THREE.Timer();
    #envWorld = new THREE.Matrix4();
    #raf = 0;

    constructor(player, renderer) {
        this.#player = player;
        this.renderer = renderer;
        document.body.prepend(renderer.domElement);

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x2a2a32);
        this.camera = new THREE.PerspectiveCamera(
            EDITOR_FOV,
            innerWidth / innerHeight,
            0.05,
            10000,
        );

        this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const sun = new THREE.DirectionalLight(0xffffff, 1.5);
        sun.position.set(5, 10, 7);
        this.scene.add(sun);

        this.#refs = {
            grid: createGrid(),
            origin: createOriginMarker(),
            human: createHuman(),
            viewer: createHeadMarker({ x: 0, y: EYE_HEIGHT, z: 0 }, "VR viewer", 0x42c6f5),
            screen: new THREE.Group().add(this.#screenCamera),
        };
        const { origin, screen, ...onFloor } = this.#refs;
        this.#onFloor.add(...Object.values(onFloor));
        this.#viewerRig.add(this.#onFloor, screen);
        this.scene.add(this.#viewerRig);
        this.#centerMarker.visible = false;
        this.#overlay.add(origin, this.#centerMarker);

        this.#gizmo = new TransformControls(this.camera, renderer.domElement);
        this.#gizmo.setSize(0.75);
        this.#gizmo.addEventListener("dragging-changed", (e) => {
            if (this.#controls) this.#controls.enabled = !e.value;
            if (e.value) return;
            if (this.#gizmo.object === this.#part) {
                this.#handles.endTransform();
                this.#attachGizmo();
            } else if (this.#gizmo.object === this.#viewerRig) {
                this.#rebaseOnViewer();
            }
            this.emit("commit");
        });
        this.#gizmo.addEventListener("mouseDown", () => {
            if (this.#gizmo.object === this.#part) this.#handles.beginTransform();
            else if (this.#target === "video") this.#pin();
        });
        this.#gizmo.addEventListener("objectChange", () => {
            if (this.#gizmo.object === this.#part) {
                const part = this.#part;
                const bounds = this.#handles.transform(part.position, part.quaternion, part.scale);
                if (bounds && isValidBounds(bounds)) this.setBounds(bounds);
            } else if (this.#target === "video") {
                this.#unpin();
            } else if (this.#target === "bounds") {
                this.#linkScale();
                this.#syncHandles();
            } else if (this.#target === "center") {
                this.#centerFromMarker();
            }
            this.emit("transform");
        });

        const helper = this.#gizmo.getHelper();
        helper.traverse((child) => {
            if (!child.material) return;
            for (const m of [child.material].flat()) {
                m.depthTest = false;
                m.depthWrite = false;
            }
        });
        this.#overlay.add(helper);

        this.#handles = new ShapeHandles({
            camera: this.camera,
            dom: renderer.domElement,
            onChange: (bounds) => {
                if (!isValidBounds(bounds)) return;
                this.setBounds(bounds);
                this.emit("transform");
            },
            onCommit: () => this.emit("commit"),
            onSelect: () => {
                this.#attachGizmo();
                this.emit("transform");
            },
            gizmoActive: () => this.#gizmo.axis !== null || this.#gizmo.dragging,
            clearGizmoHover: () => {
                this.#gizmo.axis = null;
            },
        });
        this.#overlay.add(this.#handles.object, this.#part);

        this.#splats = new SplatsRendererW3(player, renderer);
        this.#splats.root.add(this.#staticPivot);
        this.scene.add(this.#splats.root);
        // Nothing is loaded yet, so there is nothing to transform.
        this.#gizmo.detach();

        this.resetCamera();
        addEventListener("resize", this.#onResize);
    }

    static async create() {
        if (!navigator.gpu) throw new Error("WebGPU is not available in this browser.");
        const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
        if (!adapter) throw new Error("WebGPU adapter is not available.");

        const Player = await loadGraciaPlayer();
        const renderer = new WebGPURenderer({
            requiredLimits: Player.requiredLimits(adapter),
            antialias: false,
        });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.setSize(innerWidth, innerHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.8;
        await renderer.init();

        const player = await Player.create({
            device: renderer.backend.device,
            format: navigator.gpu.getPreferredCanvasFormat(),
            maxSplatsCount: 8_000_000,
        });

        return new Viewer(player, renderer);
    }

    /* ── events ── */

    on(event, fn) {
        const set = this.#listeners.get(event) ?? new Set();
        set.add(fn);
        this.#listeners.set(event, set);
    }

    emit(event) {
        for (const fn of this.#listeners.get(event) ?? []) fn();
    }

    /* ── content ── */

    get content() {
        return this.#content;
    }

    openVideo(source) {
        const trs = trsOf(this.#splats.root);
        if (this.#videoObj) {
            this.#player.remove(this.#videoObj);
            this.#videoObj = null;
        }
        const seq = ++this.#videoSeq;
        const src = source.handle ? { localFile: source.handle } : { file: source.file };
        if (source.name?.toLowerCase().endsWith(".grv")) src.type = "grv";
        void this.#player.add(src).then((obj) => {
            if (seq !== this.#videoSeq) {
                this.#player.remove(obj);
                return;
            }
            this.#videoObj = obj;
            this.#player.play();
        });
        applyTrs(this.#splats.root, trs);
        this.#splats.root.updateMatrixWorld(true);
        this.#content = { ...this.#content, video: source.name };
        this.setGizmoTarget(this.#target);
        this.emit("content");
    }

    async openEnvironment(source) {
        const trs = trsOf(this.#staticPivot);
        const file = source.handle ? await source.handle.getFile() : source.file;
        if (this.#staticObj) {
            this.#player.remove(this.#staticObj);
            this.#staticObj = null;
        }
        this.#staticObj = await this.#player.add({ file, type: "static" });
        applyTrs(this.#staticPivot, trs);
        this.#staticObj.setTransform(this.#staticPivot.matrix.elements);
        this.#content = { ...this.#content, environment: source.name };
        this.setGizmoTarget(this.#target);
        this.emit("content");
    }

    clearVideo() {
        if (!this.#content.video) return;
        ++this.#videoSeq;
        if (this.#videoObj) {
            this.#player.remove(this.#videoObj);
            this.#videoObj = null;
        }
        this.#content = { ...this.#content, video: null };
        this.setGizmoTarget(this.#target);
        this.emit("content");
    }

    clearEnvironment() {
        if (!this.#content.environment) return;
        if (this.#staticObj) {
            this.#player.remove(this.#staticObj);
            this.#staticObj = null;
        }
        this.#content = { ...this.#content, environment: null };
        this.setGizmoTarget(this.#target);
        this.emit("content");
    }

    /* ── playback ── */

    get playback() {
        return {
            hasVideo: !!this.#content.video,
            isPlaying: this.#player.clock.playing,
            isBuffering: this.#player.isBuffering,
            currentTime: this.#player.clock.time,
            duration: this.#player.duration,
        };
    }

    togglePlay() {
        if (this.#player.clock.playing) this.#player.pause();
        else this.#player.play();
    }

    seek(seconds) {
        this.#player.seek(seconds);
    }

    /* ── transforms ── */

    #object(target) {
        if (target === "bounds") return this.#bounds;
        if (target === "viewer") return this.#viewerRig;
        if (target === "center") return this.#centerMarker;
        return target === "environment" ? this.#staticPivot : this.#splats.root;
    }

    getTrs(target = this.#target) {
        const obj = this.#object(target);
        return obj ? trsOf(obj) : IDENTITY_TRS;
    }

    /** One number standing in for the target's size, for the slider. */
    get overallScale() {
        const obj = this.#target === "viewer" ? this.#splats.root : this.#object(this.#target);
        if (!obj) return 1;
        return Math.cbrt(Math.abs(obj.scale.x * obj.scale.y * obj.scale.z));
    }

    /**
     * Scales proportionally rather than forcing a cube, so a boundary that arrived non-cubic
     * from pasted metadata keeps its shape when resized.
     */
    setOverallScale(value) {
        const obj = this.#object(this.#target);
        if (!obj) return;
        const current = this.overallScale;
        if (!(current > 0)) return;

        if (this.#target === "viewer") {
            this.#scaleAroundViewer(value / current);
        } else {
            if (this.#target === "video") this.#pin();
            obj.scale.multiplyScalar(value / current);
            obj.updateMatrix();
            if (this.#target === "video") this.#unpin();
        }
        this.#syncHandles();
        this.emit("transform");
    }

    /** The environment is a child of the video root, so aligning the video must not drag it along. */
    #pin() {
        this.#staticPivot.updateWorldMatrix(true, false);
        this.#envWorld.copy(this.#staticPivot.matrixWorld);
    }

    #unpin() {
        this.#splats.root.updateMatrixWorld(true);
        _local.copy(this.#splats.root.matrixWorld).invert().multiply(this.#envWorld);
        _local.decompose(
            this.#staticPivot.position,
            this.#staticPivot.quaternion,
            this.#staticPivot.scale,
        );
        this.#staticPivot.updateMatrix();
    }

    /**
     * Keeps the bounds' LINKED_AXES equal, so the editor never draws a volume the player will not
     * honour. The gizmo rebuilds every drag step from the scale at drag start, so the dragged
     * handle's axis wins; a value arriving from outside collapses to the smallest.
     */
    #linkScale() {
        const bounds = this.#bounds;
        const axes = bounds && LINKED_AXES[bounds.shapeType];
        if (!axes) return;
        const s = bounds.scale;
        const dragged = this.#gizmo.dragging ? this.#gizmo.axis?.[0].toLowerCase() : undefined;
        const size = axes.includes(dragged) ? s[dragged] : Math.min(...axes.map((a) => s[a]));
        for (const a of axes) s[a] = size;
        bounds.updateMatrix();
    }

    #rebaseOnViewer() {
        const rig = this.#viewerRig;
        rig.updateMatrix();
        _local.copy(rig.matrix).invert();
        _turn.copy(rig.quaternion).invert();
        for (const obj of [this.#splats.root, this.#bounds, this.camera]) {
            if (!obj) continue;
            obj.position.applyMatrix4(_local);
            obj.quaternion.premultiply(_turn);
            obj.updateMatrix();
        }
        this.#controls?.target?.applyMatrix4(_local);
        rig.position.set(0, 0, 0);
        rig.quaternion.identity();
        rig.updateMatrix();
    }

    #scaleAroundViewer(factor) {
        for (const obj of [this.#splats.root, this.#bounds]) {
            if (!obj) continue;
            obj.position.multiplyScalar(factor);
            obj.scale.multiplyScalar(factor);
            obj.updateMatrix();
        }
    }

    /* ── bounds ── */

    getBounds() {
        const b = this.#bounds;
        if (!b) return null;
        const trs = trsOf(b);
        return {
            ...b.shape,
            position: trs.translation,
            rotation: trs.rotation,
            scale: trs.scale,
        };
    }

    setBounds(bounds) {
        if (!bounds) {
            this.removeBounds();
            return;
        }
        if (!this.#bounds) {
            this.#bounds = new BoundsObject(bounds);
            this.scene.add(this.#bounds);
        } else {
            this.#bounds.setShape(bounds);
        }
        applyTrs(this.#bounds, {
            translation: bounds.position,
            rotation: bounds.rotation,
            scale: bounds.scale,
        });
        this.#linkScale();
        if (this.#target === "bounds") this.#syncHandles();
        else this.setGizmoTarget(this.#target);
        this.emit("bounds");
    }

    addBounds(type) {
        this.setBounds(defaultBounds(type, this.#onFloor.position.y));
        this.setGizmoTarget("bounds");
        this.#frameBounds();
        this.emit("commit");
    }

    setBoundsType(type) {
        if (type !== this.getBounds()?.type) this.addBounds(type);
    }

    /** Changes one shape field, e.g. a sector's `angleDeg` or `tiltDeg`, without a history step. */
    setShapeField(key, value) {
        const current = this.getBounds();
        if (!current) return;
        const next = { ...current, [key]: value };
        if (isValidBounds(next)) this.setBounds(next);
    }

    /** Turns the bounds around the vertical axis through their origin. */
    turnBounds(degrees) {
        if (!this.#bounds) return;
        _turn.setFromAxisAngle(UP, (degrees * Math.PI) / 180);
        this.#bounds.quaternion.premultiply(_turn);
        this.#bounds.updateMatrix();
        this.#syncHandles();
        this.emit("transform");
        this.emit("bounds");
    }

    removeBounds() {
        if (!this.#bounds) return;
        this.#bounds.removeFromParent();
        this.#bounds.dispose();
        this.#bounds = null;
        this.setGizmoTarget(this.#target);
        this.#syncHandles();
        this.emit("bounds");
    }

    /* ── gizmo ── */

    get gizmoTarget() {
        return this.#target;
    }

    get gizmoMode() {
        return this.#gizmo.mode;
    }

    /** Targets with something behind them right now; the rest are not offered. */
    get availableTargets() {
        const available = [];
        if (this.#content.video) available.push("video");
        if (this.#content.environment) available.push("environment");
        if (this.#bounds) available.push("bounds");
        if (this.#sceneCenter) available.push("center");
        if (available.length) available.push("viewer");
        return available;
    }

    setGizmoTarget(target) {
        const available = this.availableTargets;
        if (!available.includes(target)) target = available[0] ?? null;
        this.#target = target ?? "video";

        this.#syncHandles();
        this.emit("transform");
    }

    setGizmoMode(mode) {
        this.#mode = mode;
        this.#attachGizmo();
        this.emit("transform");
    }

    /** What the gizmo is on when part of the boundary is picked, else null. */
    get selection() {
        return this.#target === "bounds" ? this.#handles.selection : null;
    }

    get availableModes() {
        if (this.#target === "viewer") return ["translate", "rotate"];
        if (this.#target === "center") return ["translate"];
        return this.selection?.modes ?? ["translate", "rotate", "scale"];
    }

    clearSelection() {
        this.#handles.clearSelection();
    }

    get upright() {
        return this.#upright;
    }

    get canResize() {
        return this.#target !== "center";
    }

    get canKeepUpright() {
        return this.#target === "bounds" || this.#target === "viewer";
    }

    setUpright(on) {
        this.#upright = on;
        this.#attachGizmo();
        this.emit("transform");
    }

    #attachGizmo() {
        const selection = this.selection;
        const modes = this.availableModes;
        this.#gizmo.setMode(modes.includes(this.#mode) ? this.#mode : modes[0]);
        if (selection) {
            if (!this.#gizmo.dragging) {
                this.#part.position.copy(selection.position);
                this.#part.quaternion.copy(selection.quaternion);
                this.#part.scale.setScalar(1);
                this.#part.updateMatrixWorld();
            }
            this.#gizmo.setSpace("local");
            if (this.#gizmo.object !== this.#part) this.#gizmo.attach(this.#part);
        } else {
            const obj = this.#object(this.#target);
            this.#gizmo.setSpace("world");
            if (obj) this.#gizmo.attach(obj);
            else this.#gizmo.detach();
        }
        const upright =
            !selection && this.#upright && this.canKeepUpright && this.#gizmo.mode === "rotate";
        const axes = upright ? ["Y"] : (selection?.axes ?? ["X", "Y", "Z"]);
        this.#gizmo.showX = axes.includes("X");
        this.#gizmo.showY = axes.includes("Y");
        this.#gizmo.showZ = axes.includes("Z");
    }

    #syncHandles() {
        this.#handles.set(this.#target === "bounds" ? this.getBounds() : null);
        this.#attachGizmo();
    }

    /* ── camera & view ── */

    get controlsType() {
        return this.#controlsType;
    }

    setControls(type) {
        if (type === this.#controlsType && this.#controls) return;
        this.#controlsType = type;
        this.resetCamera();
        this.emit("transform");
    }

    resetCamera() {
        this.#controls?.dispose();
        this.#setFov(EDITOR_FOV);
        this.camera.position.copy(DEFAULT_EYE);
        this.camera.up.set(0, 1, 0);
        this.camera.lookAt(DEFAULT_TARGET);
        this.camera.updateMatrix();

        if (this.#controlsType === "fly") {
            const fly = new FlyControls(this.camera, this.renderer.domElement);
            fly.movementSpeed = 2;
            fly.rollSpeed = 0.5;
            fly.dragToLook = true;
            this.#controls = fly;
        } else if (this.#controlsType === "trackball") {
            const tb = new TrackballControls(this.camera, this.renderer.domElement);
            tb.rotateSpeed = 4;
            tb.zoomSpeed = 4;
            tb.panSpeed = 1.2;
            tb.dynamicDampingFactor = 0.2;
            tb.target.copy(DEFAULT_TARGET);
            tb.update();
            this.#controls = tb;
        } else {
            const orbit = new OrbitControls(this.camera, this.renderer.domElement);
            orbit.enableDamping = true;
            orbit.dampingFactor = 0.08;
            orbit.target.copy(DEFAULT_TARGET);
            orbit.update();
            this.#controls = orbit;
        }
        this.#frameBounds();
    }

    /** Looks down on the whole boundary, steeply enough that its floor and top are easy to drag on. */
    #frameBounds() {
        const target = this.#controls?.target;
        if (!this.#bounds || !target) return;
        this.#bounds.updateMatrixWorld();
        const sphere = UNIT_BOX.clone()
            .applyMatrix4(this.#bounds.matrixWorld)
            .getBoundingSphere(new THREE.Sphere());
        const halfFov = (this.camera.fov * Math.PI) / 360;
        const distance = (sphere.radius * FRAME_MARGIN) / Math.sin(halfFov);
        target.copy(sphere.center);
        this.camera.position.copy(sphere.center).addScaledVector(FRAME_FROM, distance);
        this.#controls.update();
    }

    lookFromScreenCamera() {
        if (!this.#screenCamera.visible) return;
        this.#setFov(SCREEN_FOV);
        this.#screenCamera.getWorldPosition(this.camera.position);
        this.camera.up.set(0, 1, 0);
        this.camera.lookAt(this.#screenTarget);
        if (this.#controls?.target) {
            this.#controls.target.copy(this.#screenTarget);
            this.#controls.update();
        }
        this.#throughEye = this.camera.position.clone();
    }

    #syncLookThrough() {
        if (this.#throughEye && this.camera.position.distanceToSquared(this.#throughEye) > 1e-6) {
            this.#throughEye = null;
        }
        this.#viewerRig.visible = !this.#throughEye;
    }

    #setFov(fov) {
        this.camera.fov = fov;
        this.camera.updateProjectionMatrix();
    }

    get background() {
        return `#${this.scene.background.getHexString()}`;
    }

    setBackground(hex) {
        this.scene.background.setStyle(hex);
    }

    setRefVisible(key, visible) {
        if (this.#refs[key]) this.#refs[key].visible = visible;
    }

    get origin() {
        return this.#origin;
    }

    /** With "eyes", the VR viewer's eyes sit at the origin and the floor drops below them. */
    setOrigin(origin) {
        if (origin === this.#origin) return;
        this.#origin = origin;
        this.#onFloor.position.y = origin === "eyes" ? -EYE_HEIGHT : 0;
        this.emit("transform");
    }

    #syncScreenCamera() {
        const bb = this.#videoObj ? this.#videoObj.box() : null;
        this.#screenCamera.visible = !!bb;
        if (!bb) return;
        this.#splats.root.updateMatrixWorld();
        this.#viewerRig.updateMatrixWorld();
        if (this.#sceneCenter) _point.copy(this.#sceneCenter);
        else bboxCenter(bb, _point);
        _point.applyMatrix4(this.#splats.root.matrixWorld);
        const { eye, target } = screenView(
            this.#viewerRig.worldToLocal(_point).toArray(),
            this.#origin,
        );
        this.#screenCamera.position.fromArray(eye);
        this.#viewerRig.localToWorld(this.#screenTarget.fromArray(target));
        this.#screenCamera.lookAt(this.#screenTarget);
    }

    /* ── scene center ── */

    get sceneCenter() {
        const c = this.#sceneCenter;
        return c ? { x: c.x, y: c.y, z: c.z } : null;
    }

    /** @param {{ x: number, y: number, z: number } | null} point in the video's own space; null looks at its bounding-box center */
    setSceneCenter(point) {
        this.#sceneCenter = point ? new THREE.Vector3(point.x, point.y, point.z) : null;
        this.#centerMarker.visible = !!point;
        this.#syncCenterMarker();
        this.setGizmoTarget(this.#target);
    }

    addSceneCenter() {
        this.#viewerRig.updateMatrixWorld();
        this.#splats.root.updateMatrixWorld();
        const ahead = new THREE.Vector3(0, EYE_HEIGHT, -CENTER_AHEAD);
        this.setSceneCenter(this.#splats.root.worldToLocal(this.#onFloor.localToWorld(ahead)));
        this.setGizmoTarget("center");
    }

    #centerFromMarker() {
        this.#splats.root.updateMatrixWorld();
        this.#splats.root.worldToLocal(this.#sceneCenter.copy(this.#centerMarker.position));
    }

    #syncCenterMarker() {
        if (!this.#sceneCenter) return;
        this.#splats.root.updateMatrixWorld();
        this.#splats.root.localToWorld(this.#centerMarker.position.copy(this.#sceneCenter));
    }

    #syncOriginMarker() {
        this.#refs.origin.position.copy(this.#viewerRig.position);
        this.#refs.origin.quaternion.copy(this.#viewerRig.quaternion);
    }

    /* ── document ── */

    toDoc() {
        return {
            background: this.background,
            controls: this.#controlsType,
            origin: this.#origin,
            slowMo: this.slowMo,
            initialTransform: this.getTrs("video"),
            staticTransform: this.getTrs("environment"),
            bounds: this.getBounds(),
            sceneCenter: this.sceneCenter,
        };
    }

    /** Applies whatever parts a document carries, leaving the rest untouched. */
    applyDoc(doc) {
        if (doc.background) this.setBackground(doc.background);
        if (doc.controls) this.setControls(doc.controls);
        if (doc.origin) this.setOrigin(doc.origin);
        if ("slowMo" in doc) this.slowMo = doc.slowMo;
        if (doc.initialTransform) {
            // A spawn pasted on its own re-aligns the video only; whatever the document also
            // carries is applied afterwards and wins.
            this.#pin();
            applyTrs(this.#splats.root, doc.initialTransform);
            this.#splats.root.updateMatrixWorld(true);
            this.#unpin();
        }
        if (doc.staticTransform) applyTrs(this.#staticPivot, doc.staticTransform);
        if ("bounds" in doc) this.setBounds(doc.bounds);
        if ("sceneCenter" in doc) this.setSceneCenter(doc.sceneCenter);
        this.#syncHandles();
        this.emit("transform");
        this.emit("bounds");
    }

    /* ── loop ── */

    /** @param {(deltaMs: number) => void} [onFrame] called with how long each frame took */
    start(onFrame) {
        let last = performance.now();
        const frame = () => {
            this.#raf = requestAnimationFrame(frame);
            this.#timer.update();

            if (this.#controlsType === "fly") this.#controls.update(this.#timer.getDelta());
            else this.#controls?.update();

            this.#staticPivot.updateMatrix();
            this.#staticObj?.setTransform(this.#staticPivot.matrix.elements);
            this.#bounds?.refresh();
            this.#bounds?.faceCamera(this.camera);
            this.#handles.update();
            this.#syncScreenCamera();
            this.#syncCenterMarker();
            this.#syncOriginMarker();
            this.#syncLookThrough();
            this.#splats.render(this.renderer, this.scene, this.camera, this.#overlay);

            const now = performance.now();
            onFrame?.(now - last);
            last = now;
        };
        frame();
    }

    #onResize = () => {
        this.camera.aspect = innerWidth / innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(innerWidth, innerHeight);
    };
}
