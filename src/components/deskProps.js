import * as THREE from 'three';

// Utilidades e enfeites da cena da mesa. As partes que se mexem ao clicar
// ficam em userData.

export const YELLOW = '#ffd54f';
export const INK = '#121212';
export const PAPER = '#fffbea';
const WOOD = '#c99a5e';
export const FONT = '"Recursive Variable", system-ui, sans-serif';

// Textura desenhada em canvas; userData.redraw refaz o desenho quando a fonte
// carrega ou o idioma muda.
export function canvasTexture(draw, width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    draw(ctx, width, height);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.userData.redraw = () => {
        ctx.clearRect(0, 0, width, height);
        draw(ctx, width, height);
        texture.needsUpdate = true;
    };
    return texture;
}

export const mat = (options) => new THREE.MeshStandardMaterial({ roughness: 0.75, ...options });

export function shadows(mesh) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
}

export function box(w, h, d, material, x = 0, y = 0, z = 0) {
    const mesh = shadows(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material));
    mesh.position.set(x, y, z);
    return mesh;
}

function ball(r, material, x, y, z, detail = 1) {
    const mesh = shadows(new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), material));
    mesh.position.set(x, y, z);
    return mesh;
}

// Cilindro ligando dois pontos.
export function segment(a, b, radius, material, radial = 10) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const mesh = shadows(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, dir.length(), radial), material));
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return mesh;
}

const v = (x, y, z) => new THREE.Vector3(x, y, z);

export function makePencil() {
    const g = new THREE.Group();
    const len = 0.15;
    const r = 0.0055;
    const body = shadows(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6), mat({ color: YELLOW, flatShading: true })));
    g.add(body);
    const tip = shadows(new THREE.Mesh(new THREE.ConeGeometry(r, 0.022, 6), mat({ color: '#e8c99a', flatShading: true })));
    tip.position.y = len / 2 + 0.011;
    g.add(tip);
    const lead = new THREE.Mesh(new THREE.ConeGeometry(r * 0.35, 0.008, 6), mat({ color: '#2b2b2b' }));
    lead.position.y = len / 2 + 0.019;
    g.add(lead);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.05, 0.01, 10), mat({ color: '#b9b9b9', metalness: 0.8, roughness: 0.3 }));
    band.position.y = -len / 2 - 0.005;
    g.add(band);
    const eraser = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.012, 10), mat({ color: '#f08fa0' }));
    eraser.position.y = -len / 2 - 0.016;
    g.add(eraser);
    g.rotation.z = Math.PI / 2;
    const holder = new THREE.Group();
    holder.add(g);
    holder.position.y = r;
    return holder;
}

export function makeLamp(m) {
    const g = new THREE.Group();
    const p0 = v(0, 0.035, 0);
    const p1 = v(-0.07, 0.4, 0);
    const p2 = v(-0.34, 0.47, 0);
    const base = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.03, 24), m.ink));
    base.position.y = 0.015;
    g.add(base);
    g.add(segment(p0, p1, 0.011, m.ink));
    g.add(segment(p1, p2, 0.011, m.ink));
    for (const p of [p0, p1, p2]) g.add(ball(0.019, m.ink, p.x, p.y, p.z));
    const shade = shadows(new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.085, 0.12, 20, 1, true),
        mat({ color: YELLOW, side: THREE.DoubleSide, emissive: '#ffb347', emissiveIntensity: 0 }),
    ));
    shade.position.set(p2.x - 0.04, p2.y - 0.07, 0);
    shade.rotation.z = 0.5;
    g.add(shade);
    g.add(segment(p2, v(p2.x - 0.069, p2.y - 0.017, 0), 0.011, m.ink));
    const cap = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.022, 20), m.ink));
    cap.position.y = 0.06;
    shade.add(cap);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), mat({ color: '#fff4cf', emissive: '#ffe08a', emissiveIntensity: 0 }));
    shade.add(bulb);
    const light = new THREE.PointLight('#ffd27a', 0, 2.4, 1.6);
    light.position.y = -0.04;
    shade.add(light);
    // a luz sobe e desce aos poucos; update devolve o quanto está acesa
    let on = false;
    let level = 0;
    g.userData.toggle = () => {
        on = !on;
    };
    g.userData.update = (dt, still) => {
        level += ((on ? 1 : 0) - level) * (still ? 1 : 1 - Math.exp(-dt * 5));
        light.intensity = level * 0.5;
        bulb.material.emissiveIntensity = level * 1.4;
        shade.material.emissiveIntensity = level * 0.22;
        return level;
    };
    return g;
}

export function makeSnakePlant() {
    const g = new THREE.Group();
    const pot = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.12, 14), mat({ color: '#7fcf6a', roughness: 0.5 })));
    pot.position.y = 0.06;
    g.add(pot);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.07, 14), mat({ color: '#5a3d24' }));
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.115;
    g.add(soil);
    const leafMat = mat({ color: '#3f7a3a', flatShading: true, side: THREE.DoubleSide });
    const edgeMat = mat({ color: '#b9c96a', flatShading: true, side: THREE.DoubleSide });
    g.userData.leaves = [];
    for (let i = 0; i < 9; i += 1) {
        const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.3;
        const h = 0.22 + (i % 3) * 0.06;
        const geo = new THREE.ConeGeometry(0.02, h, 4);
        geo.translate(0, h / 2, 0);
        const leaf = shadows(new THREE.Mesh(geo, i % 4 === 0 ? edgeMat : leafMat));
        leaf.scale.set(1, 1, 0.35);
        leaf.position.x = 0.022;
        leaf.rotation.z = -(0.03 + (i % 3) * 0.03);
        const holder = new THREE.Group();
        holder.position.y = 0.105;
        holder.rotation.y = a;
        holder.add(leaf);
        g.userData.leaves.push(holder);
        g.add(holder);
    }
    // as folhas são finas demais para acertar com o mouse
    const hitArea = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.3, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hitArea.position.y = 0.26;
    g.add(hitArea);
    return g;
}

// Regador com o bico para -x; rotation.z positiva derrama a água.
export function makeWateringCan(m) {
    const g = new THREE.Group();
    const metal = mat({ color: '#2e86ab', roughness: 0.4, side: THREE.DoubleSide });
    const body = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.046, 0.075, 18), metal));
    g.add(body);
    const handle = shadows(new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.006, 8, 18, Math.PI * 1.1), m.ink));
    handle.position.set(0.036, 0.008, 0);
    handle.rotation.z = -Math.PI * 0.5;
    g.add(handle);
    const tip = v(-0.115, 0.05, 0);
    g.add(segment(v(-0.035, -0.022, 0), tip, 0.008, metal));
    const rose = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.008, 0.02, 14), m.yellow));
    rose.position.copy(tip);
    rose.rotation.z = Math.PI * 0.27;
    g.add(rose);
    return g;
}

export function makeCerealBowl(m) {
    const g = new THREE.Group();
    const profile = [];
    for (let i = 0; i <= 10; i += 1) {
        const a = (i / 10) * (Math.PI / 2);
        profile.push(new THREE.Vector2(0.03 + Math.sin(a) * 0.045, 0.055 - Math.cos(a) * 0.055));
    }
    const bowl = shadows(new THREE.Mesh(new THREE.LatheGeometry(profile, 28), mat({ color: YELLOW, side: THREE.DoubleSide, roughness: 0.45 })));
    g.add(bowl);
    const foot = shadows(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.008, 20), m.ink));
    foot.position.y = 0.004;
    g.add(foot);
    const milk = new THREE.Mesh(new THREE.CircleGeometry(0.068, 24), mat({ color: '#fbf7ee', roughness: 0.35 }));
    milk.rotation.x = -Math.PI / 2;
    milk.position.y = 0.047;
    g.add(milk);
    const colors = ['#e4572e', '#f2a541', '#7fb069', '#a23b72', '#f6dfae'];
    for (let i = 0; i < 16; i += 1) {
        const a = i * 2.4;
        const r = 0.012 + ((i * 37) % 50) / 1000;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.006, 0.0032, 6, 10), mat({ color: colors[i % colors.length] }));
        ring.position.set(Math.cos(a) * r, 0.049, Math.sin(a) * r);
        ring.rotation.set(-Math.PI / 2 + ((i % 3) - 1) * 0.3, 0, a);
        g.add(ring);
    }
    const spoon = new THREE.Group();
    const handle = box(0.11, 0.004, 0.012, mat({ color: '#c9c9c9', metalness: 0.9, roughness: 0.25 }), 0.055, 0, 0);
    spoon.add(handle);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 8), handle.material);
    head.scale.set(1.3, 0.35, 1);
    spoon.add(head);
    const bite = new THREE.Group();
    for (let i = 0; i < 3; i += 1) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.006, 0.0032, 6, 10), mat({ color: colors[i] }));
        ring.position.set((i - 1) * 0.011, 0.006 + (i % 2) * 0.003, (i % 2) * 0.006 - 0.003);
        ring.rotation.x = -Math.PI / 2 + (i - 1) * 0.3;
        bite.add(ring);
    }
    bite.visible = false;
    spoon.add(bite);
    g.userData.bite = bite;
    spoon.position.set(0, 0.044, 0.01);
    spoon.rotation.z = 0.5;
    spoon.rotation.y = -0.4;
    g.add(spoon);
    g.userData.spoon = spoon;
    return g;
}

export function makeShelf(width, m) {
    const g = new THREE.Group();
    g.add(box(width, 0.025, 0.2, mat({ color: WOOD, roughness: 0.6 }), 0, 0, 0));
    for (const x of [-width / 2 + 0.08, width / 2 - 0.08]) {
        g.add(box(0.015, 0.09, 0.015, m.ink, x, -0.055, -0.09));
        g.add(box(0.015, 0.015, 0.16, m.ink, x, -0.02, -0.02));
    }
    return g;
}

export function makeComics() {
    const g = new THREE.Group();
    const spines = ['#e4572e', YELLOW, '#2e86ab', INK, '#f2a541', '#7fb069', '#e4572e', PAPER];
    let x = 0;
    spines.forEach((color, i) => {
        const h = 0.2 + ((i * 7) % 5) * 0.012;
        const t = 0.022 + (i % 3) * 0.006;
        const book = box(t, h, 0.15, mat({ color, roughness: 0.8 }), x + t / 2, h / 2, 0);
        g.add(book);
        x += t + 0.002;
    });
    const lean = new THREE.Group();
    lean.position.x = x + 0.064;
    lean.rotation.z = 0.3;
    lean.add(box(0.024, 0.21, 0.15, mat({ color: '#2e86ab' }), 0.012, 0.105, 0));
    g.add(lean);
    g.userData.lean = lean;
    return g;
}

export function makeElephant() {
    const skin = mat({ color: '#2b2a2e', flatShading: true, roughness: 0.7 });
    const inner = mat({ color: '#6b5a60', flatShading: true, roughness: 0.8 });
    const tusk = mat({ color: PAPER, roughness: 0.4 });
    const g = new THREE.Group();
    const body = ball(0.052, skin, 0, 0.075, 0, 2);
    body.scale.set(1.3, 1, 0.95);
    g.add(body);
    g.add(ball(0.038, skin, 0.07, 0.105, 0, 2));
    for (const side of [-1, 1]) {
        const ear = new THREE.Group();
        ear.position.set(0.058, 0.11, side * 0.035);
        ear.rotation.y = side * 0.55;
        const flap = ball(0.036, skin, 0, 0, side * 0.006, 1);
        flap.scale.set(0.95, 1.15, 0.22);
        ear.add(flap);
        const lining = ball(0.028, inner, 0.004, -0.002, side * 0.012, 1);
        lining.scale.set(0.85, 1.05, 0.12);
        ear.add(lining);
        g.add(ear);
        const t = segment(v(0.092, 0.088, side * 0.016), v(0.112, 0.072, side * 0.022), 0.0045, tusk, 6);
        g.add(t);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), mat({ color: PAPER }));
        eye.position.set(0.095, 0.118, side * 0.022);
        g.add(eye);
    }
    const trunk = [v(0.1, 0.1, 0), v(0.122, 0.075, 0), v(0.128, 0.045, 0), v(0.142, 0.026, 0)];
    for (let i = 0; i < trunk.length - 1; i += 1) g.add(segment(trunk[i], trunk[i + 1], 0.013 - i * 0.002, skin, 8));
    for (const [x, z] of [[-0.04, -0.026], [-0.04, 0.026], [0.038, -0.026], [0.038, 0.026]]) {
        g.add(segment(v(x, 0.05, z), v(x, 0.004, z), 0.015, skin, 8));
    }
    g.add(segment(v(-0.07, 0.085, 0), v(-0.085, 0.05, 0), 0.004, skin, 5));
    return g;
}

export function makeBlockDragon() {
    const S = 0.011; // lado de um bloco
    const yellow = mat({ color: '#d69e28', roughness: 0.35 });
    const cream = mat({ color: '#f1e2c0', roughness: 0.4 });
    const white = mat({ color: '#fbfaf5', roughness: 0.4 });
    const teal = mat({ color: '#1f8a83', roughness: 0.35 });
    const black = mat({ color: '#111', roughness: 0.2 });
    const g = new THREE.Group();
    const studGeo = new THREE.CylinderGeometry(S * 0.32, S * 0.32, S * 0.35, 10);
    // medidas e posição em blocos; studs são os pinos de cima
    const brick = (w, h, d, material, x, y, z, studs = true) => {
        const b = box(w * S, h * S, d * S, material, x * S, (y + h / 2) * S, z * S);
        g.add(b);
        if (!studs) return;
        for (let i = 0; i < Math.floor(w); i += 1) {
            for (let k = 0; k < Math.floor(d); k += 1) {
                const st = new THREE.Mesh(studGeo, material);
                st.position.set((x - w / 2 + 0.5 + i) * S, (y + h + 0.17) * S, (z - d / 2 + 0.5 + k) * S);
                g.add(st);
            }
        }
    };
    for (const z of [-1.5, 1.5]) {
        brick(3, 1, 2, white, 0.5, 0, z, false);
        brick(2, 2, 2, yellow, -0.5, 1, z, false);
    }
    brick(6, 6, 6, yellow, -0.5, 2, 0, false);
    brick(2, 5, 4, cream, 3, 2.5, 0, false);
    for (const z of [-3.5, 3.5]) brick(2, 2, 1, yellow, 1.5, 5, z, false);
    brick(6, 5, 6, yellow, 0.5, 8, 0);
    brick(3, 3, 5, yellow, 4.5, 8.5, 0);
    brick(4, 1, 4, yellow, 0, 13, 0);
    for (const z of [-1, 1]) {
        brick(1, 2, 0.4, black, 2.2, 10, z * 3.1, false);
        brick(1, 0.8, 0.4, white, 2.2, 12, z * 3.1, false);
        brick(1, 2, 1, cream, -1.5, 13, z * 1.2, false);
        brick(1, 2, 1, cream, 0.5, 14, z * 1.6, false);
        brick(2, 1, 1, cream, -0.5, 16, z * 1.6, false);
    }
    for (const z of [-1, 1]) {
        const wing = new THREE.Group();
        wing.position.set(-3.5 * S, 7 * S, z * 2.5 * S);
        wing.rotation.y = z * 0.5;
        const arm = box(4 * S, 1 * S, 1 * S, yellow, -2 * S, 2.5 * S, 0);
        arm.rotation.z = -0.35;
        wing.add(arm);
        const skin = box(2.4 * S, 2.6 * S, 0.6 * S, teal, -1.6 * S, 0.8 * S, 0);
        wing.add(skin);
        g.add(wing);
    }
    brick(2, 2, 2, yellow, -4.5, 2.5, 0, false);
    brick(2, 1.5, 1.5, yellow, -6, 2, 0, false);
    g.scale.setScalar(0.72);
    return g;
}
