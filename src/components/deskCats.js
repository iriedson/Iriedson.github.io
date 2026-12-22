import * as THREE from 'three';
import { canvasTexture, mat, segment, shadows } from './deskProps';

// As duas gatas da mesa, modeladas olhando para +x.

function blob(r, material, x, y, z, sx = 1, sy = 1, sz = 1) {
    const mesh = shadows(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), material));
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    return mesh;
}

function tabbyTexture(base, stripe) {
    const tex = canvasTexture((ctx, w, h) => {
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = stripe;
        ctx.lineCap = 'round';
        for (let i = 0; i < 26; i += 1) {
            const x = (i + 0.5) * (w / 26);
            ctx.lineWidth = 2 + (i % 3) * 1.5;
            ctx.beginPath();
            for (let y = 0; y <= h; y += 8) {
                const px = x + Math.sin(y * 0.05 + i) * 6;
                if (y === 0) ctx.moveTo(px, y);
                else ctx.lineTo(px, y);
            }
            ctx.stroke();
        }
    }, 256, 128);
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
}

function makePalette({ fur, stripes, chest, eyes, nose = '#e58a9a', blaze = false }) {
    return {
        fur: mat({ color: stripes ? '#ffffff' : fur, map: stripes ? tabbyTexture(fur, stripes) : null, flatShading: true, roughness: 0.9 }),
        chest: mat({ color: chest, flatShading: true, roughness: 0.9 }),
        eye: mat({ color: eyes, emissive: eyes, emissiveIntensity: 0.3, roughness: 0.25 }),
        pupil: mat({ color: '#0b0b0b', roughness: 0.2 }),
        nose: mat({ color: nose }),
        innerEar: mat({ color: '#e9a5ae', side: THREE.DoubleSide, roughness: 0.8 }),
        blaze,
    };
}

function makeHead(p) {
    const head = new THREE.Group();
    head.add(blob(0.052, p.fur, 0, 0, 0, 1, 0.88, 1.08));
    head.add(blob(0.022, p.chest, 0.042, -0.018, 0, 0.8, 0.75, 1.3));
    if (p.blaze) head.add(blob(0.014, p.chest, 0.05, 0.004, 0, 0.45, 1.3, 0.55));
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 6), p.nose);
    nose.position.set(0.058, -0.008, 0);
    head.add(nose);
    const ears = [];
    for (const side of [-1, 1]) {
        const ear = shadows(new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.058, 4), p.fur));
        ear.position.set(-0.004, 0.05, side * 0.031);
        ear.rotation.set(side * 0.32, Math.PI / 4, 0);
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.04, 4), p.innerEar);
        inner.position.set(0.006, -0.004, 0.006);
        ear.add(inner);
        head.add(ear);
        ears.push(ear);
        const eye = new THREE.Group();
        eye.position.set(0.042, 0.012, side * 0.022);
        const white = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 12, 8), p.eye);
        white.scale.set(0.6, 1, 1);
        eye.add(white);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 6), p.pupil);
        pupil.position.x = 0.005;
        pupil.scale.set(0.5, 1.4, 0.55);
        eye.add(pupil);
        head.add(eye);
        head.userData.eyes = [...(head.userData.eyes ?? []), eye];
    }
    head.userData.ears = ears;
    return head;
}

// Rabo em segmentos encadeados: cada um gira em relação ao anterior.
function makeTail(material, count = 6, length = 0.03) {
    const root = new THREE.Group();
    const joints = [];
    let parent = root;
    for (let i = 0; i < count; i += 1) {
        const joint = new THREE.Group();
        const r = 0.012 - i * 0.0008;
        const piece = shadows(new THREE.Mesh(new THREE.CapsuleGeometry(r, length, 3, 8), material));
        piece.rotation.z = Math.PI / 2;
        piece.position.x = -length / 2;
        joint.add(piece);
        if (i > 0) joint.position.x = -length;
        parent.add(joint);
        joints.push(joint);
        parent = joint;
    }
    root.userData.joints = joints;
    return root;
}

function blinker() {
    let next = 1.5 + Math.random() * 3;
    let time = 0;
    return (dt, eyes) => {
        time += dt;
        const k = time > next ? Math.min(1, Math.max(0.08, Math.abs(1 - (time - next) * 12))) : 1;
        if (time > next + 0.17) {
            time = 0;
            next = 2 + Math.random() * 4;
        }
        eyes.forEach((e) => e.scale.set(1, k, 1));
    };
}

// Miado: levanta a cabeça e aperta os olhos por um instante.
function meower(head) {
    let left = 0;
    return {
        start: () => {
            left = 1;
        },
        update: (dt, still) => {
            left = Math.max(0, left - dt / 0.9);
            const k = still ? 0 : Math.sin(Math.PI * left);
            head.rotation.z = k * 0.4;
            head.rotation.x = Math.sin(left * Math.PI * 4) * k * 0.12;
            head.userData.eyes.forEach((e) => {
                e.scale.y *= 1 - k * 0.75;
            });
        },
    };
}

const smooth = (u) => u * u * (3 - 2 * u);
const clamp01 = (u) => Math.min(1, Math.max(0, u));
const lerp = (a, b, u) => a + (b - a) * u;

/**
 * Gata sentada que segue um alvo com o olhar. A cena chama
 * update(dt, target, still) a cada quadro; target é um ponto do mundo.
 */
export function makeSittingCat(colors) {
    const p = makePalette(colors);
    const g = new THREE.Group();
    g.add(blob(0.07, p.fur, -0.01, 0.1, 0, 0.95, 1.35, 1));
    g.add(blob(0.04, p.chest, 0.045, 0.12, 0, 0.6, 1.5, 1.1));
    for (const side of [-1, 1]) {
        g.add(blob(0.045, p.fur, -0.03, 0.045, side * 0.042, 1.3, 1, 0.8));
        g.add(segment(new THREE.Vector3(0.045, 0.1, side * 0.024), new THREE.Vector3(0.055, 0.012, side * 0.024), 0.013, p.fur, 8));
        g.add(blob(0.016, p.chest, 0.064, 0.01, side * 0.024, 1.3, 0.6, 1));
    }
    const neck = new THREE.Group();
    neck.position.set(0.025, 0.205, 0);
    g.add(neck);
    const head = makeHead(p);
    head.position.set(0.01, 0.03, 0);
    neck.add(head);

    const tail = makeTail(p.fur, 7, 0.032);
    tail.position.set(-0.07, 0.012, -0.02);
    tail.rotation.y = Math.PI * 0.85;
    tail.rotation.z = -0.15;
    g.add(tail);

    const blink = blinker();
    const meow = meower(head);
    g.userData.meow = meow.start;
    const local = new THREE.Vector3();
    let time = 0;
    g.userData.update = (dt, target, still) => {
        time += dt;
        blink(dt, head.userData.eyes);
        meow.update(dt, still);
        g.worldToLocal(local.copy(target));
        local.sub(neck.position);
        const yaw = Math.max(-1.1, Math.min(1.1, Math.atan2(-local.z, local.x)));
        const pitch = Math.max(-0.5, Math.min(0.6, Math.atan2(local.y, Math.hypot(local.x, local.z))));
        const k = still ? 1 : 1 - Math.exp(-dt * 6);
        neck.rotation.y += (yaw - neck.rotation.y) * k;
        neck.rotation.z += (pitch - neck.rotation.z) * k;
        neck.rotation.x = still ? 0 : Math.sin(time * 0.7) * 0.08;
        if (!still) {
            tail.userData.joints.forEach((j, i) => {
                j.rotation.y = i > 2 ? Math.sin(time * 2.2 - i * 0.6) * 0.18 : 0.25;
            });
            head.userData.ears[0].rotation.x = -0.35 + Math.max(0, Math.sin(time * 1.3) - 0.97) * 8;
        }
    };
    return g;
}

/**
 * Gata que pula na mesa, anda um pouco e se deita. A cena chama
 * update(dt, target, still) a cada quadro; com still, já começa deitada.
 */
export function makeLyingCat(colors, { start, landing, via = [], rest, restHeading, surface = () => 0 }) {
    const p = makePalette(colors);
    const g = new THREE.Group();
    g.scale.setScalar(0.85);
    const body = new THREE.Group();
    g.add(body);
    body.add(blob(0.07, p.fur, 0, 0, 0, 1.65, 0.95, 1));
    body.add(blob(0.045, p.chest, 0.06, -0.02, 0, 1, 1, 1.15));

    const legs = [];
    for (const [x, side] of [[0.08, -1], [0.08, 1], [-0.08, -1], [-0.08, 1]]) {
        const hip = new THREE.Group();
        hip.position.set(x, -0.03, side * 0.035);
        const leg = segment(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.085, 0), 0.016, p.fur, 8);
        hip.add(leg);
        hip.add(blob(0.017, p.chest, 0.008, -0.085, 0, 1.4, 0.6, 1));
        body.add(hip);
        legs.push(hip);
    }
    const neck = new THREE.Group();
    neck.position.set(0.12, 0.05, 0);
    body.add(neck);
    const head = makeHead(p);
    head.position.set(0.015, 0.02, 0);
    neck.add(head);
    const tail = makeTail(p.fur, 7, 0.032);
    tail.position.set(-0.11, 0.02, 0);
    body.add(tail);

    const blink = blinker();
    const meow = meower(head);
    g.userData.meow = meow.start;
    const local = new THREE.Vector3();
    const pos = new THREE.Vector3();
    const prev = new THREE.Vector3();
    const startV = new THREE.Vector3(...start);
    const landV = new THREE.Vector3(...landing);
    const restV = new THREE.Vector3(...rest);
    const path = new THREE.CatmullRomCurve3([landV, ...via.map((p) => new THREE.Vector3(...p)), restV]);
    const pathLength = path.getLength();
    const angleTo = (from, to) => Math.atan2(-(to.z - from.z), to.x - from.x);
    const near = (a, ref) => a + Math.round((ref - a) / (Math.PI * 2)) * Math.PI * 2;

    // tempos da chegada, em segundos
    const tJump = 1.1;
    const tWalk = tJump + 0.6;
    const tLie = tWalk + Math.max(1.8, pathLength / 0.11);
    const done = tLie + 1.8;

    const state = { heading: angleTo(startV, landV), phase: 0, stride: 0, squash: 0, hind: 0, front: 0, stretch: 0 };
    let time = -3; // espera antes de aparecer

    const pose = () => {
        const lie = (state.hind + state.front) / 2;
        body.position.y = lerp(0.115, 0.062, lie) - state.squash * 0.02;
        legs.forEach((hip, i) => {
            const front = i < 2;
            const fold = front ? state.front : state.hind;
            const swing = Math.sin(state.phase + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * state.stride;
            const reach = state.stretch * (front ? 0.9 : -0.9);
            hip.rotation.z = lerp(swing + reach, front ? 1.5 : 1.55, fold);
            hip.scale.y = lerp(1, front ? 0.45 : 0.3, fold);
        });
        // a traseira desce antes da frente
        body.rotation.z = state.stretch * 0.3 + (state.front - state.hind) * 0.25;
    };

    g.userData.update = (dt, target, still) => {
        if (still) time = 99;
        time += dt;
        blink(dt, head.userData.eyes);
        meow.update(dt, still);
        g.visible = time > 0;
        prev.copy(pos);
        let heading = state.heading;
        let stride = 0;
        let stretch = 0;
        let hind = 0;
        let front = 0;
        if (time <= tJump) {
            const u = clamp01(time / tJump);
            const e = 1 - (1 - u) * (1 - u);
            pos.lerpVectors(startV, landV, e);
            pos.y = lerp(startV.y, landV.y, u) + Math.sin(u * Math.PI) * 0.22 * (1 - u * 0.4);
            stretch = Math.sin(u * Math.PI);
            heading = angleTo(startV, landV);
            if (u > 0.92) state.squash = 1;
        } else if (time <= tLie) {
            const u = clamp01((time - tWalk) / (tLie - tWalk));
            const e = smooth(u);
            path.getPointAt(e, pos);
            pos.y += surface(pos.x, pos.z);
            const ahead = path.getPointAt(Math.min(1, e + 0.05));
            if (u < 1 && ahead.distanceToSquared(pos) > 1e-8) heading = angleTo(pos, ahead);
            stride = time > tWalk ? Math.sin(Math.PI * u) ** 0.5 : 0;
        } else {
            const u = clamp01((time - tLie) / (done - tLie));
            pos.copy(restV);
            heading = restHeading;
            hind = smooth(clamp01(u / 0.65));
            front = smooth(clamp01((u - 0.3) / 0.7));
        }
        // amortece as transições entre as fases
        const k = still ? 1 : 1 - Math.exp(-dt * 9);
        state.heading += (near(heading, state.heading) - state.heading) * (still ? 1 : 1 - Math.exp(-dt * 6));
        state.stride += (stride - state.stride) * k;
        state.stretch += (stretch - state.stretch) * (still ? 1 : 1 - Math.exp(-dt * 14));
        state.hind += (hind - state.hind) * k;
        state.front += (front - state.front) * k;
        state.squash *= still ? 0 : Math.exp(-dt * 8);
        state.phase += (prev.distanceTo(pos) / 0.085) * Math.PI;
        if (still) {
            state.heading = restHeading;
            state.hind = state.front = 1;
        }
        g.position.copy(pos);
        g.rotation.y = state.heading;
        pose();

        const lie = (state.hind + state.front) / 2;
        body.scale.set(1 + state.squash * 0.06, (1 - state.squash * 0.1) * (1 + Math.sin(time * 2.4) * 0.03 * lie), 1);
        tail.userData.joints.forEach((j, i) => {
            const sway = i > 3 ? Math.sin(time * 1.6 - i) * 0.25 : Math.sin(time * 3 - i) * 0.08 * (1 - lie);
            j.rotation.y = lie * 0.42 + sway;
            j.rotation.z = i === 0 ? lerp(-1.1, 0.45, lie) : lerp(0.17, 0, lie);
        });
        g.worldToLocal(local.copy(target));
        local.sub(neck.position).sub(body.position);
        const look = smooth(clamp01((lie - 0.4) / 0.6));
        const yaw = Math.max(-1.3, Math.min(1.3, Math.atan2(-local.z, local.x))) * look;
        const kk = still ? 1 : 1 - Math.exp(-dt * 3);
        neck.rotation.y += (yaw - neck.rotation.y) * kk;
        neck.rotation.z += (lerp(-state.stretch * 0.3, 0.15, look) - neck.rotation.z) * kk;
    };
    return g;
}
