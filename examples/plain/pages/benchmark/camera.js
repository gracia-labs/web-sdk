const DEG = Math.PI / 180;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function quatNorm(q) {
    const len = Math.hypot(q[0], q[1], q[2], q[3]);
    if (len > 1e-12) {
        const inv = 1 / len;
        q[0] *= inv; q[1] *= inv; q[2] *= inv; q[3] *= inv;
    } else {
        q[0] = q[1] = q[2] = 0; q[3] = 1;
    }
    return q;
}

function quatMulAxis(q, ax, ay, az, rad) {
    const s = Math.sin(rad * 0.5), bw = Math.cos(rad * 0.5);
    const bx = ax * s, by = ay * s, bz = az * s;
    const [qx, qy, qz, qw] = q;
    q[0] = qx * bw + qw * bx + qy * bz - qz * by;
    q[1] = qy * bw + qw * by + qz * bx - qx * bz;
    q[2] = qz * bw + qw * bz + qx * by - qy * bx;
    q[3] = qw * bw - qx * bx - qy * by - qz * bz;
}

function rotVec(out, vx, vy, vz, q) {
    const [qx, qy, qz, qw] = q;
    const ix = qw * vx + qy * vz - qz * vy;
    const iy = qw * vy + qz * vx - qx * vz;
    const iz = qw * vz + qx * vy - qy * vx;
    const iw = -qx * vx - qy * vy - qz * vz;
    out[0] = ix * qw - iw * qx - iy * qz + iz * qy;
    out[1] = iy * qw - iw * qy - iz * qx + ix * qz;
    out[2] = iz * qw - iw * qz - ix * qy + iy * qx;
    return out;
}

function poseFromQuatPos(out, q, p) {
    const [x, y, z, w] = q;
    const x2 = x + x, y2 = y + y, z2 = z + z;
    const xx = x * x2, xy = x * y2, xz = x * z2;
    const yy = y * y2, yz = y * z2, zz = z * z2;
    const wx = w * x2, wy = w * y2, wz = w * z2;
    out.set([
        1 - yy - zz, xy + wz, xz - wy, 0,
        xy - wz, 1 - xx - zz, yz + wx, 0,
        xz + wy, yz - wx, 1 - xx - yy, 0,
        p[0], p[1], p[2], 1,
    ]);
}

function perspective(out, fovDeg, aspect, near, far, zeroToOne) {
    const f = 1 / Math.tan(fovDeg * DEG * 0.5);
    const nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / Math.max(aspect, 1e-4);
    out[5] = f;
    out[11] = -1;
    out[10] = (zeroToOne ? far : far + near) * nf;
    out[14] = (zeroToOne ? 1 : 2) * far * near * nf;
}

function quatLookAt(out, eye, target) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    const zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    let xx = zz, xy = 0, xz = -zx;
    const xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xz /= xl;
    const yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
    const tr = xx + yy + zz;
    if (tr > 0) {
        const s = Math.sqrt(tr + 1) * 2;
        out.set([(yz - zy) / s, (zx - xz) / s, (xy - yx) / s, 0.25 * s]);
    } else if (xx > yy && xx > zz) {
        const s = Math.sqrt(1 + xx - yy - zz) * 2;
        out.set([0.25 * s, (yx + xy) / s, (zx + xz) / s, (yz - zy) / s]);
    } else if (yy > zz) {
        const s = Math.sqrt(1 + yy - xx - zz) * 2;
        out.set([(yx + xy) / s, 0.25 * s, (zy + yz) / s, (zx - xz) / s]);
    } else {
        const s = Math.sqrt(1 + zz - xx - yy) * 2;
        out.set([(zx + xz) / s, (zy + yz) / s, 0.25 * s, (xy - yx) / s]);
    }
    return quatNorm(out);
}

/** 6DoF spaceship camera (RH, +Y up, -Z forward) shared identically across all engines. */
export class BenchmarkCamera {
    fovDeg = 60;
    radius = 4;
    coreRadius = 2;
    speed = 3;
    massCenter = new Float32Array(3);
    position = new Float32Array([0, 0, 3]);
    quaternion = new Float32Array([0, 0, 0, 1]);

    #homePos = new Float32Array([0, 0, 3]);
    #homeQuat = new Float32Array([0, 0, 0, 1]);
    #anchorPos = new Float32Array([0, 0, 3]);
    #anchorQuat = new Float32Array([0, 0, 0, 1]);
    #vel = new Float32Array(3);
    #pend = { yaw: 0, pitch: 0, panX: 0, panY: 0, dolly: 0 };
    #keys = new Set();
    #right = new Float32Array(3);
    #up = new Float32Array(3);
    #fwd = new Float32Array(3);
    #pose = new Float32Array(16);
    #projZO = new Float32Array(16);
    #projNO = new Float32Array(16);

    frameSog(meta, flipX) {
        const c = meta.massCenter ?? meta.center;
        this.massCenter.set(flipX ? [c[0], -c[1], -c[2]] : c);
        this.radius = meta.radius;
        this.coreRadius = Math.max(meta.coreRadius ?? meta.radius, 0.25);
        const dist = clamp(this.coreRadius * 0.9, 0.75, 10);
        this.speed = clamp(this.coreRadius * 0.55, 0.5, 10);
        this.#homePos.set([this.massCenter[0], this.massCenter[1] + dist * 0.12, this.massCenter[2] + dist]);
        quatLookAt(this.#homeQuat, this.#homePos, this.massCenter);
        this.reset();
    }

    reset() {
        this.position.set(this.#homePos);
        this.quaternion.set(this.#homeQuat);
        this.clearInput();
        this.captureAnchor();
    }

    captureAnchor() {
        this.#anchorPos.set(this.position);
        this.#anchorQuat.set(this.quaternion);
    }

    restoreAnchor() {
        this.position.set(this.#anchorPos);
        this.quaternion.set(this.#anchorQuat);
        this.clearInput();
    }

    clearInput() {
        this.#keys.clear();
        this.#vel.fill(0);
        this.#pend.yaw = this.#pend.pitch = this.#pend.panX = this.#pend.panY = this.#pend.dolly = 0;
    }

    scaleSpeed(f) { this.speed = clamp(this.speed * f, 0.1, 200); }
    addLook(dx, dy) { this.#pend.yaw -= dx * 0.0032; this.#pend.pitch -= dy * 0.0032; }
    addPan(dx, dy) { this.#pend.panX += dx; this.#pend.panY += dy; }
    addDolly(dy) { this.#pend.dolly += dy * 0.0018 * this.speed; }
    setKey(code, down) { down ? this.#keys.add(code) : this.#keys.delete(code); }

    update(dt) {
        if (!(dt > 0) || !Number.isFinite(dt)) return;
        const step = Math.min(dt, 0.1);
        const k = 1 - Math.exp(-step / 0.055);
        const yaw = this.#pend.yaw * k, pitch = this.#pend.pitch * k;
        const panX = this.#pend.panX * k, panY = this.#pend.panY * k, dolly = this.#pend.dolly * k;
        this.#pend.yaw -= yaw; this.#pend.pitch -= pitch;
        this.#pend.panX -= panX; this.#pend.panY -= panY; this.#pend.dolly -= dolly;

        const has = (c) => this.#keys.has(c);
        const roll = ((has("KeyQ") ? 1 : 0) - (has("KeyE") ? 1 : 0)) * 1.65 * step;
        if (yaw || pitch || roll) {
            if (yaw) quatMulAxis(this.quaternion, 0, 1, 0, yaw);
            if (pitch) quatMulAxis(this.quaternion, 1, 0, 0, pitch);
            if (roll) quatMulAxis(this.quaternion, 0, 0, 1, roll);
            quatNorm(this.quaternion);
        }

        const mx = (has("KeyD") || has("ArrowRight") ? 1 : 0) - (has("KeyA") || has("ArrowLeft") ? 1 : 0);
        const my = (has("Space") || has("KeyR") ? 1 : 0) - (has("KeyC") || has("KeyF") ? 1 : 0);
        const mz = (has("KeyS") || has("ArrowDown") ? 1 : 0) - (has("KeyW") || has("ArrowUp") ? 1 : 0);
        const mult = (has("ShiftLeft") || has("ShiftRight") ? 4 : 1) * (has("AltLeft") || has("AltRight") ? 0.25 : 1);
        const len = Math.hypot(mx, my, mz);
        const s = len > 0 ? (this.speed * mult) / len : 0;

        rotVec(this.#right, 1, 0, 0, this.quaternion);
        rotVec(this.#up, 0, 1, 0, this.quaternion);
        rotVec(this.#fwd, 0, 0, -1, this.quaternion);
        const pan = this.speed * 0.0025;
        for (let i = 0; i < 3; i++) {
            const targetV = (this.#right[i] * mx + this.#up[i] * my - this.#fwd[i] * mz) * s;
            this.#vel[i] += (targetV - this.#vel[i]) * k;
            this.position[i] += this.#vel[i] * step - this.#right[i] * panX * pan + this.#up[i] * panY * pan - this.#fwd[i] * dolly;
        }
    }

    setStep(frameIndex, totalFrames, mode) {
        if (mode === "static") {
            this.position.set(this.#anchorPos);
            this.quaternion.set(this.#anchorQuat);
            return;
        }
        const u = frameIndex / Math.max(totalFrames, 1);
        const az = u * Math.PI * 2;
        const el = 0.14 + 0.22 * Math.sin(u * Math.PI * 4);
        const dist = clamp(this.coreRadius * 0.85, 0.6, 10) * (0.85 + 0.25 * Math.cos(u * Math.PI * 2));
        const cosE = Math.cos(el);
        this.position.set([
            this.massCenter[0] + dist * cosE * Math.sin(az),
            this.massCenter[1] + dist * Math.sin(el),
            this.massCenter[2] + dist * cosE * Math.cos(az),
        ]);
        quatLookAt(this.quaternion, this.position, this.massCenter);
    }

    snapshot(width, height) {
        const aspect = Math.max(width, 1) / Math.max(height, 1);
        const near = 0.02, far = Math.max(this.radius * 12, 2500);
        rotVec(this.#up, 0, 1, 0, this.quaternion);
        rotVec(this.#fwd, 0, 0, -1, this.quaternion);
        const eye = [...this.position];
        const target = [eye[0] + this.#fwd[0], eye[1] + this.#fwd[1], eye[2] + this.#fwd[2]];
        poseFromQuatPos(this.#pose, this.quaternion, this.position);
        perspective(this.#projZO, this.fovDeg, aspect, near, far, true);
        perspective(this.#projNO, this.fovDeg, aspect, near, far, false);
        return {
            eye, target, up: [...this.#up], quat: [...this.quaternion],
            fovDeg: this.fovDeg, aspect, near, far,
            pose: this.#pose, projZO: this.#projZO, projNO: this.#projNO,
        };
    }
}

/** Attaches 6DoF spaceship navigation (drag look, 2-finger pinch dolly, WASD/Space/C/Q/E, wheel thrust). */
export function attachSpaceshipInput(el, camera, isEnabled, onSpeedChange) {
    let mode = null, lx = 0, ly = 0, lastPinch = 0;
    const pts = new Map();
    const pinchDist = () => { const [a, b] = [...pts.values()]; return Math.hypot(b.x - a.x, b.y - a.y); };
    const isEditable = (t) => t?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t?.tagName);

    const onDown = (e) => {
        if (!isEnabled()) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        el.setPointerCapture?.(e.pointerId);
        if (pts.size === 2) { mode = "pinch"; lastPinch = pinchDist(); return; }
        if (pts.size > 2) return;
        mode = e.button === 1 ? "pan" : e.button === 0 || e.button === 2 || e.pointerType === "touch" ? "look" : null;
        lx = e.clientX; ly = e.clientY;
    };
    const onMove = (e) => {
        if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (mode === "pinch" && pts.size >= 2) {
            const d = pinchDist(); camera.addDolly((lastPinch - d) * 3.5); lastPinch = d; return;
        }
        if (!mode || pts.size > 1) return;
        const dx = e.clientX - lx, dy = e.clientY - ly;
        lx = e.clientX; ly = e.clientY;
        mode === "look" ? camera.addLook(dx, dy) : camera.addPan(dx, dy);
    };
    const onUp = (e) => {
        pts.delete(e.pointerId);
        if ((pts.size < 2 && mode === "pinch") || pts.size === 0) mode = null;
    };
    const onWheel = (e) => {
        if (!isEnabled()) return;
        e.preventDefault();
        if (e.shiftKey) { camera.scaleSpeed(e.deltaY < 0 ? 1.25 : 0.8); onSpeedChange?.(camera.speed); }
        else camera.addDolly(e.deltaY);
    };
    const onKeyDown = (e) => {
        if (!isEnabled() || isEditable(e.target)) return;
        if (e.code === "BracketRight" || e.code === "Equal") { camera.scaleSpeed(1.4); onSpeedChange?.(camera.speed); return; }
        if (e.code === "BracketLeft" || e.code === "Minus") { camera.scaleSpeed(1 / 1.4); onSpeedChange?.(camera.speed); return; }
        if (e.code === "Space") e.preventDefault();
        camera.setKey(e.code, true);
    };
    const onKeyUp = (e) => camera.setKey(e.code, false);
    const onBlur = () => { mode = null; pts.clear(); camera.clearInput(); };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("contextmenu", (e) => isEnabled() && e.preventDefault());
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
}
