// The Curious Form, modelled in code. Every part is a named object so a Blender GLB with
// the same names can replace this file later without touching the scene or the timeline.
//
// CuriousForm
// ├── PetalShell
// │   ├── Petal_01 … Petal_05   (each inside a PetalHinge_0n group, pivoting at its base)
// │   └── BaseCup
// ├── SealBand
// ├── InnerTray
// └── Confection
import * as THREE from 'three';

export const palette = {
  ivory: '#F1EEE5',
  ink: '#25272A',
  cobalt: '#485BC7',
  coral: '#E76C50',
  rose: '#E6A5A0',
  sage: '#829477',
};

// ---------- surface textures, drawn once on canvases ----------

const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

/** Uncoated board: a flat colour with fine fibres and a faint mottle. */
function boardCanvas(base: string, size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 2600; i++) {
    const x = rand() * size, y = rand() * size, l = 2 + rand() * 7, a = rand() * Math.PI;
    g.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(60,30,20,0.06)';
    g.lineWidth = 0.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  return { c, g };
}

/** Roughness/bump map for the board: grey noise, so light catches the fibres. */
function fibreMap(size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const img = g.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 200 + rand() * 55;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

/** Petal print: rose board with a sage botanical line and a tiny ink lot number. */
function petalTexture(i: number) {
  const { c, g } = boardCanvas(palette.rose);
  const s = c.width;
  g.strokeStyle = palette.sage;
  g.lineWidth = 3;
  g.lineCap = 'round';
  // a stem with leaves, different on each petal
  const sx = s * (0.42 + 0.06 * Math.sin(i * 2.1));
  g.beginPath(); g.moveTo(sx, s * 0.95); g.bezierCurveTo(sx - 30, s * 0.7, sx + 40, s * 0.5, sx + 10 * Math.cos(i), s * 0.28); g.stroke();
  for (let k = 0; k < 4; k++) {
    const y = s * (0.82 - k * 0.14), dir = k % 2 ? 1 : -1;
    g.beginPath();
    g.ellipse(sx + dir * 26, y, 26, 9, dir * 0.6, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = palette.ink;
  g.font = '600 18px Manrope, sans-serif';
  g.fillText(`No. 0${i + 1}`, s * 0.62, s * 0.9);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** The seal: coral band with the object's name printed on it. */
function sealTexture() {
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = palette.coral;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = palette.ivory;
  g.font = '700 54px "Bricolage Grotesque Variable", "Bricolage Grotesque", sans-serif';
  g.textBaseline = 'middle';
  for (let x = 30; x < c.width; x += 680) g.fillText('THE CURIOUS FORM', x, 68);
  g.fillStyle = palette.ink;
  for (let x = 560; x < c.width; x += 680) { g.beginPath(); g.arc(x, 64, 9, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------- geometry ----------

/** One petal panel: an asymmetric leaf outline, cut from 1.2 mm board, cupped across its width. */
function petalGeometry(lean: number) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.26, 0);
  sh.bezierCurveTo(-0.44, 0.32, -0.46 + lean * 0.05, 0.78, -0.12 + lean * 0.08, 1.16);
  sh.quadraticCurveTo(0.02 + lean * 0.1, 1.3, 0.1 + lean * 0.1, 1.17);
  sh.bezierCurveTo(0.44, 0.8, 0.43, 0.32, 0.26, 0);
  sh.lineTo(-0.26, 0);
  const geo = new THREE.ExtrudeGeometry(sh, {
    depth: 0.014, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.004, bevelSegments: 2, curveSegments: 40, steps: 1,
  });
  // cup it: bow the panel across its width and a little along its length
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    p.setZ(i, z - 0.55 * x * x - 0.1 * y * y);
  }
  geo.computeVertexNormals();
  // map UVs from the outline's bounding box
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + 0.5), p.getY(i) / 1.3);
  return geo;
}

/** A fluted, glossy sweet: a lathe dome with soft ridges running up to a small peak. */
function confectionGeometry() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const r = 0.25 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.7 * (1 - 0.25 * t);
    pts.push(new THREE.Vector2(Math.max(r, 0.0005), t * 0.34));
  }
  const geo = new THREE.LatheGeometry(pts, 128);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.06 * Math.cos(a * 9 + y * 6) * Math.sin(Math.PI * (y / 0.34));
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

/** The moulded tray: a shallow rounded dish with a lip. */
function trayGeometry() {
  const pts = [
    [0.0, 0.02], [0.2, 0.02], [0.3, 0.05], [0.35, 0.12], [0.37, 0.19], [0.4, 0.2], [0.41, 0.19],
    [0.39, 0.11], [0.33, 0.03], [0.22, 0.0], [0.0, 0.0],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, 96);
}

// ---------- assembly ----------

export type Parts = {
  root: THREE.Group;
  shell: THREE.Group;
  hinges: THREE.Group[];
  petals: THREE.Mesh[];
  base: THREE.Mesh;
  seal: THREE.Mesh;
  tray: THREE.Mesh;
  confection: THREE.Mesh;
};

export function buildCuriousForm(): Parts {
  const fibre = fibreMap();
  const root = new THREE.Group();
  root.name = 'CuriousForm';

  const shell = new THREE.Group();
  shell.name = 'PetalShell';
  root.add(shell);

  // Base: a five-sided folded cup, the same board as the petals but sage
  const baseMat = new THREE.MeshStandardMaterial({ color: palette.sage, roughness: 0.92, bumpMap: fibre, bumpScale: 0.6 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.42, 0.26, 5, 1, false), baseMat);
  base.name = 'BaseCup';
  base.position.y = 0.13;
  base.castShadow = base.receiveShadow = true;
  shell.add(base);

  // Petals: five panels hinged round the rim, leaning in to close the bud
  const hinges: THREE.Group[] = [];
  const petals: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const hinge = new THREE.Group();
    hinge.name = `PetalHinge_0${i + 1}`;
    const a = (i / 5) * Math.PI * 2 + (i % 2 ? 0.06 : -0.04);
    const r = 0.4 + i * 0.012; // a slight stagger so neighbours overlap instead of intersecting
    hinge.position.set(Math.sin(a) * r, 0.24, Math.cos(a) * r);
    hinge.rotation.order = 'YXZ'; // tilt about the petal's own hinge, then turn it to its place round the rim
    hinge.rotation.y = a;
    const mat = new THREE.MeshStandardMaterial({
      map: petalTexture(i), roughness: 0.88, bumpMap: fibre, bumpScale: 0.8, side: THREE.DoubleSide,
    });
    const petal = new THREE.Mesh(petalGeometry(i % 2 ? 1 : -1), mat);
    petal.name = `Petal_0${i + 1}`;
    petal.castShadow = petal.receiveShadow = true;
    petal.scale.set(1.4, 0.8 + (i % 3) * 0.04, 1);
    hinge.rotation.x = -0.42 - (i % 2) * 0.05; // closed: lean in
    hinge.userData.closed = hinge.rotation.x;
    hinge.add(petal);
    shell.add(hinge);
    hinges.push(hinge);
    petals.push(petal);
  }

  // Seal band: coral, printed, wrapped round the base where the petals start
  const seal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.515, 0.5, 0.085, 5, 1, true),
    new THREE.MeshStandardMaterial({ map: sealTexture(), roughness: 0.6, side: THREE.DoubleSide }),
  );
  seal.name = 'SealBand';
  seal.position.y = 0.2;
  seal.castShadow = true;
  root.add(seal);

  // Inner tray: moulded, smooth, cobalt
  const tray = new THREE.Mesh(
    trayGeometry(),
    new THREE.MeshPhysicalMaterial({ color: palette.cobalt, roughness: 0.42, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
  );
  tray.name = 'InnerTray';
  tray.position.y = 0.25;
  tray.castShadow = tray.receiveShadow = true;
  root.add(tray);

  // The sweet: a rose glaze with a wet clear coat
  const confection = new THREE.Mesh(
    confectionGeometry(),
    new THREE.MeshPhysicalMaterial({
      color: '#d9786d', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.3, sheenColor: new THREE.Color(palette.rose),
    }),
  );
  confection.name = 'Confection';
  confection.position.y = 0.27;
  confection.castShadow = true;
  root.add(confection);

  return { root, shell, hinges, petals, base, seal, tray, confection };
}
