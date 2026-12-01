/* ItsMihai — 3D cartoon avatar (three.js, cel-shaded + inked outlines)
   Mounts into every [data-avatar] element. Idle breathing, blinking, looks at the cursor,
   drag to spin, click to wave. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const C = {
    skin: 0xf3d5b8, skinShade: 0xe8b99a,
    hair: 0x1f1d25, ink: 0x1d1520,
    hoodie: 0x232029, white: 0xf3f1ec,
    phone: 0x2a2830, phoneIn: 0x45434e,
    sword: 0x201e26, swordGrip: 0x34323b,
};

/* ---------- shared materials ---------- */
const gradient = (() => {
    const t = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 180, 180, 180, 255, 255, 255, 255, 255]), 3, 1);
    t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradient, ...extra });
const outlineMat = (thick = 0.028) => new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(C.ink) }, thick: { value: thick } },
    vertexShader: "uniform float thick; void main(){ vec3 p = position + normalize(normal) * thick; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",
    fragmentShader: "uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.0); }",
    side: THREE.BackSide,
});
const OUT = outlineMat(), OUT_THIN = outlineMat(0.016);

function part(geo, mat, { outline = OUT, pos, rot, scale, parent } = {}) {
    const m = new THREE.Mesh(geo, mat);
    if (outline) m.add(new THREE.Mesh(geo, outline));
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    if (scale) m.scale.set(...scale);
    if (parent) parent.add(m);
    return m;
}
const pointAt = (obj, dir) => obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());

/* ---------- chest print ---------- */
function chestTexture() {
    const cv = document.createElement("canvas"); cv.width = 2048; cv.height = 256;
    const g = cv.getContext("2d");
    g.fillStyle = "#f3f1ec"; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#1d1520"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "900 150px Impact, 'Arial Black', 'Bricolage Grotesque', sans-serif";
    if (g.letterSpacing !== undefined) g.letterSpacing = "10px";
    g.fillText("ITSMIHAI", cv.width / 2, cv.height / 2 + 6);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
}

/* ---------- character ---------- */
function buildCharacter() {
    const root = new THREE.Group();          // spins with drag
    const body = new THREE.Group();          // bobs / breathes
    root.add(body);

    // legs
    const legGeo = new THREE.CapsuleGeometry(0.17, 0.3, 6, 16);
    const legL = part(legGeo, toon(C.hoodie), { pos: [-0.19, 0.33, 0], parent: root });
    const legR = part(legGeo, toon(C.hoodie), { pos: [0.19, 0.33, 0], parent: root });

    // torso: dark hoodie with the white printed band
    part(new THREE.CapsuleGeometry(0.46, 0.5, 8, 32), toon(C.hoodie), { pos: [0, 0.98, 0], parent: body });
    const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.472, 0.472, 0.34, 64, 1, true, -Math.PI, Math.PI * 2),
        toon(0xffffff, { map: chestTexture() }));
    band.position.y = 0.9; body.add(band);
    // hood strings
    const strGeo = new THREE.CapsuleGeometry(0.022, 0.2, 4, 8);
    [-0.1, 0.1].forEach(x => part(strGeo, toon(C.white), { outline: OUT_THIN, pos: [x, 1.2, 0.43], rot: [-0.2, 0, 0], parent: body }));

    // arms (pivot at the shoulder)
    const arm = side => {
        const pivot = new THREE.Group(); pivot.position.set(0.5 * side, 1.27, 0); body.add(pivot);
        part(new THREE.CapsuleGeometry(0.13, 0.36, 6, 16), toon(C.hoodie), { pos: [0.04 * side, -0.27, 0], parent: pivot });
        part(new THREE.SphereGeometry(0.135, 20, 16), toon(C.white), { pos: [0.05 * side, -0.56, 0], parent: pivot });
        pivot.rotation.z = 0.12 * side;
        return pivot;
    };
    const armL = arm(-1), armR = arm(1);

    // swords crossed on the back (poke up behind the head)
    const swords = new THREE.Group(); swords.position.set(0, 1.05, -0.42); body.add(swords);
    [-1, 1].forEach(s => {
        const sw = new THREE.Group(); sw.rotation.z = -0.82 * s; swords.add(sw);
        part(new THREE.CylinderGeometry(0.07, 0.07, 2.0, 16), toon(C.sword), { pos: [0, 0.5, 0], parent: sw });
        part(new THREE.CylinderGeometry(0.095, 0.095, 0.5, 16), toon(C.swordGrip), { pos: [0, 1.68, 0], parent: sw });
        part(new THREE.SphereGeometry(0.095, 16, 12), toon(C.swordGrip), { pos: [0, 1.95, 0], parent: sw });
        part(new THREE.SphereGeometry(0.035, 10, 8), toon(C.white), { outline: null, pos: [0, 1.75, 0.095], parent: sw });
    });

    // head (pivot at the neck)
    const head = new THREE.Group(); head.position.set(0, 1.42, 0); body.add(head);
    const R = 0.78, HC = new THREE.Vector3(0, 0.7, 0);
    part(new THREE.SphereGeometry(R, 48, 36), toon(C.skin), { pos: [HC.x, HC.y, HC.z], scale: [1.04, 1, 1], parent: head });
    // a point on the face surface, slightly lifted
    const onFace = (x, y, lift = 0.01) => {
        const z = Math.sqrt(Math.max(0, R * R - x * x - y * y));
        return new THREE.Vector3(x * 1.04, y, z).normalize().multiplyScalar(R + lift).add(HC);
    };
    const faceBit = (geo, x, y, opts = {}) => {
        const m = new THREE.Mesh(geo, toon(opts.color ?? C.ink));
        const p = onFace(x, y, opts.lift ?? 0.012); m.position.copy(p);
        m.lookAt(p.clone().sub(HC).multiplyScalar(2).add(HC).add(head.position));
        if (opts.rz) m.rotateZ(opts.rz);
        if (opts.scale) m.scale.set(...opts.scale);
        head.add(m); return m;
    };
    // sleepy eyes (half discs) + lids + brows + smile
    const eyeGeo = new THREE.SphereGeometry(0.1, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    const eyes = [-0.27, 0.24].map(x => {
        const g = new THREE.Group(); const p = onFace(x, -0.02, 0.0); g.position.copy(p);
        g.lookAt(p.clone().sub(HC).multiplyScalar(2).add(HC).add(head.position));
        const e = new THREE.Mesh(eyeGeo, toon(C.ink)); e.scale.set(1.25, 0.75, 0.35); e.rotation.x = -Math.PI / 2; e.rotation.set(0, 0, 0);
        e.rotation.x = Math.PI; // dome facing down = half-closed look
        g.add(e); head.add(g); return g;
    });
    const lidGeo = new THREE.CapsuleGeometry(0.028, 0.24, 4, 8);
    [-0.27, 0.24].forEach(x => faceBit(lidGeo, x, 0.0, { rz: Math.PI / 2 }));
    const brows = [faceBit(lidGeo, -0.27, 0.2, { rz: Math.PI / 2 + 0.06 }), faceBit(lidGeo, 0.25, 0.22, { rz: Math.PI / 2 - 0.1 })];
    const smile = faceBit(new THREE.TorusGeometry(0.1, 0.026, 8, 24, Math.PI), -0.02, -0.3, { rz: Math.PI });

    // hair: cap + spikes + a sweeping fringe
    const hairMat = toon(C.hair);
    // big hair mass: a full cap + an inner volume so the head reads as covered, like the drawing
    part(new THREE.SphereGeometry(R + 0.07, 48, 28, 0, Math.PI * 2, 0, 1.42), hairMat,
        { pos: [HC.x, HC.y + 0.02, HC.z - 0.02], rot: [-0.3, 0, 0], scale: [1.07, 1.04, 1.03], parent: head });
    part(new THREE.SphereGeometry(R * 0.86, 32, 20), hairMat,
        { pos: [HC.x, HC.y + 0.3, HC.z - 0.08], scale: [1.12, 0.85, 1.05], parent: head });
    const spike = (dir, len, rad, at = 0.62) => {
        const d = new THREE.Vector3(...dir).normalize();
        const m = part(new THREE.ConeGeometry(rad, len, 12), hairMat, { parent: head });
        m.position.copy(d.clone().multiplyScalar(R * at + len * 0.35).add(HC)); pointAt(m, d);
        return m;
    };
    [
        // crown: three tall spikes on top, like the drawing
        [[-0.05, 1, 0.08], 1.0, 0.34], [[-0.6, 0.85, 0.12], 0.85, 0.32], [[0.55, 0.88, 0.08], 0.88, 0.32],
        // sides
        [[-0.95, 0.4, 0.05], 0.62, 0.28], [[0.95, 0.45, 0], 0.62, 0.28], [[-0.8, 0.7, -0.2], 0.6, 0.28], [[0.8, 0.72, -0.25], 0.6, 0.28],
        // back
        [[0, 0.75, -0.7], 0.7, 0.32], [[-0.55, 0.45, -0.75], 0.6, 0.3], [[0.55, 0.45, -0.75], 0.6, 0.3], [[0, 0.3, -0.95], 0.5, 0.3],
    ].forEach(([d, l, r]) => spike(d, l, r, 0.86));

    // messy tufts all over the head (seeded so it looks the same every load)
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const N = 70, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 1.35;              // from the top down to a bit below the equator
        const rr = Math.sqrt(Math.max(0, 1 - y * y)), th = i * golden;
        const n = new THREE.Vector3(Math.cos(th) * rr, y, Math.sin(th) * rr);
        if (n.z > 0.35 && n.y < 0.5) continue;            // keep the face clear
        if (n.y < -0.15 && n.z > -0.2) continue;          // keep cheeks / jaw clear
        const d = n.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.9, rnd() * 0.35, (rnd() - 0.5) * 0.9)).normalize();
        const len = 0.38 + rnd() * 0.5, rad = 0.15 + rnd() * 0.12;
        const m = part(new THREE.ConeGeometry(rad, len, 10), hairMat, { parent: head, scale: [1, 1, 0.55 + rnd() * 0.45] });
        m.position.copy(n.clone().multiplyScalar(R * 0.92 + len * 0.3).add(HC)); pointAt(m, d);
        m.rotateY(rnd() * Math.PI);
    }
    // big fringe sweeping down over the right side of the face (viewer's left), down to the eye
    const fringe = (x, y, dir, rad, len, lift = 0.07) => {
        const f = part(new THREE.ConeGeometry(rad, len, 14), hairMat, { parent: head, scale: [1, 1, 0.4] });
        f.position.copy(onFace(x, y, lift)); pointAt(f, new THREE.Vector3(...dir));
        return f;
    };
    fringe(-0.12, 0.36, [-0.6, -0.78, 0.3], 0.46, 1.05);
    fringe(-0.45, 0.3, [-0.35, -0.9, 0.25], 0.3, 0.7);
    fringe(0.2, 0.44, [0.35, -0.85, 0.35], 0.24, 0.5);

    // headphones
    const phones = new THREE.Group(); head.add(phones);
    [-1, 1].forEach(s => {
        const cup = part(new THREE.CylinderGeometry(0.25, 0.25, 0.18, 32), toon(C.phone), { pos: [0.82 * s, 0.66, 0], rot: [0, 0, Math.PI / 2], parent: phones });
        part(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 24), toon(C.phoneIn), { outline: null, pos: [0, 0.1 * -s * -1, 0], parent: cup });
    });
    part(new THREE.TorusGeometry(0.86, 0.05, 10, 40, Math.PI), toon(C.phone), { pos: [0, 0.66, -0.05], parent: phones });

    return { root, body, head, armL, armR, legL, legR, eyes, brows, smile, swords };
}

/* ---------- soft ground shadow ---------- */
function shadowTexture() {
    const cv = document.createElement("canvas"); cv.width = cv.height = 128;
    const g = cv.getContext("2d"), grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(0,0,0,.5)"); grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
}

/* ---------- mount ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pointer = { x: 0, y: 0 };
addEventListener("pointermove", e => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

function mount(el) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 1.8, 8.9); camera.lookAt(0, 1.68, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8498, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(2.5, 4, 5); scene.add(sun);

    const ch = buildCharacter(); scene.add(ch.root);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.01; scene.add(shadow);

    const resize = () => {
        const w = el.clientWidth || 1, h = el.clientHeight || 1;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(el); resize();

    /* interaction: drag to spin, click to wave */
    let spin = 0, spinVel = 0, dragging = false, lastX = 0, moved = 0, waveT = -1;
    const cvs = renderer.domElement;
    cvs.style.touchAction = "pan-y"; cvs.style.cursor = "grab";
    cvs.addEventListener("pointerdown", e => { dragging = true; moved = 0; lastX = e.clientX; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = "grabbing"; });
    cvs.addEventListener("pointermove", e => {
        if (!dragging) return;
        const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
        spinVel = dx * 0.012; spin += spinVel;
    });
    const end = () => {
        if (!dragging) return; dragging = false; cvs.style.cursor = "grab";
        if (moved < 6) waveT = 0; // a click, not a drag
    };
    cvs.addEventListener("pointerup", end); cvs.addEventListener("pointercancel", end);
    el.wave = () => { waveT = 0; };

    /* run only while visible */
    let visible = true;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(el);

    const clock = new THREE.Clock();
    let blinkAt = 2 + Math.random() * 2, blink = 0;
    const lookX = { v: 0 }, lookY = { v: 0 };
    const ease = (a, b, k) => a + (b - a) * k;

    (function frame() {
        requestAnimationFrame(frame);
        if (!visible) { clock.getDelta(); return; }
        const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
        const m = reduce ? 0.25 : 1;

        // spin: inertia then drift back to facing front
        if (!dragging) { spin += spinVel; spinVel *= 0.92; spin = ease(spin, Math.round(spin / (Math.PI * 2)) * Math.PI * 2, 0.02); }
        ch.root.rotation.y = spin + Math.sin(t * 0.5) * 0.12 * m;

        // breathing + bob
        ch.body.position.y = Math.sin(t * 2.2) * 0.025 * m;
        ch.body.scale.set(1 + Math.sin(t * 2.2) * 0.008 * m, 1 - Math.sin(t * 2.2) * 0.006 * m, 1);
        ch.swords.rotation.z = Math.sin(t * 1.1) * 0.02 * m;

        // head follows the cursor
        const r = el.getBoundingClientRect();
        lookX.v = ease(lookX.v, THREE.MathUtils.clamp(pointer.x - ((r.left + r.width / 2) / innerWidth * 2 - 1), -1, 1), 0.06);
        lookY.v = ease(lookY.v, THREE.MathUtils.clamp(pointer.y - ((r.top + r.height / 2) / innerHeight * 2 - 1), -1, 1), 0.06);
        ch.head.rotation.y = lookX.v * 0.45 + Math.sin(t * 0.8) * 0.05 * m;
        ch.head.rotation.x = lookY.v * 0.22 + Math.sin(t * 2.2 + 0.6) * 0.02 * m;
        ch.head.rotation.z = -lookX.v * 0.06;

        // arms idle swing
        let rArmZ = 0.12 + Math.sin(t * 2.2) * 0.03 * m, rArmX = Math.sin(t * 1.1) * 0.12 * m;
        let lArmZ = -0.12 - Math.sin(t * 2.2) * 0.03 * m, lArmX = -Math.sin(t * 1.1) * 0.12 * m;
        let hop = 0, smileS = 1;

        // wave (≈1.8 s)
        if (waveT >= 0) {
            waveT += dt;
            const D = 1.8, u = waveT / D;
            const up = u < 0.2 ? THREE.MathUtils.smoothstep(u, 0, 0.2) : u > 0.8 ? 1 - THREE.MathUtils.smoothstep(u, 0.8, 1) : 1;
            rArmZ = ease(rArmZ, 2.6 + Math.sin(waveT * 14) * 0.28, up);
            rArmX = ease(rArmX, -0.15, up);
            lArmZ = ease(lArmZ, -0.3, up);
            hop = Math.max(0, Math.sin(Math.min(1, u * 2.2) * Math.PI)) * 0.12;
            smileS = 1 + up * 0.35;
            ch.head.rotation.z += up * 0.12;
            if (waveT > D) waveT = -1;
        }
        ch.armR.rotation.set(rArmX, 0, rArmZ);
        ch.armL.rotation.set(lArmX, 0, lArmZ);
        ch.root.position.y = hop;
        shadow.scale.setScalar(1 - hop * 1.5);
        ch.smile.scale.set(smileS, smileS, 1);

        // blink
        if (t > blinkAt) { blink = 1; blinkAt = t + 2.5 + Math.random() * 3; }
        blink = Math.max(0, blink - dt * 7);
        const eyeY = 1 - Math.sin(blink * Math.PI) * 0.9;
        ch.eyes.forEach(e => (e.scale.y = eyeY));

        renderer.render(scene, camera);
    })();
}

document.querySelectorAll("[data-avatar]").forEach(mount);
