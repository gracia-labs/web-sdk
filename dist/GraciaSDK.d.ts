import * as react from 'react';
import { RefObject, CSSProperties, ReactNode } from 'react';
import * as three from 'three';
import { Mesh, BufferGeometry, Vector3, Quaternion } from 'three';
import * as _preact_signals_core from '@preact/signals-core';

declare class GraciaSplats {
    constructor(player: any, app: any, camera: any);
    enableMesh: boolean;
    get player(): any;
    set entity(e: any);
    get entity(): any;
    dispose(): void;
    renderFrame(): void;
    #private;
}

type GraciaMode$1 = "pw" | "hw" | "vr" | "ar";
type XRBackend$1 = "auto" | "webgl" | "webgpu";
type CameraControlsType$1 = "orbit" | "look";
interface SceneTransform$1 {
    rotation?: {
        x: number;
        y: number;
        z: number;
        w: number;
    };
    translation?: {
        x: number;
        y: number;
        z: number;
    };
    scale?: {
        x: number;
        y: number;
        z: number;
    };
}
interface SceneBounds$1 {
    type: "box" | "sphere" | "sector" | "polygon";
    position: {
        x: number;
        y: number;
        z: number;
    };
    rotation: {
        x: number;
        y: number;
        z: number;
        w: number;
    };
    scale: {
        x: number;
        y: number;
        z: number;
    };
    angleDeg?: number;
    tiltDeg?: number;
    layers?: {
        x: number;
        y: number;
        z: number;
    }[][];
}
interface GraciaSource$1 {
    url: string;
    id?: string;
    label?: string;
    displayName?: string;
    audio?: string;
    type?: "static" | "grv";
    head?: ArrayBuffer | Uint8Array;
    initialTransform?: SceneTransform$1 | null;
    staticTransform?: SceneTransform$1 | null;
    bounds?: SceneBounds$1 | null;
    origin?: "floor" | "eyes";
    sceneCenter?: {
        x: number;
        y: number;
        z: number;
    } | null;
    slowMo?: boolean;
    staticUrl?: string;
    background?: string;
    controls?: CameraControlsType$1;
    locked?: boolean;
    scaleLocked?: boolean;
    autoSwitchToNext?: boolean;
    resetPositionOnStart?: boolean;
    [key: string]: unknown;
}
interface GraciaPlugin$1 {
    readonly xrFeatures?: readonly string[];
    readonly uiActive?: boolean;
    readonly uiDragging?: boolean;
    onSource?(source: GraciaSource$1 | null, ctx: any): void;
    onReady?(ctx: any): void;
    onScreenFrame?(ctx: any): void;
    onXRStart?(ctx: any): void | Promise<void>;
    onXRInput?(ctx: any): void;
    onXRFrame?(ctx: any): void;
    onXRDraw?(target: any): void;
    onXRReset?(): void;
    onXREnd?(): void;
    dispose?(): void;
}

interface StreamingItemSettings$1 {
    resetPositionOnStart?: boolean;
}
interface StreamingItem$1 {
    streamingId: string;
    token: string;
    label?: string;
    settings?: StreamingItemSettings$1;
    rawMetadata?: Partial<GraciaSource$1>;
}
interface Vec3 {
    x: number;
    y: number;
    z: number;
}
interface Vec4 {
    x: number;
    y: number;
    z: number;
    w: number;
}
interface StreamingMetadata {
    name: string;
    fileType: {
        type: string;
        version: number;
    };
    renderer: {
        type: string;
        version: number;
    };
    initialSpawn: {
        translation: Vec3;
        rotation: Vec4;
        scale: Vec3;
    };
    videoDuration: number;
    withAudio: boolean;
    slowMoAllowed: boolean;
    isPOV: boolean;
    audioSync: boolean;
    shouldTransitionToNextScene: boolean;
    resetPositionOnStart?: boolean | null;
    rewindable: boolean;
    hasBestView: boolean;
    bounds?: SceneBounds$1 | null;
    sceneCenter?: Vec3 | null;
}
interface StreamingContentResponse {
    streamingId: string;
    metadata: StreamingMetadata | null;
    audioFileLink: string | null;
    grvUrl: string | null;
    hasHeader: boolean;
}
declare function fetchStreamingMetadata(baseUrl: string, streamingId: string, token: string, signal?: AbortSignal): Promise<StreamingContentResponse>;
declare function fetchStreamingHeader(baseUrl: string, streamingId: string, token: string, signal?: AbortSignal): Promise<Uint8Array>;
declare function buildApiSources(items: StreamingItem$1[], baseUrl: string, signal?: AbortSignal): Promise<GraciaSource$1[]>;

declare function envCoefsFromPreset(p: any): Float32Array<ArrayBuffer>;
declare const ENV_PRESETS: Record<EnvPresetName$1, EnvPreset | null>;
type EnvPreset = {
    ambient: number[];
    topDown: number[];
    frontBack?: number[] | undefined;
    leftRight?: number[] | undefined;
};
type EnvPresetName$1 = "daylight" | "cloudy" | "sunset" | "indoor" | "shade" | "night" | "off";

declare class ExternalAudio {
    constructor({ context, destination, panner }?: {
        context?: AudioContext | null;
        destination?: AudioNode | null;
        panner?: Partial<PannerNode> | null;
    });
    get context(): AudioContext | null;
    get destination(): AudioNode | null;
    get enabled(): boolean;
    get isLoaded(): boolean;
    get isBuffering(): any;
    get clockRate(): number;
    attach(player: any): this;
    enable(): void;
    disable(): void;
    setVolume(v: any): void;
    setRate(r: any): void;
    setPanner(attr: any): void;
    seek(t: any): void;
    load(url: any): Promise<void>;
    unload(): void;
    setSourcePose(modelMatrix: any, localPosition?: null, positionScale?: number): void;
    setListenerPose(m: any): void;
    dispose(): void;
    #private;
}

declare class GraciaApp {
    static reportWatchTime: boolean;
    static create(Player: any, { container, device, audio, backend, xrBackend, xrScale, plugins, maxSplatsCount, }?: {
        container: HTMLElement;
        device?: GPUDevice | null;
        audio?: {
            context: AudioContext;
            destination?: AudioNode;
        } | null;
        backend?: "pure" | "hybrid";
        xrBackend?: "auto" | "webgl" | "webgpu";
        xrScale?: number;
        plugins?: GraciaPlugin$1[];
        maxSplatsCount?: number;
    }): Promise<GraciaApp>;
    static #acquireDevice(Player: any, xrCompatible: any): any;
    constructor(init: any);
    xrScale: any;
    onProgress: ((percent: number) => void) | null;
    onReady: (() => void) | null;
    onError: ((error: Error, phase?: string) => void) | null;
    onFrame: (() => void) | null;
    onEnded: ((source: GraciaSource$1 | null) => void) | null;
    onModeChange: ((mode: GraciaMode$1, prevMode: GraciaMode$1) => void) | null;
    get player(): any;
    get device(): any;
    get canvas(): any;
    get audio(): any;
    get camera(): any;
    get xr(): any;
    get source(): GraciaSource$1 | null;
    get objects(): any;
    get backend(): any;
    get mode(): any;
    get xrBackend(): any;
    get audioEnabled(): any;
    enableAudio(): void;
    disableAudio(): void;
    setVolume(v: any): void;
    checkXR(): Promise<void>;
    supports(mode: any): any;
    start(): void;
    stop(): void;
    setBackground(color: any): void;
    setBackend(next: "pure" | "hybrid"): void;
    setInitialTransform(tf: any): void;
    open(source: any): Promise<void>;
    add(src: any, { transform, visibility, play }?: {
        transform?: null | undefined;
        visibility?: number | undefined;
        play?: boolean | undefined;
    }): Promise<any>;
    remove(obj: any): void;
    close(): void;
    enterXR(mode?: string, { scale }?: {
        scale?: any;
    }): Promise<any>;
    exitXR(): Promise<void>;
    dispose(): void;
    [Symbol.dispose](): void;
    #private;
}

declare const PLAYBACK_SPEEDS: readonly number[];

declare function screenView(center: ArrayLike<number>, origin?: "floor" | "eyes"): {
    eye: number[];
    target: number[];
};

declare function loadGraciaPlayer(wasmSpecifier?: string): Promise<any>;

declare class WatchTime {
    dispose(): void;
    track(src: {
        url?: string;
        token?: string;
        type?: string;
    }): ((seconds: number, position: number) => void) | null;
    [Symbol.dispose](): void;
    #private;
}
declare const watchTime: WatchTime;

type EnvPresetName = EnvPresetName$1;
type CameraControlsType = CameraControlsType$1;
type GraciaMode = GraciaMode$1;
type GraciaPlugin = GraciaPlugin$1;
type GraciaSource = GraciaSource$1;
type SceneBounds = SceneBounds$1;
type SceneTransform = SceneTransform$1;
type XRBackend = XRBackend$1;
type StreamingItem = StreamingItem$1;
type StreamingItemSettings = StreamingItemSettings$1;

interface GraciaEventLogger {
    event?(name: string, data?: Record<string, unknown>): void;
    error?(error: Error, data?: Record<string, unknown>): void;
}
interface UseGraciaPlayerOptions {
    containerRef: RefObject<HTMLElement>;
    device?: GPUDevice | null;
    mode?: GraciaMode;
    xrBackend?: XRBackend;
    xrScale?: number;
    manipulator?: any | false;
    overlay?: any;
    boundaryRenderer?: any;
    plugins?: GraciaPlugin[];
    moduleUrl?: string;
    moduleFactory?: () => Promise<any>;
    onReady?: () => void;
    onProgress?: (percent: number) => void;
    onModeChange?: (mode: GraciaMode, prevMode: GraciaMode) => void;
    onXRStart?: () => void;
    onXREnd?: () => void;
    eventLogger?: GraciaEventLogger;
}
interface GraciaPlayback {
    isPlaying: boolean;
    isBuffering: boolean;
    currentTime: number;
    duration: number;
    isMuted: boolean;
    hasSounds: boolean;
    volume: number;
    speed: number;
    play(): void;
    pause(): void;
    togglePlay(): void;
    seek(time: number): void;
    setSpeed(speed: number): void;
    setVolume(volume: number): void;
    toggleMute(): void;
    setAudio(url: string): void;
}
interface GraciaCamera {
    controlsType: CameraControlsType;
    zoom(factor: number): void;
    reset(): void;
    setControls(type: CameraControlsType): void;
}
interface GraciaXR {
    vrSupported: boolean;
    arSupported: boolean;
    isActive: boolean;
    backend: "webgl" | "webgpu";
    enter(mode?: "vr" | "ar"): Promise<void>;
    exit(): Promise<void>;
    setMode(mode: GraciaMode): Promise<void>;
}
interface GraciaPlayerState {
    app: GraciaApp | null;
    player: any | null;
    device: GPUDevice | null;
    overlay: any | null;
    isInitialized: boolean;
    isLoading: boolean;
    isContentReady: boolean;
    progress: number;
    mode: GraciaMode;
    error: Error | null;
    isRebuffering: boolean;
    open(source: GraciaSource): void;
    close(): void;
    dispose(): void;
    playback: GraciaPlayback;
    camera: GraciaCamera;
    xr: GraciaXR;
}

declare function useGraciaPlayer(options: UseGraciaPlayerOptions): GraciaPlayerState;

interface GraciaPlaylist {
    sources: GraciaSource[];
    index: number;
    total: number;
    currentSource: GraciaSource | null;
    hasNext: boolean;
    hasPrev: boolean;
    hasAudio: boolean;
    setSources(sources: GraciaSource[]): void;
    loadFromApi(items: StreamingItem[], baseUrl: string): Promise<void>;
    next(): void;
    prev(): void;
    goTo(index: number): void;
}
interface GraciaPlaylistOptions {
    onSceneEnd?(source: GraciaSource, index: number): void;
}
declare function useGraciaPlaylist(gracia: GraciaPlayerState, options?: GraciaPlaylistOptions): GraciaPlaylist;

type SceneScenarioMetadata = {
    sceneOrder?: number;
    scenarioName?: string;
    nextSceneOrders?: number[];
    modalTitle?: string;
};
type ScenarioPack = {
    roots?: number[];
    defaultRoot?: number;
    modalTitle?: string;
};

declare const GRACIA_PLAYER_DEFAULT_CSS: string;
declare function installGraciaPlayerStyles(root?: Document | ShadowRoot): void;

type ScenarioStreamingItem = StreamingItem & SceneScenarioMetadata;
type SceneSelectorMode = "menu" | "stepper" | "tabs";
type XROverlayConfig = {
    uiStyle?: "modern" | "classic";
    bannerText?: string;
};
type XROverlayProp = false | XROverlayConfig | undefined;
interface CommonProps {
    muted?: boolean;
    controls?: boolean;
    cameraControls?: boolean;
    sceneSelector?: SceneSelectorMode;
    localFiles?: boolean;
    xrOverlay?: XROverlayProp;
    xrBackend?: XRBackend;
    xrScale?: number;
    className?: string;
    style?: CSSProperties;
    children?: ReactNode | ((api: GraciaPlayerRenderProps) => ReactNode);
    moduleFactory?: () => Promise<unknown>;
    onReady?: () => void;
    onProgress?: (percent: number) => void;
    onModeChange?: (mode: GraciaMode, prevMode: GraciaMode) => void;
    onXRStart?: () => void;
    onXREnd?: () => void;
    onSceneChange?: (source: GraciaSource, index: number) => void;
    onError?: (error: Error, data?: Record<string, unknown>) => void;
    eventLogger?: GraciaEventLogger;
}
interface GraciaPlayerRenderProps {
    gracia: GraciaPlayerState;
    playlist: GraciaPlaylist;
}
type GraciaPlayerProps = CommonProps & {
    sources?: (GraciaSource & SceneScenarioMetadata)[];
    streaming?: ScenarioStreamingItem[];
    scenario?: ScenarioPack;
};
interface GraciaPlayerHandle {
    readonly gracia: GraciaPlayerState;
    readonly playlist: GraciaPlaylist;
    readonly cameraControlsType: CameraControlsType;
    play(): void;
    pause(): void;
    seek(time: number): void;
    open(source: string | GraciaSource): void;
    close(): void;
    next(): void;
    prev(): void;
    goTo(index: number): void;
    resetCamera(): void;
    setCameraControls(type: CameraControlsType): void;
    setMode(mode: GraciaMode): Promise<void>;
    toggleFullscreen(): Promise<void>;
    openLocalFile(): Promise<void>;
}
interface MountedGraciaPlayer {
    readonly player: GraciaPlayerHandle | null;
    update(nextProps: GraciaPlayerProps): void;
    unmount(): void;
    openLocalFile(): Promise<void>;
}

declare const GraciaPlayer: react.ForwardRefExoticComponent<CommonProps & {
    sources?: (GraciaSource & SceneScenarioMetadata)[];
    streaming?: ScenarioStreamingItem[];
    scenario?: ScenarioPack;
} & react.RefAttributes<GraciaPlayerHandle>>;

declare function mountGraciaPlayer(container: Element | DocumentFragment, props: GraciaPlayerProps): MountedGraciaPlayer;

declare class SplatsObject extends Mesh<BufferGeometry<three.NormalBufferAttributes, three.BufferGeometryEventMap>, three.Material<three.MaterialEventMap> | three.Material<three.MaterialEventMap>[], three.Object3DEventMap> {
    constructor(player: any, { source, audioListener, autoAudio, enableMesh, visibility, autoPlay, }?: {
        source?: null | undefined;
        audioListener?: null | undefined;
        autoAudio?: boolean | undefined;
        enableMesh?: boolean | undefined;
        visibility?: number | undefined;
        autoPlay?: boolean | undefined;
    });
    isSplatsObject: boolean;
    set visibility(value: number);
    get visibility(): number;
    set enableMesh(value: boolean);
    get enableMesh(): boolean;
    onBeforeRender: (renderer: any, scene: any, camera: any) => void;
    onBeforeShadow: (renderer: any, _object: any, _camera: any, shadowCamera: any) => void;
    get player(): any;
    get object(): null;
    get ready(): Promise<null>;
    get audioListener(): any;
    get isVideo(): any;
    get isReady(): any;
    get isBuffering(): any;
    get duration(): any;
    get progress(): any;
    get error(): any;
    get playing(): any;
    get currentTime(): any;
    get speed(): any;
    load(source: any, { play }?: {
        play?: boolean | undefined;
    }): Promise<any>;
    unload(): void;
    play(): void;
    pause(): void;
    seek(time: any): void;
    setSpeed(speed: any): void;
    loop(start: any, end: any): void;
    unloop(): void;
    setEnvLighting(coefs: any, scale?: number): void;
    clearEnvLighting(): void;
    getViewpoint(kind?: string): {
        position: Vector3;
        quaternion: Quaternion;
    } | null;
    getPivot(): Vector3 | null;
    setAudioListener(listener: any): void;
    unlockAudio(): void;
    syncAudio(renderer: any, scene: any, camera: any, xrCam?: null): any;
    syncObject(effectivelyVisible: any): void;
    updateBounds(): void;
    [Symbol.dispose](): void;
    #private;
}

declare class SceneManipulator {
    constructor(player?: null, { directGrab, spawnOf, locked, scaleLocked }?: {
        directGrab?: boolean | undefined;
        spawnOf?: null | undefined;
        locked?: boolean | undefined;
        scaleLocked?: boolean | undefined;
    });
    xrFeatures: string[];
    onSource(source: any, { viewpoint, initialTransform }?: {
        viewpoint?: null | undefined;
    }): void;
    onReady({ source, viewpoint }: {
        source: any;
        viewpoint: any;
    }): void;
    onXRStart(ctx: any): void;
    onXRInput(ctx: any): void;
    onXRReset(): void;
    onXREnd(): void;
    dispose(): void;
    setOverlay(overlay: any): void;
    reset(): void;
    invalidateBBox(): void;
    setInitialTransform(t: any, originOrViewpoint?: null, origin?: null): void;
    reanchor(): void;
    get scene(): any;
    get scale(): any;
    get modelMatrix(): Float32Array | null;
    get roomMatrix(): Float32Array | null;
    get leftHand(): any;
    get rightHand(): any;
    set locked(v: boolean);
    get locked(): boolean;
    set scaleLocked(v: any);
    get scaleLocked(): any;
    resetToInitial(): void;
    update(dt: any, frame: any, ref: any, sources: any, uiActive: any, uiDragging?: boolean): Float32Array;
    #private;
}

declare class XRControls {
    constructor(spawnOf?: null);
    get position(): Float32Array;
    get scale(): number;
    get sceneTransform(): Float32Array;
    set scaleLocked(v: boolean);
    get scaleLocked(): boolean;
    setCenter(cx: any, cy: any, cz: any): void;
    setSceneTransform(t: any, originOrViewpoint?: null, originArg?: null): void;
    spawn(viewer: any): boolean;
    resetToInitial(): void;
    reanchor(): void;
    anchor(viewer: any): boolean;
    reset(): void;
    isHeld(side: any): boolean;
    update(left: any, right: any, stickSrcs: any, dt: any, canGrip?: boolean, viewer?: null): void;
    buildModelMatrix(): Float32Array;
    buildRoomMatrix(): Float32Array;
    #private;
}

declare class XRInputReader {
    constructor({ directGrab }?: {
        directGrab?: boolean | undefined;
    });
    left: {
        active: boolean;
        gripping: boolean;
        grabRestart: boolean;
        triggerPressed: boolean;
        menuPressed: boolean;
        microSwipe: number;
        isTransientPointer: boolean;
        rayTransform: null;
        gripTransform: null;
        indexTip: null;
        thumbTip: null;
        isHandProfile: boolean;
    };
    right: {
        active: boolean;
        gripping: boolean;
        grabRestart: boolean;
        triggerPressed: boolean;
        menuPressed: boolean;
        microSwipe: number;
        isTransientPointer: boolean;
        rayTransform: null;
        gripTransform: null;
        indexTip: null;
        thumbTip: null;
        isHandProfile: boolean;
    };
    stickSrcs: any[];
    read(frame: any, ref: any, sources: any, ctx: any): void;
    #private;
}

declare function isValidBounds(b: any): boolean;
declare const XR_LOOK: BoundaryLook;
declare const SCREEN_LOOK: BoundaryLook;
declare class SceneBoundary {
    get active(): boolean;
    get darkness(): number;
    get outline(): Float32Array<ArrayBuffer>;
    get surface(): Float32Array<ArrayBuffer>;
    get aboveSplats(): number;
    get reach(): number;
    get outside(): number;
    get mesh(): any;
    get meshMatrix(): any;
    setBounds(config: any): this;
    setRoomMatrix(m: any): this;
    setHidden(hidden: any): this;
    queueIntro(): this;
    reset(look?: BoundaryLook): this;
    update(head: any, dt: any): this;
    ribbon(width: any): any;
    #private;
}
type BoundaryLook = {
    ramp: number[][];
    reach: number;
    dark: {
        from: number;
        to: number;
        max: number;
    };
};

declare class BoundaryRenderer {
    constructor(THREE: any);
    get boundary(): SceneBoundary;
    get visible(): boolean;
    setVisible(visible: any): void;
    setBounds(bounds: any): void;
    onSource(source: any): void;
    onScreenFrame({ dt, canvas, pose, projection, player, splatsMask }: {
        dt: any;
        canvas: any;
        pose: any;
        projection: any;
        player: any;
        splatsMask: any;
    }): void;
    onXRStart({ xr, gpu }: {
        xr: any;
        gpu: any;
    }): void;
    onXRFrame({ dt, pose, roomMatrix, player }: {
        dt: any;
        pose: any;
        roomMatrix: any;
        player: any;
    }): void;
    onXRDraw(target: any): void;
    onXREnd(): void;
    init(gl: any, gpu?: null): void;
    sync(boundary: any): void;
    renderUnderlay(gl: any, fbo: any, view: any, x: any, y: any, w: any, h: any): void;
    renderEye(gl: any, fbo: any, view: any, x: any, y: any, w: any, h: any): void;
    renderView(renderPass: any, view: any, projection: any, sub: any, eye: any): void;
    renderOver(canvas: any, view: any, splats: any): void;
    dispose(): void;
    #private;
}

declare class QuadLayer {
    constructor(THREE: any, opts: any);
    alpha: number;
    onDragTick: null;
    onDragEnd: null;
    get canvas(): HTMLCanvasElement;
    get scene(): any;
    get pixelWidth(): number;
    get pixelHeight(): number;
    mountReact(element: any): Promise<void>;
    get projected(): boolean;
    get layer(): null;
    get pose(): null;
    hitTest(origin: any, direction: any, outPoint?: null): {
        x: number;
        y: number;
        distance: number;
    } | null;
    get visible(): boolean;
    get placing(): boolean;
    get session(): null;
    get interacting(): boolean;
    set dragging(v: boolean);
    get dragging(): boolean;
    set panelDragging(v: boolean);
    get panelDragging(): boolean;
    setPointer(x: any, y: any, pressed: any): void;
    clearPointer(): void;
    markDirty(): void;
    setStateKey(key: any): void;
    initFlat(): void;
    renderFlat(): void;
    init(session: any, binding: any, ref: any, gl: any, gpu?: null): Promise<null>;
    show(): void;
    recenter(): void;
    hide(): void;
    applyPose(x: any, y: any, z: any, qx: any, qy: any, qz: any, qw: any): void;
    updatePosition(pose: any): void;
    drawContent(frame: any, getEncoder?: null): void;
    renderEye(gl: any, view: any, x: any, y: any, w: any, h: any): void;
    renderPass(pass: any, view: any, projection: any, sub: any, eye: any): void;
    handleInput(leftHand: any, rightHand: any, viewerPose: any, hits?: null): boolean;
    dispose(): void;
    #private;
}

declare class ModernControls {
    constructor(THREE: any, { strip, backgroundColor, borderColor, tint }?: {
        strip?: boolean;
        backgroundColor?: string | number;
        borderColor?: string | number;
        tint?: string | number;
    });
    _quad: QuadLayer;
    _sig: null;
    onPlayPause: null;
    onSeek: null;
    onPresetCycle: null;
    onExit: null;
    onClose: null;
    onSceneNav: null;
    onSceneSelect: null;
    onSceneAction: null;
    onMuteToggle: null;
    onScaleLockToggle: null;
    onLockToggle: null;
    onReset: null;
    onAbLoopToggle: null;
    onAbLoopSet: null;
    onSettingsToggle: null;
    get quad(): QuadLayer;
    render(dt: any): void;
    _createBaseSignals(): {
        loadingD: _preact_signals_core.Signal<string>;
        contentD: _preact_signals_core.Signal<string>;
        playD: _preact_signals_core.Signal<string>;
        pauseD: _preact_signals_core.Signal<string>;
        spinD: _preact_signals_core.Signal<string>;
        spinR: _preact_signals_core.Signal<number>;
        spinFast: _preact_signals_core.Signal<boolean>;
    };
    _updatePlayback(s: any, { loading, playing, spinning, buffering, progress }: {
        loading: any;
        playing: any;
        spinning: any;
        buffering: any;
        progress: any;
    }): void;
    _seekFromEvent(e: any): void;
    update({ loading, playing, spinning, buffering, progress, timeText, presetName, muted, locked, scaleLocked, abLoop, speed, settingsOpen, sceneText, sceneLabel, bannerText, scenario, }: {
        loading?: boolean | undefined;
        playing?: boolean | undefined;
        spinning?: boolean | undefined;
        buffering?: boolean | undefined;
        progress?: number | undefined;
        timeText?: string | undefined;
        presetName?: null | undefined;
        muted?: boolean | undefined;
        locked?: boolean | undefined;
        scaleLocked?: boolean | undefined;
        abLoop?: {
            phase: string;
            start: number;
            end: number;
            gap: number;
        } | undefined;
        speed?: number | undefined;
        settingsOpen?: boolean | undefined;
        sceneText?: null | undefined;
        sceneLabel?: null | undefined;
        bannerText?: null | undefined;
        scenario?: null | undefined;
    }): void;
    _seekTo(x: any): void;
    _setProgress(v: any): void;
    #private;
}

declare class XROverlay {
    constructor(THREE: any, { rays }?: {
        rays?: boolean | undefined;
    });
    xrFeatures: string[];
    set manipulator(m: any);
    get manipulator(): any;
    get uiActive(): boolean;
    get uiDragging(): any;
    get quads(): any[];
    set sources(arr: GraciaSource$1[]);
    get sources(): GraciaSource$1[];
    set sceneIndex(i: number);
    get sceneIndex(): number;
    set onSceneChange(fn: ((index: number) => void) | null);
    get onSceneChange(): ((index: number) => void) | null;
    set onPresetChange(fn: ((name: string) => void) | null);
    get onPresetChange(): ((name: string) => void) | null;
    set boundaryVisible(v: boolean);
    get boundaryVisible(): boolean;
    set onBoundaryToggle(fn: ((visible: boolean) => void) | null);
    get onBoundaryToggle(): ((visible: boolean) => void) | null;
    set raysVisible(v: boolean);
    get raysVisible(): boolean;
    set scenario(v: any);
    get scenario(): any;
    set bannerText(t: string | null);
    get bannerText(): string | null;
    set eventLogger(cb: any);
    get eventLogger(): any;
    syncPreset(name: any): void;
    onSource(source: any): void;
    onReady({ source }: {
        source: any;
    }): void;
    onXRStart({ app, xr, player, gpu, source, manipulator }: {
        app: any;
        xr: any;
        player: any;
        gpu: any;
        source: any;
        manipulator?: null | undefined;
    }): Promise<void>;
    onXRFrame(ctx: any): void;
    onXRDraw(target: any): void;
    onXRReset(): void;
    onXREnd(): void;
    init(player: any, sess: any, bind: any, ref: any, gl: any, gpu?: null): Promise<any>;
    frame(dt: any, frame: any, pose: any, player: any, hands?: null): void;
    renderEye(gl: any, fbo: any, view: any, x: any, y: any, w: any, h: any): void;
    renderView(renderPass: any, view: any, projection: any, sub: any, eye: any): void;
    renderViews(_eyes: any, frame: any): void;
    onRefReset(): void;
    dispose(): void;
    #private;
}

declare function sectorApexShift(config: any, half: ArrayLike<number>): number;
declare function boundsShape(config: any, half: ArrayLike<number>): BoundsShape;
declare const SECTOR_TILT_MAX: 75;
declare const POLYGON_MAX_CORNERS: 64;
declare const POLYGON_MAX_LAYERS: 8;
type BoundsShape = {
    signedDistance(p: ArrayLike<number>): number;
    outlines: Float32Array[];
    mesh: BoundsMesh;
    lines: Float32Array;
};
type BoundsMesh = {
    positions: Float32Array;
    grid: Float32Array;
    indices: Uint32Array;
    capStart: number;
};

export { BoundaryRenderer, type CameraControlsType, ENV_PRESETS, type EnvPresetName, ExternalAudio, GRACIA_PLAYER_DEFAULT_CSS, GraciaApp, type GraciaCamera, type GraciaEventLogger, type GraciaMode, type GraciaPlayback, type GraciaPlayerHandle, type GraciaPlayerProps, type GraciaPlayerState, type GraciaPlaylist, type GraciaPlaylistOptions, type GraciaPlugin, GraciaPlayer as GraciaReactPlayer, type GraciaSource, GraciaSplats, type GraciaXR, ModernControls, type MountedGraciaPlayer, PLAYBACK_SPEEDS, POLYGON_MAX_CORNERS, POLYGON_MAX_LAYERS, SCREEN_LOOK, SECTOR_TILT_MAX, type ScenarioPack, type ScenarioStreamingItem, SceneBoundary, type SceneBounds, SceneManipulator, type SceneScenarioMetadata, type SceneSelectorMode, type SceneTransform, SplatsObject, type StreamingItem, type StreamingItemSettings, type UseGraciaPlayerOptions, WatchTime, type XRBackend, XRControls, XRInputReader, XROverlay, XR_LOOK, boundsShape, buildApiSources, envCoefsFromPreset, fetchStreamingHeader, fetchStreamingMetadata, installGraciaPlayerStyles, isValidBounds, loadGraciaPlayer as loadGraciaModule, loadGraciaPlayer, mountGraciaPlayer, screenView, sectorApexShift, useGraciaPlayer, useGraciaPlaylist, watchTime };
