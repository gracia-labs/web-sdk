// screen-view.js — 2D initial camera placement for authored scene spawns

const VIEWER_Z = 1;
const MIN_TARGET_DISTANCE = 0.5;

export function screenView(center, origin = "floor") {
    if (origin === "eyes") {
        return {
            eye: [0, 0, 0],
            target: [center[0], 0, Math.min(center[2], -MIN_TARGET_DISTANCE)],
        };
    }
    let fx = center[0];
    let fz = center[2];
    const len = Math.hypot(fx, fz);
    if (len > MIN_TARGET_DISTANCE) {
        fx /= len;
        fz /= len;
    } else {
        fx = 0;
        fz = -1;
    }
    const distance = fx * center[0] + fz * center[2] + VIEWER_Z;
    return {
        eye: [center[0] - fx * distance, center[1], center[2] - fz * distance],
        target: [center[0], center[1], center[2]],
    };
}
