import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildDecor, buildDesk, buildRoom, makeItems, TOP } from './deskParts';
import { FONT, INK, mat, PAPER, YELLOW } from './deskProps';

/**
 * Mesa de escritório em 3D: cada objeto abre uma seção, na ordem de `pages`.
 * A cena é montada uma vez; `active` (seção aberta) e `texts` chegam por refs.
 * `tagRefs` são os botões de etiqueta, posicionados sobre cada objeto.
 */
export default function DeskScene({ active, texts, tagRefs, controlRef, onHover, onPick, onReady }) {
    const mountRef = useRef(null);
    const activeRef = useRef(active);
    activeRef.current = active;
    const textsRef = useRef(texts);
    textsRef.current = texts;
    const redrawRef = useRef(null);

    useEffect(() => {
        redrawRef.current?.();
    }, [texts]);

    useEffect(() => {
        const mount = mountRef.current;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true });
        } catch {
            onReady?.(false);
            return undefined;
        }
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.toneMapping = THREE.NeutralToneMapping;
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(YELLOW);
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environmentIntensity = 0.5;

        const m = {
            ink: mat({ color: '#1a1a1c', metalness: 0.3, roughness: 0.55 }),
            yellow: mat({ color: YELLOW }),
            paper: mat({ color: PAPER, roughness: 0.9 }),
            texts: textsRef,
        };

        const shelf = buildRoom(scene, m);
        buildDesk(scene, m);
        const cats = buildDecor(scene, m);

        const items = makeItems(m);
        items.forEach((obj, i) => {
            obj.userData.t = 0;
            obj.traverse((o) => {
                o.userData.item = i;
            });
            scene.add(obj);
        });

        scene.add(new THREE.HemisphereLight('#fff6dc', '#3a3228', 0.95));
        const sun = new THREE.DirectionalLight('#fff3d6', 2);
        sun.position.set(1.8, 3.2, 2.2);
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        Object.assign(sun.shadow.camera, { left: -1.8, right: 1.8, top: 2.2, bottom: -1.2 });
        sun.shadow.bias = -0.0004;
        sun.shadow.radius = 4;
        scene.add(sun);

        const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 40);
        const home = { pos: new THREE.Vector3(0, 1.55, 1.5), look: new THREE.Vector3(0, 0.86, -0.15) };
        const tmp = new THREE.Vector3();
        const camPos = home.pos.clone();
        const look = home.look.clone();

        const resize = () => {
            const { clientWidth: w, clientHeight: h } = mount;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            const portrait = camera.aspect < 1;
            // em tela estreita, a estante vai para cima do monitor e a pasta e as
            // revistas chegam mais perto do centro
            shelf.position.set(...(portrait ? [0.02, camera.aspect < 0.6 ? 1.6 : 1.45, -0.8] : [-0.7, 1.17, -0.8]));
            items[0].position.x = portrait ? -0.45 : -0.5;
            items[1].position.x = portrait ? -0.5 : -0.62;
            if (portrait) {
                camera.fov = 55;
                const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
                const dist = THREE.MathUtils.clamp(0.74 / Math.tan(half), 2.2, 4.5);
                home.pos.set(0, 0.8, -0.12).add(tmp.set(0, 0.85, 0.53).normalize().multiplyScalar(dist));
                home.look.set(0, 1.02, -0.3);
            } else {
                camera.fov = 40;
                const far = Math.max(1, 1.45 / camera.aspect);
                home.pos.set(0, 1.25 + 0.3 * far, 0.35 + 1.15 * far);
                home.look.set(0, 0.9, -0.15);
            }
            camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        resize();
        camPos.copy(home.pos);
        look.copy(home.look);

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2(10, 10);
        const parallax = new THREE.Vector2();
        let hover = -1;

        const pick = () => {
            raycaster.setFromCamera(pointer, camera);
            const hit = raycaster.intersectObjects(items, true)[0];
            return hit ? hit.object.userData.item : -1;
        };
        const onMove = (e) => {
            const rect = renderer.domElement.getBoundingClientRect();
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            parallax.copy(pointer);
            const i = pick();
            if (i !== hover) {
                hover = i;
                onHover?.(i >= 0 ? i : null);
            }
            renderer.domElement.style.cursor = i >= 0 ? 'pointer' : 'default';
        };
        const onLeave = () => {
            parallax.set(0, 0);
            pointer.set(10, 10);
            hover = -1;
            onHover?.(null);
        };
        const onClick = (e) => {
            onMove(e);
            if (hover >= 0) onPick(hover);
        };
        renderer.domElement.addEventListener('pointermove', onMove);
        renderer.domElement.addEventListener('pointerleave', onLeave);
        renderer.domElement.addEventListener('click', onClick);
        if (controlRef) {
            controlRef.current = {
                setHover: (i) => {
                    hover = i ?? -1;
                },
            };
        }

        const focusPos = new THREE.Vector3();
        const focusLook = new THREE.Vector3();
        const timer = new THREE.Timer();
        const catTarget = new THREE.Vector3();
        let frame = 0;
        const tick = () => {
            frame = requestAnimationFrame(tick);
            timer.update();
            const raw = timer.getDelta();
            const dt = Math.min(raw, 0.05);
            const ease = (rate) => (reduceMotion ? 1 : 1 - Math.exp(-dt * rate));
            const activeIndex = activeRef.current ?? -1;

            items.forEach((obj, i) => {
                const target = i === activeIndex ? 1 : i === hover ? 0.22 : 0;
                obj.userData.t += (target - obj.userData.t) * ease(7);
                obj.userData.animate(obj.userData.t);
                obj.position.y = TOP + (i === hover && activeIndex < 0 ? 0.01 : 0);
            });

            // as gatas olham para o mouse ou, sem ele, para quem visita
            if (pointer.x > 5) catTarget.copy(camera.position);
            else catTarget.set(pointer.x, pointer.y, 0.6).unproject(camera);
            // as gatas usam o tempo real, mesmo com poucos quadros por segundo
            cats.forEach((cat) => cat.userData.update(Math.min(raw, 0.5), catTarget, reduceMotion));

            if (activeIndex >= 0) {
                const obj = items[activeIndex];
                obj.localToWorld(focusLook.copy(obj.userData.anchor));
                focusPos.copy(home.pos).lerp(focusLook, 0.35).add(tmp.set(0, 0.12, 0.1));
            } else {
                focusLook.copy(home.look);
                focusPos.copy(home.pos).add(tmp.set(parallax.x * 0.12, parallax.y * 0.06, 0).multiplyScalar(reduceMotion ? 0 : 1));
            }
            camPos.lerp(focusPos, ease(3));
            look.lerp(focusLook, ease(3));
            camera.position.copy(camPos);
            camera.lookAt(look);

            // etiquetas HTML acompanham os objetos na tela
            const w = mount.clientWidth;
            const h = mount.clientHeight;
            items.forEach((obj, i) => {
                const el = tagRefs?.current?.[i];
                if (!el) return;
                obj.localToWorld(tmp.copy(obj.userData.anchor)).project(camera);
                const half = el.offsetWidth / 2 + 6;
                const x = Math.min(w - half, Math.max(half, ((tmp.x + 1) / 2) * w));
                const y = Math.max(el.offsetHeight + 16, ((1 - tmp.y) / 2) * h);
                el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
            });

            renderer.render(scene, camera);
        };
        tick();
        onReady?.(true);

        redrawRef.current = () => {
            scene.traverse((o) => {
                const mats = Array.isArray(o.material) ? o.material : [o.material];
                mats.forEach((mm) => mm?.map?.userData?.redraw?.());
            });
        };
        document.fonts?.load(`800 40px ${FONT}`).then(() => redrawRef.current?.());

        return () => {
            redrawRef.current = null;
            cancelAnimationFrame(frame);
            ro.disconnect();
            renderer.domElement.removeEventListener('pointermove', onMove);
            renderer.domElement.removeEventListener('pointerleave', onLeave);
            renderer.domElement.removeEventListener('click', onClick);
            scene.traverse((o) => {
                if (!o.isMesh) return;
                o.geometry.dispose();
                (Array.isArray(o.material) ? o.material : [o.material]).forEach((mm) => {
                    mm.map?.dispose();
                    mm.dispose();
                });
            });
            scene.environment?.dispose();
            pmrem.dispose();
            renderer.dispose();
            mount.removeChild(renderer.domElement);
            if (controlRef) controlRef.current = null;
        };
    }, []);

    return <div ref={mountRef} className="desk-canvas" />;
}
