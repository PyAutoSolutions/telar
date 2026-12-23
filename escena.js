/* El telar en vivo (Three.js). Se carga solo cuando hace falta.
   crea(opciones) devuelve { monta(caja), avance(0..1), fila(n), destruye(), ... } */
import * as T from 'three';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.184.0/examples/jsm/loaders/GLTFLoader.js';

import { marco as marcoB, lanzadera as lanzB } from './modelos.js';
const modelo = (gl, b) => gl.parseAsync(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer, '');

const GRECA = '##########..|........##..|.######.##..|.##..##.##..|.##.....##..|.#########..'.split('|');
const PAT = [(x, y) => GRECA[y][x % 12] === '#', (x, y) => Math.abs(x % 12 - 5.5) + Math.abs(y - 2.5) * 2 < 5.5, (x, y) => (x + (y < 3 ? y : 5 - y) * 2) % 8 < 4, (x, y) => x % 12 < 2 + y * 1.8,
  (x, y) => { const a = Math.abs(x % 12 - 5.5), b = Math.abs(y - 2.5); return a + b * 2 > 5 && a + b * 2 < 8 || a + b < 1.5 }];
export function tono(x, fila, cols) {
  const d = Math.floor(fila / 7), y = fila % 7; if (y === 6) return d % 2 ? '#ffa51f' : '#4a1024';
  if (PAT[d % 5](x, 5 - y)) return cols[d * 3 % cols.length]; return y === 0 || y === 5 ? cols[(d * 7 + 4) % cols.length] : '#f3e2c6';
}
const suave = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export async function crea({ cols, movil, quieto, alTocar }) {
  const lienzo = document.createElement('canvas'); lienzo.setAttribute('aria-hidden', 'true');
  const r = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio || 1, movil ? 1.6 : 2); r.setPixelRatio(dpr); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .98; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 30), raiz = new T.Group(); s.add(raiz);
  const tl = new T.TextureLoader(), tex = (u, srgb) => tl.loadAsync('img/' + u).then(t => { t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t }), gl = new GLTFLoader();
  const [luz, mc, mn, ma, lc, ln, bn, bc, marco, lanz] = await Promise.all([tl.loadAsync('img/luz.jpg'), tex('marco_col.webp', 1), tex('marco_nor.webp'), tex('marco_ao.webp'), tex('lanz_col.webp', 1), tex('lanz_nor.webp'), tex('bola_nor.webp'), tex('bola_col.webp', 1), modelo(gl, marcoB), modelo(gl, lanzB)]);
  luz.mapping = T.EquirectangularReflectionMapping; luz.colorSpace = T.SRGBColorSpace; const pm = new T.PMREMGenerator(r); s.environment = pm.fromEquirectangular(luz).texture; s.environmentIntensity = 1.15; pm.dispose(); luz.dispose();
  const sol = new T.DirectionalLight('#ffdcb0', 3.1); sol.position.set(-3.2, 3.6, 3); sol.target.position.set(0, .9, 0); sol.castShadow = true; sol.shadow.mapSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048); Object.assign(sol.shadow.camera, { left: -2.2, right: 3.2, top: 2, bottom: -2.4, near: .5, far: 12 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .012; sol.shadow.radius = 3; s.add(sol, sol.target);
  const piso = new T.Mesh(new T.PlaneGeometry(9, 7), new T.ShadowMaterial({ opacity: .38, color: '#3a0f08' })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; s.add(piso);

  const mm = new T.MeshStandardMaterial({ map: mc, normalMap: mn, aoMap: ma, roughness: .62, aoMapIntensity: .9 });
  marco.scene.traverse(o => { if (o.isMesh) { o.material = mm; o.castShadow = o.receiveShadow = true } }); raiz.add(marco.scene);
  const lm = new T.MeshStandardMaterial({ map: lc, normalMap: ln, roughness: .4 }), nave = new T.Group();
  lanz.scene.traverse(o => { if (o.isMesh) { o.material = lm; o.castShadow = true } }); lanz.scene.rotation.x = .5; lanz.scene.scale.setScalar(1.15); nave.add(lanz.scene);
  // textura de hilo torcido
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), im = g.createImageData(64, 64);
  for (let y = 0; y < 64; y++)for (let x = 0; x < 64; x++) { const v = 150 + 85 * Math.sin((x + y) / 64 * Math.PI * 8) + (Math.random() - .5) * 50, i = (y * 64 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 } g.putImageData(im, 0, 0);
  const hil = new T.CanvasTexture(c); hil.wrapS = hil.wrapT = T.RepeatWrapping;
  const mh = new T.MeshStandardMaterial({ color: '#fff', roughness: 1, bumpMap: hil, bumpScale: 1.6 });
  const nx = movil ? 48 : 60, FILAS = movil ? 42 : 49, an = 1.56, cx = an / nx, cz = 1.42 / FILAS, z0 = .42;
  // cuenta de lana: un cilindro curvado hacia el frente
  const nu = 6, nv = 6, P = [], U = [], ix = []; for (let i = 0; i <= nu; i++) { const t = i / nu, h = Math.sin(Math.PI * t); for (let j = 0; j <= nv; j++) { const b = 2 * Math.PI * j / nv, e = .5 + .5 * Math.sqrt(h); P.push((t - .5) * cx * 1.1, Math.sin(b) * cz * .56 * e, h * .012 + Math.cos(b) * .009 * e); U.push(t * .7, j / nv) } }
  for (let i = 0; i < nu; i++)for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j; ix.push(a, a + nv + 1, a + 1, a + 1, a + nv + 1, a + nv + 2) }
  const gb = new T.BufferGeometry(); gb.setAttribute('position', new T.Float32BufferAttribute(P, 3)); gb.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); gb.setIndex(ix); gb.computeVertexNormals();
  const N = nx * FILAS, tela = new T.InstancedMesh(gb, mh, N), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v3 = new T.Vector3(), uno = new T.Vector3(1, 1, 1), col = new T.Color();
  const pone = (i, f) => { const k = f * nx + (f % 2 ? nx - 1 - i : i); q.setFromEuler(e.set(0, 0, (Math.random() - .5) * .12)); M.compose(v3.set(-an / 2 + (i + .5) * cx, z0 + (f + .5) * cz, (Math.random() - .5) * .003), q, uno); tela.setMatrixAt(k, M); tela.setColorAt(k, col.set(tono(i, f, cols)).multiplyScalar(.86 + Math.random() * .24)) };
  const pinta = cs => { cols = cs; for (let f = 0; f < FILAS; f++)for (let i = 0; i < nx; i++)pone(i, f); tela.instanceMatrix.needsUpdate = true; tela.instanceColor.needsUpdate = true; sucio = true };
  let sucio = true; pinta(cols); tela.castShadow = tela.receiveShadow = true; tela.count = 0; tela.frustumCulled = false; raiz.add(tela);
  const crudo = new T.MeshStandardMaterial({ color: '#ead7b6', roughness: 1, bumpMap: hil, bumpScale: 1 }), urd = new T.InstancedMesh(new T.CylinderGeometry(.0034, .0034, 1.66, 5), crudo, nx); for (let i = 0; i < nx; i++) { M.makeTranslation(-an / 2 + (i + .5) * cx, 1.19, i % 2 ? -.008 : .008); urd.setMatrixAt(i, M) } urd.castShadow = true; urd.frustumCulled = false; raiz.add(urd);
  const vara = (y, z, ra) => { const m = new T.Mesh(new T.CylinderGeometry(ra, ra, an + .2, 12), new T.MeshStandardMaterial({ color: '#c08a55', roughness: .6 })); m.rotation.z = Math.PI / 2; m.position.set(0, y, z); m.castShadow = true; raiz.add(m); return m }, va = vara(1.9, .02, .015), vb = vara(1.95, 0, .011);
  // peine: baja a golpear al terminar cada fila
  const pei = new T.Group(), mad = new T.MeshStandardMaterial({ map: mc, normalMap: mn, color: '#d9a878', roughness: .55 }); { const b1 = new T.Mesh(new T.BoxGeometry(an + .12, .034, .03), mad), b2 = b1.clone(); b1.position.y = .13; b2.scale.set(1, .5, .7); pei.add(b1, b2); const nd = nx + 1, di = new T.InstancedMesh(new T.BoxGeometry(.0035, .13, .016), new T.MeshStandardMaterial({ color: '#c9a16b', roughness: .5 }), nd); for (let i = 0; i < nd; i++) { M.makeTranslation(-an / 2 + i * cx, .065, 0); di.setMatrixAt(i, M) } di.frustumCulled = false; pei.add(di); b1.castShadow = b2.castShadow = di.castShadow = true; pei.position.z = .012; raiz.add(pei) }
  // flecos de la orilla
  const nf = Math.round(nx * .75), fle = new T.InstancedMesh(new T.CylinderGeometry(.0042, .0026, 1, 5), crudo, nf), fl = Array.from({ length: nf }, (_, i) => [-an / 2 + (i + .5) * an / nf, .085 + Math.random() * .03, (Math.random() - .5) * .16, Math.random() * 6]); fle.castShadow = true; fle.frustumCulled = false; raiz.add(fle);
  const peina = a => { fl.forEach(([x, L, w, f], i) => { const t = w + a * Math.sin(f + i * .3 + a * 9); e.set(.12, 0, t); q.setFromEuler(e); M.compose(v3.set(x + Math.sin(t) * L / 2, z0 - L / 2 + .004, .026), q, new T.Vector3(1, L, 1)); fle.setMatrixAt(i, M) }); fle.instanceMatrix.needsUpdate = true }; peina(0);
  const cabo = new T.Mesh(new T.CylinderGeometry(.006, .006, 1, 6), new T.MeshStandardMaterial({ color: '#ffa51f', roughness: 1 })); cabo.rotation.z = Math.PI / 2; raiz.add(cabo);
  const bob = new T.Mesh(new T.CylinderGeometry(.021, .021, .17, 14), new T.MeshStandardMaterial({ color: '#ffa51f', roughness: 1, bumpMap: hil, bumpScale: 2 })); bob.rotation.z = Math.PI / 2; bob.position.z = .006; nave.add(bob); raiz.add(nave);
  const ge = new T.SphereGeometry(1, 32, 18), bolas = [['#c2134d', -.86, .82, .17], ['#0f6fb8', .9, .72, .145], ['#ffa51f', .6, .98, .1]].map(([h, x, z, ra]) => { const b = new T.Mesh(ge, new T.MeshStandardMaterial({ map: bc, color: h, normalMap: bn, normalScale: new T.Vector2(1.5, 1.5), roughness: 1 })); b.scale.setScalar(ra); b.position.set(x, ra, z); b.castShadow = b.receiveShadow = true; { const nP = movil ? 260 : 520, F = new Float32Array(nP * 6), p = new T.Vector3(), t = new T.Vector3(); for (let i = 0; i < nP; i++) { p.randomDirection(); t.randomDirection().multiplyScalar(.09).add(p.clone().multiplyScalar(.015 + Math.random() * .045)); F.set([p.x * .985, p.y * .985, p.z * .985, p.x + t.x, p.y + t.y, p.z + t.z], i * 6) } const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(F, 3)); b.add(new T.LineSegments(fg, new T.LineBasicMaterial({ color: new T.Color(h).lerp(new T.Color('#fff'), .28), transparent: true, opacity: .34 }))) } b.userData = { ra, vy: 0, vx: 0, x, giro: 0 }; raiz.add(b); return b });

  /* estado */
  let caja = null, vis = false, vivo = true, raf = 0, ant = 0, meta = 0, cur = 0, giro = 0, giroM = 0, orb = 0, W = 1, H = 1, lentos = 0, nq = 0, modo = 'historia', cy = 1.2, dist = 5, cer = 0, cerM = 0;
  const encuadra = () => { if (!caja) return; W = caja.clientWidth || 1; H = caja.clientHeight || 1; r.setSize(W, H, false); cam.aspect = W / H; const ancho = 2.5, alto = 2.75, f = Math.tan(cam.fov * Math.PI / 360); dist = Math.max(alto / 2 / f, ancho / 2 / f / cam.aspect) + .55; cy = 1.12; cam.updateProjectionMatrix(); sucio = true };
  const ro = new ResizeObserver(encuadra), io = new IntersectionObserver(x => { vis = x[0].isIntersecting; if (vis) corre() }, { rootMargin: '60px' });
  const corre = () => { if (!raf && vis && vivo) { ant = performance.now(); raf = requestAnimationFrame(cuadro) } };
  function cuadro(t) {
    raf = 0; if (!vis || !vivo) return; const dt = Math.min(.05, (t - ant) / 1000), ms = t - ant; ant = t; let mueve = false;
    const c0 = cur; cur = quieto ? meta : suave(cur, meta, 9, dt); if (Math.abs(cur - meta) < .0004) cur = meta; if (c0 !== cur || sucio) {
      mueve = true; const n = Math.min(N, Math.round(cur * N)), f = Math.min(FILAS - 1, Math.floor(n / nx)), k = n % nx, der = f % 2 === 0, y = z0 + (f + .5) * cz; tela.count = n; const x = -an / 2 + (der ? k : nx - k) * cx;
      nave.position.set(T.MathUtils.clamp(x + (der ? .2 : -.2), -.72, .72), y + .045, .075); nave.rotation.z = der ? .03 : -.03; const lx = nave.position.x - (der ? .1 : -.1), L = Math.max(.002, Math.abs(lx - x)); cabo.scale.y = L; cabo.position.set((lx + x) / 2, y + .02, .03); cabo.visible = nave.visible = n < N;
      { const fr = k / nx, su = fr > .86 ? Math.sin((fr - .86) / .14 * Math.PI) : 0; pei.position.y = Math.min(1.72, y + .2 - .185 * su); pei.position.z = .012 + .02 * su; pei.visible = n < N } if (!quieto) peina(Math.min(.35, Math.abs(cur - c0) * 14)); va.position.y = Math.min(1.93, y + .34); vb.position.y = Math.min(1.97, y + .46); const h = Math.max(.02, 2.02 - y); urd.scale.y = 1
    }
    const g0 = giro; giro = suave(giro, giroM + orb, 7, dt); if (Math.abs(giro - g0) > .0002) mueve = true; raiz.rotation.y = giro;
    for (const b of bolas) { const d = b.userData; if (d.vy || b.position.y > d.ra + .001 || Math.abs(d.vx) > .002) { d.vy -= 9 * dt; b.position.y += d.vy * dt; b.position.x += d.vx * dt; b.rotation.z -= d.vx * dt / d.ra; b.rotation.x += d.giro * dt; if (b.position.y <= d.ra) { b.position.y = d.ra; d.vy = Math.abs(d.vy) > .5 ? -d.vy * .52 : 0; d.vx *= .72; d.giro *= .6 } if (Math.abs(b.position.x) > 1.15) d.vx = -Math.sign(b.position.x) * Math.abs(d.vx) * .7; mueve = true } }
    if (Math.abs(cerM - cer) > .001) { cer = quieto ? cerM : suave(cer, cerM, 4, dt); mueve = true }
    if (mueve || sucio) { const yl = T.MathUtils.lerp(cy, z0 + cur * 1.42 * .9 + .12, cer); cam.position.set(.18 * cer, yl + .22 + .1 * cer, dist * (1 - .5 * cer)); cam.lookAt(0, yl, 0); r.render(s, cam); sucio = false; nq = 0; if (ms > 34) lentos++; else lentos = Math.max(0, lentos - 1); if (lentos > 22 && dpr > .9) { dpr = Math.max(.9, dpr * .72); r.setPixelRatio(dpr); if (dpr < 1.1) { r.shadowMap.autoUpdate = false } encuadra(); lentos = 0 } } else nq++;
    if (nq < 20) raf = requestAnimationFrame(cuadro);
  }
  const ray = new T.Raycaster(), pt = new T.Vector2(); let x0 = 0, y0 = 0, o0 = 0, ab = false;
  const brinca = b => { const d = b.userData; d.vy = 2.3 + Math.random(); d.vx = (Math.random() - .5) * 1.4 - b.position.x * .3; d.giro = 9; corre(); alTocar?.() };
  lienzo.style.touchAction = 'pan-y'; lienzo.addEventListener('pointerdown', ev => { ab = true; x0 = ev.clientX; y0 = ev.clientY; o0 = orb });
  const mv = ev => { if (ab) { orb = T.MathUtils.clamp(o0 + (ev.clientX - x0) / W * 2.4, -1.1, 1.1); corre() } }, up = ev => { if (!ab) return; ab = false; if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) { const b = lienzo.getBoundingClientRect(); pt.set((ev.clientX - b.left) / b.width * 2 - 1, -(ev.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(pt, cam); const h = ray.intersectObjects(bolas)[0]; if (h) brinca(h.object) } };
  addEventListener('pointermove', mv, { passive: true }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  lienzo.addEventListener('webglcontextlost', ev => { ev.preventDefault(); caja?.classList.remove('viva') });
  r.compile(s, cam);
  return {
    FILAS, pinta, info: () => ({ n: tela.count, N, dpr, tri: r.info.render.triangles, llamadas: r.info.render.calls, orb }),
    monta(el) { if (caja === el) return; if (caja) { ro.unobserve(caja); io.unobserve(caja); caja.classList.remove('viva') } caja = el; el.append(lienzo); el.classList.add('viva'); ro.observe(el); io.observe(el); encuadra() },
    avance(p) { const m = T.MathUtils.clamp(p, 0, 1); if (m !== meta) { meta = m; corre() } }, acerca(a) { if (a !== cerM) { cerM = a; corre() } }, gira(a) { if (a !== giroM) { giroM = a; corre() } }, orbita(d) { orb = T.MathUtils.clamp(orb + d, -1.1, 1.1); corre() }, salta() { brinca(bolas[R3()]) },
    destruye() { vivo = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); s.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const k of ['map', 'normalMap', 'aoMap', 'bumpMap']) o.material[k]?.dispose(); o.material.dispose() } }); s.environment?.dispose(); r.dispose(); lienzo.remove() }
  };
}
const R3 = () => Math.floor(Math.random() * 3);
