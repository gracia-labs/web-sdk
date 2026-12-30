declare const CameraKey: Readonly<{
    W: number;
    A: number;
    S: number;
    D: number;
    R: number;
    F: number;
    Q: number;
    E: number;
    Shift: number;
}>;

declare class Camera {
    framed: boolean;
    get fov(): number;
    get aspect(): number;
    get viewHeight(): number;
    get mode(): "orbit" | "look";
    get limits(): Readonly<{
        yaw: readonly [number, number];
        pitch: readonly [number, number];
        move: boolean;
        exclusive: boolean;
        mode: "orbit" | "look" | null;
    }>;
    get reverseZ(): boolean;
    get radius(): number;
    get eye(): Float32Array;
    get orientation(): Float32Array;
    get near(): number;
    get far(): number;
    configure({ fov, aspect, viewHeight, mode, limits, reverseZ }?: CameraConfig): void;
    attach(element: HTMLElement): void;
    detach(): void;
    frame({ bounds, adaptive, viewpoint, pivot, keepPose }?: CameraFrameOptions): void;
    place({ eye, orientation, markFramed }?: CameraPlaceOptions): void;
    follow(move: Mat4$2): void;
    reset(): void;
    input({ rotate, pan, zoom, zoomFactor, scroll, scrollPrecise }?: CameraInputDelta): void;
    setKeys(mask: number): void;
    update(dt: number): boolean;
    view({ aspect, zeroToOne, reverseZ }?: CameraViewOptions): CameraView;
    #private;
}
type Mat4$2 = Float32Array | readonly number[];
type Vec3 = Float32Array | readonly number[];
type Quat = Float32Array | readonly number[];
type Bounds3$2 = {
    min: [number, number, number];
    max: [number, number, number];
};
type Pose3$2 = {
    position: [number, number, number];
    rotation: [number, number, number, number];
};
type CameraLimits = {
    yaw?: readonly [number, number];
    pitch?: readonly [number, number];
    move?: boolean;
    exclusive?: boolean;
    mode?: "orbit" | "look" | null;
};
type CameraConfig = {
    fov?: number;
    aspect?: number;
    viewHeight?: number;
    mode?: "orbit" | "look";
    limits?: CameraLimits | null;
    reverseZ?: boolean;
};
type CameraFrameOptions = {
    bounds?: Bounds3$2 | null;
    adaptive?: Bounds3$2 | null;
    viewpoint?: Mat4$2 | Pose3$2 | null;
    pivot?: Vec3 | null;
    keepPose?: boolean;
};
type CameraPlaceOptions = {
    eye: Vec3;
    orientation?: Quat | null;
    markFramed?: boolean;
};
type CameraInputDelta = {
    rotate?: readonly [number, number];
    pan?: readonly [number, number];
    zoom?: number;
    zoomFactor?: number;
    scroll?: number;
    scrollPrecise?: boolean;
};
type CameraViewOptions = {
    aspect?: number;
    zeroToOne?: boolean;
    reverseZ?: boolean;
};
type CameraView = {
    pose: Float32Array;
    projection: Float32Array;
    near: number;
    far: number;
};

declare const END_XR: unique symbol;
declare class GraciaXRSession {
    static start(player: any, { mode, features, scale, placement, onFrame, onDraw, onReset, onEnd }?: EnterXROptions$1): Promise<GraciaXRSession>;
    constructor(player: any, session: any, { headset, mode, space, drawer, scaler, placement, onFrame, onDraw, onReset, onEnd }: {
        headset: any;
        mode: any;
        space: any;
        drawer: any;
        scaler?: null | undefined;
        placement?: null | undefined;
        onFrame?: null | undefined;
        onDraw?: null | undefined;
        onReset?: null | undefined;
        onEnd?: null | undefined;
    });
    onFrame: ((event: XRFrameEvent) => void) | null;
    onDraw: ((target: XRDrawTarget) => void) | null;
    onReset: (() => void) | null;
    onEnd: (() => void) | null;
    placement: Mat4$2 | null;
    session: XRSession;
    space: XRReferenceSpace;
    headset: XRHeadset;
    mode: "vr" | "ar";
    get ended(): boolean;
    get api(): "webgpu" | "webgl";
    get binding(): unknown;
    get gl(): WebGL2RenderingContext | null;
    set layers(layers: unknown[]);
    get layers(): unknown[];
    exit(): Promise<void>;
    [END_XR](): void;
    #private;
}
type XRHeadset = "quest" | "pico" | "visionos" | "other";
type Viewport$1 = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type XRFrameEvent = {
    now: number;
    frame: XRFrame;
    pose: XRViewerPose;
    space: XRReferenceSpace;
};
type XRDrawTarget = ({
    phase: "beforeEye" | "eye";
    api: "webgpu";
    renderPass: GPURenderPassEncoder;
    view: XRView;
    projection: Float32Array;
    sub: unknown;
    viewport: Viewport$1;
    eye: number;
} | {
    phase: "beforeEye" | "eye";
    api: "webgl";
    gl: WebGL2RenderingContext;
    framebuffer: WebGLFramebuffer | null;
    view: XRView;
    projection: Float32Array;
    viewport: Viewport$1;
    eye: number;
} | {
    phase: "afterEyes";
    api: "webgpu" | "webgl";
    eyes: Array<{
        view: XRView;
        projection: Float32Array;
        viewport: Viewport$1;
        eye: number;
        sub?: unknown;
    }>;
    frame: XRFrame;
});
type EnterXROptions$1 = {
    mode?: "vr" | "ar";
    features?: string[];
    scale?: number;
    gl?: WebGL2RenderingContext | (() => WebGL2RenderingContext | null) | null;
    placement?: Mat4$2 | null;
    onFrame?: ((event: XRFrameEvent) => void) | null;
    onDraw?: ((target: XRDrawTarget) => void) | null;
    onReset?: (() => void) | null;
    onEnd?: (() => void) | null;
};

declare function envCoefsFromSH(sh: Float32Array | readonly number[], lightDir?: Float32Array | readonly number[] | {
    x: number;
    y: number;
    z: number;
} | null, contrast?: number, strength?: number): Float32Array;
type EnvLightingInput$2 = Float32Array | readonly number[] | {
    coeffs: Float32Array | readonly number[];
    strength?: number;
} | null;

declare class Clock {
    duration: number;
    time: number;
    speed: number;
    playing: boolean;
    ended: boolean;
    get range(): {
        start: number;
        end: number;
    };
    get looped(): boolean;
    play(): void;
    pause(): void;
    seek(t: number): void;
    setSpeed(s: number): void;
    loop(start: number, end: number): void;
    unloop(): void;
    tick(now: number, ready: boolean, rate?: number): void;
    #private;
}

declare const SCENE: unique symbol;
declare const STEP_OBJECT: unique symbol;
declare const SETTLE_OBJECT: unique symbol;
declare class GraciaObject {
    constructor(scene: any, format: any, { maxOpset, viewpoint, sharedClock, independentClock, onClockChange }?: {
        maxOpset?: number | undefined;
        viewpoint?: null | undefined;
        sharedClock?: null | undefined;
        independentClock?: boolean | undefined;
        onClockChange?: null | undefined;
    });
    get format(): "sog" | "mint" | "grv";
    get isDynamic(): boolean;
    get isReady(): boolean;
    get isBuffering(): boolean;
    get duration(): number;
    get progress(): number;
    get status(): number;
    get opset(): number;
    get lastFetchStatus(): number;
    get hasSounds(): boolean;
    get error(): PlayerError$1 | null;
    get ready(): Promise<GraciaObject>;
    get independentClock(): boolean;
    get clock(): Clock | null;
    get playing(): boolean;
    get time(): number;
    get speed(): number;
    get visibility(): number;
    get transform(): Float32Array;
    get bounds(): Bounds3$1 | null;
    get portalBounds(): Bounds3$1 | null;
    get pivot(): number[] | null;
    get viewpoints(): Viewpoints;
    get boundary(): Boundary | null;
    detachClock(): this;
    attachClock(): this;
    play(): void;
    pause(): void;
    seek(t: number): void;
    setSpeed(s: number): void;
    loop(start: number, end: number): void;
    unloop(): void;
    setEnvLighting(sh: EnvLightingInput$1): void;
    clearEnvLighting(): void;
    setTransform(m: Mat4$1): void;
    setVisibility(v: number): void;
    setFlag(key: string, value: boolean): void;
    worldViewpoint(kind: "display" | "vr", model?: Mat4$1): Float32Array | null;
    worldPivot(model?: Mat4$1): Float32Array | null;
    worldBounds(model?: Mat4$1): Bounds3$1 | null;
    worldPortalBounds(model?: Mat4$1): Bounds3$1 | null;
    get [SCENE](): any;
    [STEP_OBJECT](now: any, audioReady: any): {
        sounding: any;
        ended: any;
    };
    [SETTLE_OBJECT](removed?: boolean): void;
    #private;
}
type Bounds3$1 = Bounds3$2;
type Mat4$1 = Mat4$2;
type Pose3$1 = Pose3$2;
type EnvLightingInput$1 = EnvLightingInput$2;
type Viewpoints = {
    display: Pose3$1 | null;
    vr: Pose3$1 | null;
};
type Boundary = {
    pose: Pose3$1;
    radius: number;
    height: number;
    angle: number;
    fade: number;
    minVisibility: number;
};
type PlayerError$1 = {
    code: "http" | "newer-opset" | "unplayable";
    message: string;
    httpStatus?: number;
    opset?: number;
    maxOpset?: number;
};

declare function requiredLimits(adapter: {
    limits: {
        maxBufferSize: number;
        maxStorageBufferBindingSize: number;
    };
}): Record<string, number>;
declare function requiredFeatures(adapter: {
    features?: ReadonlySet<string>;
}): GPUFeatureName[];

declare function spawnOf(out: Float32Array, viewpoint: Float32Array | readonly number[], head: Float32Array | readonly number[]): Float32Array;

declare class GraciaWebPlayer {
    static requiredLimits: typeof requiredLimits;
    static requiredFeatures: typeof requiredFeatures;
    static envCoefsFromSH: typeof envCoefsFromSH;
    static spawnOf: typeof spawnOf;
    static rendererParameters({ xrCompatible, powerPreference }?: {
        xrCompatible?: boolean;
        powerPreference?: GPUPowerPreference;
    }): Promise<{
        requiredLimits: Record<string, number>;
        requiredFeatures: GPUFeatureName[];
    }>;
    static requestDevice({ xrCompatible, onError }?: {
        xrCompatible?: boolean;
        onError?: ((error: GPUError) => void) | null;
    }): Promise<GPUDevice>;
    static create({ device, format, gl, audio, renderer }: PlayerCreateOptions): Promise<GraciaWebPlayer>;
    constructor(core: any, host?: {});
    clock: Clock;
    camera: Camera;
    volume: number;
    audio: AudioTarget | null;
    follow: FollowClock | null;
    get objects(): readonly GraciaObject[];
    get isReady(): boolean;
    get isBuffering(): boolean;
    get hasSounds(): boolean;
    get duration(): number;
    get progress(): number;
    get error(): PlayerError | null;
    get renderer(): PlayerRenderer | null;
    get cutSplats(): number;
    get buildUnixTime(): number;
    get maxOpset(): number;
    get xr(): GraciaXRSession | null;
    on<K extends keyof PlayerEventMap>(event: K, fn: (payload: PlayerEventMap[K]) => void): () => void;
    setRenderer(renderer: PlayerRenderer, { gl }?: {
        gl?: WebGL2RenderingContext | null;
    }): void;
    openSogFile(file: File | FileSystemFileHandle, options?: SogOpenOptions): Promise<GraciaObject>;
    openSogUrl(url: string, options?: SogUrlOptions): Promise<GraciaObject>;
    openSogBytes(bytes: ArrayBuffer | Uint8Array, options?: SogOpenOptions): GraciaObject;
    openMintFile(file: File | FileSystemFileHandle, options?: MintOpenOptions): GraciaObject;
    openMintStream(url: string, options?: MintOpenOptions): GraciaObject;
    openMintApi(url: string, token: string, options?: MintOpenOptions): GraciaObject;
    openGrvFile(file: File | FileSystemFileHandle, options?: GrvOpenOptions): GraciaObject;
    openGrvStream(url: string, options?: GrvOpenOptions): GraciaObject;
    remove(object: GraciaObject): void;
    clear(): void;
    setEnvLighting(sh: EnvLightingInput): void;
    clearEnvLighting(): void;
    bounds(model?: Mat4): Bounds3 | null;
    portalBounds(model?: Mat4): Bounds3 | null;
    pivot(model?: Mat4): Float32Array | null;
    viewpoint(kind: "display" | "vr", model?: Mat4): Float32Array | null;
    play(): void;
    pause(): void;
    seek(t: number): void;
    setSpeed(s: number): void;
    loop(start: number, end: number): void;
    unloop(): void;
    renderFrame({ target, depth, ...rest }?: RenderFrameOptions): boolean;
    beginFrame({ now, width, height, camera, model, listener, filter, colorFormat, pipelined, mesh, }?: BeginFrameOptions): boolean;
    draw(options?: DrawOptions): boolean;
    endFrame({ width, height }?: EndFrameOptions): boolean;
    drawMesh(options: DrawMeshOptions): void;
    enterXR({ gl, ...options }?: EnterXROptions): Promise<GraciaXRSession>;
    dispose(): void;
    [Symbol.dispose](): void;
    #private;
}
type Bounds3 = Bounds3$2;
type Mat4 = Mat4$2;
type Pose3 = Pose3$2;
type EnvLightingInput = EnvLightingInput$2;
type PlayerError = PlayerError$1;
type EnterXROptions = EnterXROptions$1;
type Viewport = Viewport$1;
type PlayerRenderer = "webgpu" | "webgl";
type SogOpenOptions = {
    viewpoint?: Pose3 | null;
};
type SogUrlOptions = {
    signal?: AbortSignal;
    viewpoint?: Pose3 | null;
};
type MintOpenOptions = {
    viewpoint?: Pose3 | null;
    independentClock?: boolean;
};
type GrvOpenOptions = {
    sounds?: boolean;
    viewpoint?: Pose3 | null;
    independentClock?: boolean;
};
type ExternalCamera = {
    pose: Mat4;
    projection: Mat4;
    rightPose?: Mat4;
    rightProjection?: Mat4;
};
type AudioTarget = {
    context: AudioContext;
    destination: AudioNode;
};
type FollowClock = {
    ready(): boolean;
    rate(): number;
};
type PlayerEventMap = {
    ready: {
        objects: readonly GraciaObject[];
    };
    buffering: {
        buffering: boolean;
    };
    error: {
        object: GraciaObject | null;
        error: PlayerError;
    };
    ended: {
        object: GraciaObject | null;
    };
};
type RenderFrameOptions = {
    now?: number;
    width: number;
    height: number;
    target?: GPUTexture | null;
    depth?: GPUTexture | null;
    camera?: ExternalCamera | null;
    model?: Mat4;
    listener?: Mat4 | null;
    filter?: ((object: GraciaObject) => boolean) | null;
};
type BeginFrameOptions = {
    now?: number;
    width: number;
    height: number;
    camera?: ExternalCamera | null;
    model?: Mat4;
    listener?: Mat4 | null;
    filter?: ((object: GraciaObject) => boolean) | null;
    colorFormat?: GPUTextureFormat;
    pipelined?: boolean;
    mesh?: boolean;
};
type DrawOptions = {
    pass?: GPURenderPassEncoder | null;
    bundle?: GPURenderBundleEncoder | null;
    viewport?: Viewport | null;
    eye?: number;
    colorFormat?: GPUTextureFormat;
    depthFormat?: GPUTextureFormat | null;
    sampleCount?: number;
    reversedDepth?: boolean;
    writeMeshDepth?: boolean;
    camera?: ExternalCamera | null;
    model?: Mat4 | null;
};
type EndFrameOptions = {
    width?: number;
    height?: number;
};
type DrawMeshOptions = {
    mvp: Mat4;
    viewport: Viewport;
    pass?: GPURenderPassEncoder | null;
    colorFormat?: GPUTextureFormat | null;
    depthFormat?: GPUTextureFormat | null;
    sampleCount?: number;
    reversedDepth?: boolean;
};
type PlayerCreateOptions = {
    device: GPUDevice;
    format?: GPUTextureFormat | null;
    gl?: WebGL2RenderingContext | null;
    audio?: AudioTarget | null;
    renderer?: PlayerRenderer;
};

export { Camera, CameraKey, GraciaWebPlayer };

export default function createGraciaModule(options?: { canvas?: HTMLCanvasElement | OffscreenCanvas }): Promise<unknown>;
