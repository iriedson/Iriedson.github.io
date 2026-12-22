import * as THREE from 'three';
import { box, canvasTexture, INK, mat, PAPER } from './deskProps';
import { seasonOf } from './deskSeason';

// Janela com o céu da hora e da estação.

// [hora, cor no alto, cor no horizonte, claridade da paisagem]
const SKY = [
    [0, '#0b1030', '#24305f', 0.3],
    [4.7, '#0f1538', '#33366a', 0.32],
    [5.8, '#4a5a9a', '#f7a56b', 0.6],
    [7.3, '#5aa9e0', '#fbe3b5', 0.9],
    [9.5, '#3f9be6', '#c4e8fb', 1],
    [15.5, '#3f9be6', '#c4e8fb', 1],
    [16.9, '#4d86c9', '#fbd08a', 0.92],
    [17.8, '#4b3f85', '#f2734e', 0.65],
    [19, '#171c48', '#4a4076', 0.38],
    [20.3, '#0b1030', '#24305f', 0.3],
    [24, '#0b1030', '#24305f', 0.3],
];
const SUNRISE = 5.4;
const SUNSET = 18.3;

const SEASONS = {
    spring: { hills: ['#8fca6b', '#6fb255'], crown: ['#f3a9c4', '#f7c3d6'], fall: ['#f7c3d6', '#ffffff'] },
    summer: { hills: ['#6dbb52', '#4b9c40'], crown: ['#3f8f3a', '#58a94a'], fall: [] },
    autumn: { hills: ['#cfae5a', '#b18a3e'], crown: ['#d9622b', '#eb8f34'], fall: ['#d9622b', '#eb8f34', '#c9402a'] },
    winter: { hills: ['#e6eef5', '#cfdde9'], crown: [], fall: ['#ffffff'] },
};

const a = new THREE.Color();
const b = new THREE.Color();
const mix = (from, to, u) => a.set(from).lerp(b.set(to), u).getStyle();
const shade = (color, light) => mix('#0d1330', color, light);

function skyAt(hour) {
    const i = Math.max(1, SKY.findIndex(([h]) => h > hour));
    const [h0, top0, low0, l0] = SKY[i - 1];
    const [h1, top1, low1, l1] = SKY[i];
    const u = (hour - h0) / (h1 - h0);
    return { top: mix(top0, top1, u), low: mix(low0, low1, u), light: l0 + (l1 - l0) * u };
}

function disc(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}

function drawLandscape(ctx, w, h, time) {
    const date = new Date();
    const hour = date.getHours() + date.getMinutes() / 60;
    const season = seasonOf(date);
    const { hills, crown, fall } = SEASONS[season];
    const { top, low, light } = skyAt(hour);
    const horizon = h * 0.78;

    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, top);
    sky.addColorStop(1, low);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const night = Math.max(0, Math.min(1, (0.6 - light) / 0.25));
    for (let i = 0; i < 40 && night > 0; i += 1) {
        ctx.globalAlpha = night * (0.55 + 0.4 * Math.sin(time * 1.5 + i * 2.1));
        disc(ctx, (i * 97.3) % w, (i * 53.7) % (horizon * 0.9), 0.8 + (i % 3) * 0.5, '#fff8dc');
    }
    ctx.globalAlpha = 1;

    // sol e lua cruzam a janela da esquerda para a direita
    const day = hour >= SUNRISE && hour < SUNSET;
    const u = day
        ? (hour - SUNRISE) / (SUNSET - SUNRISE)
        : ((hour - SUNSET + 24) % 24) / (24 - SUNSET + SUNRISE);
    const x = w * (0.08 + 0.84 * u);
    const y = horizon - Math.sin(Math.PI * u) * h * 0.56;
    if (day) {
        const glow = ctx.createRadialGradient(x, y, 8, x, y, 70);
        glow.addColorStop(0, 'rgba(255, 240, 180, 0.75)');
        glow.addColorStop(1, 'rgba(255, 240, 180, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        disc(ctx, x, y, 21, mix('#ff9d4d', '#fff0a8', Math.min(1, Math.sin(Math.PI * u) * 2)));
    } else {
        disc(ctx, x, y, 17, '#f4efd8');
        disc(ctx, x - 5, y - 4, 4, '#ddd6ba');
        disc(ctx, x + 6, y + 5, 3, '#ddd6ba');
    }

    // nuvens, que dão a volta na janela
    const cloud = shade('#ffffff', Math.min(1, light + 0.05));
    ctx.globalAlpha = 0.35 + light * 0.5;
    for (let i = 0; i < 3; i += 1) {
        const cx = ((i * 0.43 * w + time * (3 + i)) % (w + 120)) - 60;
        const cy = h * (0.16 + i * 0.14);
        [[-22, 4, 12], [-6, -4, 17], [14, 0, 14], [28, 5, 9]].forEach(([dx, dy, r]) => disc(ctx, cx + dx, cy + dy, r, cloud));
    }
    ctx.globalAlpha = 1;

    hills.forEach((color, i) => {
        ctx.fillStyle = shade(color, light);
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let px = 0; px <= w; px += 10) {
            ctx.lineTo(px, horizon + i * 20 + Math.sin(px * 0.016 + i * 2.4) * 13);
        }
        ctx.lineTo(w, h);
        ctx.fill();
    });

    // árvore, com a copa de cada estação
    const tx = w * 0.17;
    const ty = h * 0.88;
    ctx.strokeStyle = shade('#6b4a2f', light);
    ctx.lineCap = 'round';
    [[0, 0, 0, -62, 9], [0, -40, -24, -78, 5], [0, -46, 24, -84, 5], [0, -60, -4, -98, 5]].forEach(([x0, y0, x1, y1, line]) => {
        ctx.lineWidth = line;
        ctx.beginPath();
        ctx.moveTo(tx + x0, ty + y0);
        ctx.lineTo(tx + x1, ty + y1);
        ctx.stroke();
    });
    if (crown.length) {
        [[-26, -76, 23], [25, -80, 24], [0, -70, 24], [-12, -100, 24], [13, -104, 21]].forEach(([dx, dy, r], i) => {
            disc(ctx, tx + dx, ty + dy, r, shade(crown[i % 2], light));
        });
    }

    // pétalas, folhas ou neve caindo
    for (let i = 0; i < (season === 'winter' ? 46 : 14) && fall.length; i += 1) {
        const px = (i * 71.7 + time * 7 + Math.sin(time + i) * 12) % w;
        const py = (i * 47.9 + time * (15 + (i % 4) * 5)) % h;
        ctx.fillStyle = shade(fall[i % fall.length], Math.min(1, light + 0.25));
        ctx.beginPath();
        if (season === 'winter') ctx.arc(px, py, 1.6 + (i % 3) * 0.7, 0, Math.PI * 2);
        else ctx.ellipse(px, py, 4.5, 2.4, time * 1.5 + i, 0, Math.PI * 2);
        ctx.fill();
    }

    // verão: pássaros de dia, vaga-lumes à noite
    if (season !== 'summer') return;
    if (night > 0) {
        for (let i = 0; i < 9; i += 1) {
            ctx.globalAlpha = night * Math.max(0, Math.sin(time * 1.7 + i * 1.9));
            disc(ctx, (i * 61 + Math.sin(time * 0.6 + i) * 16 + w) % w, horizon + 8 + Math.sin(time * 0.8 + i * 2) * 26, 2.6, '#f6ff8a');
        }
        ctx.globalAlpha = 1;
        return;
    }
    ctx.strokeStyle = shade('#33415a', light);
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 3; i += 1) {
        const px = ((time * 14 + i * 26) % (w + 160)) - 40;
        const py = h * 0.36 + (i % 2) * 14 + Math.sin(time * 0.9) * 6;
        const flap = 4 + Math.sin(time * 7 + i) * 4;
        ctx.beginPath();
        ctx.moveTo(px - 9, py - flap);
        ctx.quadraticCurveTo(px - 3, py - 2, px, py);
        ctx.quadraticCurveTo(px + 3, py - 2, px + 9, py - flap);
        ctx.stroke();
    }
}

/**
 * Janela de guilhotina: toggle() sobe ou desce a folha de baixo e
 * update(dt, still) redesenha a paisagem.
 */
export function makeWindow() {
    const w = 0.42;
    const h = 0.42;
    const g = new THREE.Group();
    let time = 20;
    let wait = 0;
    const view = canvasTexture((ctx, cw, ch) => drawLandscape(ctx, cw, ch, time), 336, 336);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: view, toneMapped: false }));
    pane.position.z = 0.004;
    g.add(pane);
    const wood = mat({ color: PAPER, roughness: 0.6 });
    const t = 0.013;
    for (const side of [-1, 1]) {
        g.add(box(t, h + t * 2, 0.036, wood, side * (w + t) / 2, 0, 0.016));
        g.add(box(w, t, 0.036, wood, 0, side * (h + t) / 2, 0.016));
    }
    g.add(box(w + 0.07, 0.01, 0.06, wood, 0, -h / 2 - t - 0.005, 0.03));

    const glass = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.14, depthWrite: false });
    const makeSash = (y, z) => {
        const sash = new THREE.Group();
        const sh = h / 2;
        const bar = 0.009;
        for (const side of [-1, 1]) {
            sash.add(box(bar, sh, 0.012, wood, side * (w - bar) / 2, 0, 0));
            sash.add(box(w, bar, 0.012, wood, 0, side * (sh - bar) / 2, 0));
        }
        sash.add(box(0.006, sh, 0.01, wood, 0, 0, 0));
        sash.add(new THREE.Mesh(new THREE.PlaneGeometry(w, sh), glass));
        sash.position.set(0, y, z);
        g.add(sash);
        return sash;
    };
    makeSash(h / 4, 0.014);
    const lower = makeSash(-h / 4, 0.03);
    lower.add(box(0.05, 0.007, 0.012, mat({ color: INK }), 0, -h / 4 + 0.008, 0.008));

    let open = false;
    let lift = 0;
    g.userData.toggle = () => {
        open = !open;
    };
    // doze quadros por segundo bastam; sem movimento, um por minuto
    g.userData.update = (dt, still) => {
        lift += ((open ? 1 : 0) - lift) * (still ? 1 : 1 - Math.exp(-dt * 6));
        lower.position.y = -h / 4 + lift * h * 0.45;
        wait += dt;
        if (!still) time += dt;
        if (wait < (still ? 60 : 1 / 12)) return;
        wait = 0;
        view.userData.redraw();
    };
    return g;
}
