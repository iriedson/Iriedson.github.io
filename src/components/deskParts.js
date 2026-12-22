import * as THREE from 'three';
import foto from '../assets/foto.jpeg';
import { makeLyingCat, makeSittingCat } from './deskCats';
import {
    box, canvasTexture, FONT, INK, makeBlockDragon, makeCerealBowl, makeComics, makeElephant,
    makeLamp, makePencil, makeShelf, makeSnakePlant, makeWateringCan, mat, PAPER, YELLOW,
} from './deskProps';
import { makeWindow } from './deskWindow';

// Partes da cena: os objetos que abrem seções, a sala, a mesa e os enfeites.

export const TOP = 0.775; // altura do tampo da mesa

// Tampa que abre girando por uma borda (pasta e caderno).
function hingedCover(w, d, material, topMaterial) {
    const pivot = new THREE.Group();
    const cover = box(w, 0.008, d, [material, material, topMaterial, material, material, material]);
    cover.position.x = w / 2;
    pivot.add(cover);
    pivot.position.x = -w / 2;
    return pivot;
}

function makeFolder(m) {
    const g = new THREE.Group();
    const w = 0.34;
    const d = 0.26;
    g.add(box(w, 0.006, d, m.yellow, 0, 0.003, 0));
    for (let i = 0; i < 4; i += 1) g.add(box(w - 0.03, 0.003, d - 0.03, m.paper, 0.004 * i, 0.008 + i * 0.003, -0.002 * i));
    const photoTex = new THREE.TextureLoader().load(foto);
    photoTex.colorSpace = THREE.SRGBColorSpace;
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.08), mat({ map: photoTex }));
    photo.rotation.x = -Math.PI / 2;
    photo.position.set(0.08, 0.022, -0.05);
    g.add(photo);
    const label = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = YELLOW;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = PAPER;
        ctx.fillRect(cw * 0.2, ch * 0.32, cw * 0.6, ch * 0.36);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 6;
        ctx.strokeRect(cw * 0.2, ch * 0.32, cw * 0.6, ch * 0.36);
        ctx.fillStyle = INK;
        ctx.font = `800 ${ch * 0.13}px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.texts.current.about, cw / 2, ch * 0.5, cw * 0.54);
    }, 512, 400);
    const cover = hingedCover(w, d, m.yellow, mat({ map: label }));
    cover.position.y = 0.024;
    g.add(cover);
    g.userData.animate = (t) => {
        cover.rotation.z = t * 2.7;
    };
    g.userData.anchor = new THREE.Vector3(0, 0.09, 0);
    return g;
}

function makeJournals(m) {
    const g = new THREE.Group();
    const colors = [m.ink, m.paper, m.yellow, m.ink];
    colors.forEach((c, i) => {
        const j = box(0.25, 0.03, 0.33, c, (i % 2) * 0.012 - 0.006, 0.015 + i * 0.031, 0);
        j.rotation.y = (i - 1.5) * 0.07;
        g.add(j);
    });
    const cover = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = YELLOW;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = INK;
        ctx.fillRect(0, ch * 0.08, cw, ch * 0.22);
        ctx.fillStyle = YELLOW;
        ctx.font = `800 ${ch * 0.11}px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.texts.current.proceedings, cw / 2, ch * 0.19, cw * 0.86);
        ctx.fillStyle = INK;
        ctx.font = `800 ${ch * 0.075}px ${FONT}`;
        ctx.fillText(m.texts.current.publications, cw / 2, ch * 0.45, cw * 0.86);
        for (let i = 0; i < 6; i += 1) ctx.fillRect(cw * 0.15, ch * (0.6 + i * 0.05), cw * (0.7 - (i % 3) * 0.12), 6);
    }, 400, 528);
    const top = box(0.25, 0.012, 0.33, [m.paper, m.paper, mat({ map: cover }), m.paper, m.paper, m.paper], 0, 0.135, 0);
    top.rotation.y = 0.12;
    g.add(top);
    g.userData.animate = (t) => {
        top.position.y = 0.135 + t * 0.06;
        top.rotation.y = 0.12 + t * 0.35;
        top.rotation.x = -t * 0.35;
    };
    g.userData.anchor = new THREE.Vector3(0, 0.2, 0);
    return g;
}

function makeComputer(m) {
    const g = new THREE.Group();
    g.add(box(0.2, 0.012, 0.14, m.ink, 0, 0.006, -0.08));
    g.add(box(0.04, 0.2, 0.03, m.ink, 0, 0.1, -0.1));
    const screen = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = YELLOW;
        ctx.fillRect(0, 0, cw, ch * 0.08);
        ctx.fillStyle = INK;
        for (let i = 0; i < 3; i += 1) {
            ctx.beginPath();
            ctx.arc(cw * (0.035 + i * 0.035), ch * 0.04, ch * 0.015, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = YELLOW;
        ctx.font = `800 ${ch * 0.3}px ${FONT}`;
        ctx.fillText('</>', cw / 2, ch * 0.47);
        ctx.fillStyle = PAPER;
        ctx.font = `700 ${ch * 0.085}px ${FONT}`;
        ctx.fillText(m.texts.current.projects, cw / 2, ch * 0.72);
    }, 800, 500);
    const screenMat = mat({ map: screen, emissive: '#ffffff', emissiveMap: screen, emissiveIntensity: 0.55, roughness: 0.3 });
    const monitor = box(0.62, 0.39, 0.035, [m.ink, m.ink, m.ink, m.ink, screenMat, m.ink], 0, 0.36, -0.1);
    monitor.rotation.x = -0.06;
    g.add(monitor);
    const keys = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = '#1d1d1d';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#3a3a3a';
        for (let r = 0; r < 5; r += 1) {
            for (let c = 0; c < 15; c += 1) ctx.fillRect(8 + c * 33.5, 8 + r * 30, 28, 25);
        }
        ctx.fillStyle = YELLOW;
        ctx.fillRect(8 + 5 * 33.5, 8 + 4 * 30, 28 * 6, 25);
    }, 512, 160);
    g.add(box(0.44, 0.018, 0.14, [m.ink, m.ink, mat({ map: keys }), m.ink, m.ink, m.ink], 0, 0.009, 0.2));
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), m.ink);
    mouse.scale.set(1, 0.45, 1.5);
    mouse.position.set(0.32, 0.012, 0.2);
    mouse.castShadow = true;
    g.add(mouse);
    g.userData.animate = (t) => {
        screenMat.emissiveIntensity = 0.55 + t * 0.6;
    };
    g.userData.anchor = new THREE.Vector3(0, 0.57, -0.1);
    return g;
}

function makeNotebook(m) {
    const g = new THREE.Group();
    const w = 0.22;
    const d = 0.29;
    const pages = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = PAPER;
        ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = 'rgba(80, 120, 200, 0.35)';
        ctx.lineWidth = 3;
        for (let y = ch * 0.12; y < ch; y += ch * 0.06) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(cw, y);
            ctx.stroke();
        }
        ctx.fillStyle = INK;
        ctx.font = `800 ${ch * 0.07}px ${FONT}`;
        ctx.fillText('blog', cw * 0.1, ch * 0.16);
        ctx.font = `600 ${ch * 0.045}px ${FONT}`;
        ctx.fillText(m.texts.current.soon, cw * 0.1, ch * 0.28);
    }, 360, 480);
    g.add(box(w + 0.008, 0.005, d + 0.008, m.ink, 0, 0.0025, 0));
    g.add(box(0.008, 0.026, d + 0.008, m.ink, -w / 2 - 0.002, 0.013, 0));
    g.add(box(w - 0.006, 0.016, d - 0.008, [m.paper, m.paper, mat({ map: pages }), m.paper, m.paper, m.paper], -0.002, 0.013, 0));
    const coverTex = canvasTexture((ctx, cw, ch) => {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = YELLOW;
        ctx.fillRect(cw * 0.78, 0, cw * 0.06, ch);
        ctx.fillStyle = PAPER;
        ctx.fillRect(cw * 0.15, ch * 0.18, cw * 0.5, ch * 0.16);
        ctx.fillStyle = INK;
        ctx.font = `800 ${ch * 0.09}px ${FONT}`;
        ctx.textBaseline = 'middle';
        ctx.fillText('Blog', cw * 0.2, ch * 0.265);
    }, 360, 480);
    const cover = hingedCover(w + 0.008, d + 0.008, m.ink, mat({ map: coverTex }));
    cover.position.y = 0.025;
    g.add(cover);
    g.userData.animate = (t) => {
        cover.rotation.z = t * 2.9;
    };
    g.userData.anchor = new THREE.Vector3(0, 0.09, 0);
    return g;
}

// Objetos clicáveis, na ordem das seções em `pages`.
export function makeItems(m) {
    return [
        [makeFolder(m), [-0.5, TOP, 0.12], 0.22],
        [makeJournals(m), [-0.62, TOP, -0.33], -0.1],
        [makeComputer(m), [0.02, TOP, -0.38], 0],
        [makeNotebook(m), [0.52, TOP, 0.14], -0.35],
    ].map(([obj, position, angle]) => {
        obj.position.set(...position);
        obj.rotation.y = angle;
        return obj;
    });
}

/**
 * Enfeite que reage ao clique. `play(p)` anima de 0 a 1 e termina como
 * começou; `start` roda uma vez por clique; `key` escolhe a fala do balão,
 * que sai de `anchor`; `grow` é quanto ele cresce com o mouse em cima.
 */
function decoration(obj, { key = null, anchor = [0, 0.1, 0], duration = 0.8, grow = 0.04, start, play }) {
    return { obj, key, anchor: new THREE.Vector3(...anchor), duration, grow, start, play, scale: obj.scale.x, hover: 0, p: 1 };
}

const wave = (p) => Math.sin(Math.PI * p);
// vai de 0 a 1, suave, enquanto p passa de `from` a `to`
const span = (p, from, to) => THREE.MathUtils.smoothstep(p, from, to);

export function buildRoom(scene, m) {
    const floorTex = canvasTexture((ctx, w, h) => {
        for (let i = 0; i < 8; i += 1) {
            ctx.fillStyle = i % 2 ? '#3a332b' : '#332d26';
            ctx.fillRect(0, (i * h) / 8, w, h / 8 - 3);
            ctx.fillStyle = '#1d1915';
            ctx.fillRect((i * 211) % w, (i * h) / 8, 3, h / 8);
        }
    }, 512, 512);
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(4, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), mat({ map: floorTex, roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallMat = mat({ color: YELLOW, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), wallMat);
    back.position.set(0, 2.5, -0.9);
    back.receiveShadow = true;
    scene.add(back);
    scene.add(box(12, 0.12, 0.02, m.ink, 0, 0.06, -0.89));

    const shelf = new THREE.Group();
    shelf.add(makeShelf(0.76, m));
    const comics = makeComics();
    comics.position.set(-0.32, 0.0125, 0);
    const elephant = makeElephant();
    elephant.position.set(0.07, 0.0125, 0.01);
    elephant.rotation.y = -0.9;
    const dragon = makeBlockDragon();
    dragon.position.set(0.23, 0.0125, 0.03);
    dragon.rotation.y = -0.55;
    shelf.add(comics, elephant, dragon);
    scene.add(shelf);
    const view = makeWindow();
    scene.add(view);

    // o livro inclinado tomba no elefante, que esbarra no Dragonite, e os dois
    // viram um para o outro
    const { lean } = comics.userData;
    const poseOf = ({ position, rotation }) => ({ x: position.x, y: position.y, turn: rotation.y });
    const rest = { lean: lean.rotation.z, elephant: poseOf(elephant), dragon: poseOf(dragon) };
    const jolt = (p, from, to) => wave(THREE.MathUtils.clamp((p - from) / (to - from), 0, 1));
    const bump = (p) => {
        const back = span(p, 0.88, 1);
        const stare = span(p, 0.32, 0.43) - span(p, 0.82, 0.93);
        lean.rotation.z = rest.lean - (span(p, 0, 0.09) ** 2 - span(p, 0.15, 0.3)) * 0.5;
        elephant.position.x = rest.elephant.x + span(p, 0.075, 0.14) * 0.045 - span(p, 0.25, 0.36) * 0.025 - back * 0.02;
        elephant.rotation.z = -jolt(p, 0.075, 0.24) * 0.18;
        elephant.rotation.y = rest.elephant.turn + stare * 0.55;
        dragon.position.x = rest.dragon.x + (span(p, 0.1, 0.17) - back) * 0.065;
        dragon.position.y = rest.dragon.y + jolt(p, 0.1, 0.22) * 0.02;
        dragon.rotation.z = -jolt(p, 0.1, 0.26) * 0.2;
        dragon.rotation.y = rest.dragon.turn - stare * 2.1;
    };
    const decor = [
        decoration(shelf, { duration: 4, grow: 0, play: bump }),
        decoration(view, { grow: 0, start: view.userData.toggle }),
    ];
    return { shelf, view, decor };
}

export function buildDesk(scene, m) {
    const wood = canvasTexture((ctx, w, h) => {
        ctx.fillStyle = '#b8864f';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 60; i += 1) {
            ctx.fillStyle = `rgba(${i % 2 ? '90,55,25' : '230,190,140'}, 0.16)`;
            ctx.fillRect(0, (i * h) / 60 + Math.sin(i) * 3, w, 2 + (i % 3));
        }
    }, 512, 256);
    const top = box(1.9, 0.045, 0.95, mat({ map: wood, roughness: 0.6 }), 0, TOP - 0.0225, -0.15);
    scene.add(top);
    for (const [x, z] of [[-0.9, -0.58], [0.9, -0.58], [-0.9, 0.28], [0.9, 0.28]]) {
        scene.add(box(0.05, TOP - 0.045, 0.05, m.ink, x, (TOP - 0.045) / 2, z));
    }
}

export function buildDecor(scene, m) {
    const place = (obj, x, z, ry = 0) => {
        obj.position.set(x, TOP, z);
        obj.rotation.y = ry;
        scene.add(obj);
        return obj;
    };
    const lamp = place(makeLamp(m), 0.86, -0.52, 0.6);
    const plant = place(makeSnakePlant(), -0.86, -0.52);
    const bowl = place(makeCerealBowl(m), 0.4, -0.08, 0.4);
    const pencil = place(makePencil(), 0.7, 0.24, 0.25);
    pencil.position.y += 0.0055;

    // regador e gotas só aparecem enquanto a planta é regada
    const can = makeWateringCan(m);
    const water = new THREE.Group();
    const dropGeo = new THREE.SphereGeometry(0.0055, 8, 6);
    const dropMat = mat({ color: '#7cc8ee', roughness: 0.2 });
    for (let i = 0; i < 16; i += 1) water.add(new THREE.Mesh(dropGeo, dropMat));
    can.visible = water.visible = false;
    const over = new THREE.Vector3();
    scene.add(can, water);

    const watcher = place(
        makeSittingCat({ fur: '#18181a', chest: '#f4f1ea', eyes: '#f2b51e', nose: '#2a2a2a', blaze: true }),
        0.45, -0.47, -Math.PI / 2 + 0.25,
    );
    const notebook = { x: 0.52, z: 0.14, angle: -0.35, hw: 0.12, hd: 0.155, top: 0.034 };
    // altura da agenda sob a gata, para ela passar por cima
    const overNotebook = (x, z) => {
        const dx = x - notebook.x;
        const dz = z - notebook.z;
        const c = Math.cos(notebook.angle);
        const sn = Math.sin(notebook.angle);
        const lx = Math.abs(dx * c - dz * sn);
        const lz = Math.abs(dx * sn + dz * c);
        const edge = Math.min(notebook.hw - lx, notebook.hd - lz);
        return notebook.top * Math.min(1, Math.max(0, (edge + 0.03) / 0.06));
    };
    const napper = makeLyingCat(
        { fur: '#8f7a5c', stripes: '#54473a', chest: '#f6f3ec', eyes: '#f0b42a', blaze: true },
        {
            start: [1.28, TOP - 0.45, 0.02],
            landing: [0.86, TOP, 0.02],
            via: [[0.62, TOP, 0.1], [0.4, TOP, 0.16], [0.18, TOP, 0.15]],
            rest: [0.02, TOP, 0.13],
            restHeading: Math.PI + 0.35,
            surface: overNotebook,
        },
    );
    scene.add(napper);

    const { leaves } = plant.userData;
    const { spoon, bite } = bowl.userData;
    const spoonAt = spoon.position.clone();
    const spoonTilt = spoon.rotation.z;
    const decor = [
        decoration(watcher, { key: 'acai', anchor: [0, 0.31, 0], start: watcher.userData.meow }),
        decoration(napper, { key: 'pitaya', anchor: [0, 0.24, 0], start: napper.userData.meow }),
        decoration(lamp, { start: lamp.userData.toggle }),
        decoration(plant, {
            duration: 3.8,
            // o regador vem de quem está na frente da mesa e volta para lá
            play: (p) => {
                const near = span(p, 0, 0.3) - span(p, 0.78, 1);
                const tilt = span(p, 0.28, 0.4) - span(p, 0.7, 0.8);
                const { x, y, z } = plant.position;
                can.visible = p < 1;
                m.camera.localToWorld(can.position.set(-0.12, -0.5, -0.6));
                can.position.lerp(over.set(x + 0.125, y + 0.5, z + 0.13), near);
                can.rotation.set(0, -0.7, tilt * 0.62);
                water.visible = p > 0.37 && p < 0.76;
                water.children.forEach((drop, i) => {
                    const fall = (p * 7 + i / 16) % 1;
                    drop.position.set(x + 0.02 - fall * 0.03 + ((i * 7) % 5 - 2) * 0.012, y + 0.49 - fall ** 1.6 * 0.36, z + 0.04 + ((i * 3) % 4 - 1.5) * 0.012);
                });
                const wet = span(p, 0.4, 0.55) - span(p, 0.78, 1);
                leaves.forEach((leaf, i) => {
                    leaf.rotation.z = Math.sin(p * Math.PI * 14 + i) * wet * 0.07;
                    leaf.scale.y = 1 + wet * 0.07;
                });
            },
        }),
        decoration(bowl, {
            duration: 2,
            // a colher sobe cheia, na direção de quem visita, e volta vazia
            play: (p) => {
                const up = span(p, 0.08, 0.4) - span(p, 0.7, 1);
                spoon.position.set(spoonAt.x, spoonAt.y + up * 0.09, spoonAt.z + up * 0.07);
                spoon.rotation.z = spoonTilt - up * 0.4;
                bite.visible = p > 0.08 && p < 0.55;
            },
        }),
        decoration(pencil, {
            duration: 1.6,
            // rola um pouco para a frente e volta
            play: (p) => {
                const roll = (span(p, 0, 0.45) - span(p, 0.5, 1)) * 0.045;
                const turn = pencil.rotation.y;
                pencil.position.set(0.7 + Math.sin(turn) * roll, pencil.position.y, 0.24 + Math.cos(turn) * roll);
                pencil.children[0].rotation.x = roll / 0.0055;
            },
        }),
    ];
    return { cats: [watcher, napper], lamp, decor };
}
