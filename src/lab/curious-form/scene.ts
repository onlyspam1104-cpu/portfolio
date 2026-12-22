// Stage 0: the static composition. Lights, camera, floor and the closed package.
// The scroll stages build on this file; nothing here moves on its own.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildCuriousForm, type Parts } from './model';

export type Stage = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  parts: Parts;
  render: () => void;
  resize: () => void;
  dispose: () => void;
};

/** Camera positions for the six stages; only "intro" is used by the static composition. */
export const cameras = {
  intro: { pos: new THREE.Vector3(0, 1.3, 5.2), look: new THREE.Vector3(0, 0.36, 0), fov: 30 },
  explore: { pos: new THREE.Vector3(2.9, 0.7, 2.6), look: new THREE.Vector3(0, 0.5, 0), fov: 30 },
  exploded: { pos: new THREE.Vector3(0.6, 2.6, 5.4), look: new THREE.Vector3(0, 0.8, 0), fov: 32 },
  macro: { pos: new THREE.Vector3(0.35, 1.05, 1.0), look: new THREE.Vector3(0, 0.62, 0), fov: 28 },
  transform: { pos: new THREE.Vector3(-2.6, 1.3, 3.2), look: new THREE.Vector3(0, 0.55, 0), fov: 30 },
  final: { pos: new THREE.Vector3(0, 1.0, 4.6), look: new THREE.Vector3(0, 0.6, 0), fov: 30 },
};

export function createStage(canvas: HTMLCanvasElement): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // A soft studio for reflections, kept low so nothing looks like plastic
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  // Key: one large soft light from the upper left, casting the defined soft shadow
  const key = new THREE.DirectionalLight('#fff6ea', 2.4);
  key.position.set(-3, 5, 3.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -2; key.shadow.camera.right = 2;
  key.shadow.camera.top = 2; key.shadow.camera.bottom = -2;
  key.shadow.radius = 6;
  key.shadow.blurSamples = 16;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  // Fill from the right, and a thin rim from behind to separate the object from the ground
  const fill = new THREE.DirectionalLight('#eef0ff', 0.6);
  fill.position.set(4, 2, 2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight('#ffffff', 1.4);
  rim.position.set(0.5, 2.5, -4);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight('#fffaf0', '#d8cfbd', 0.35));

  // Floor that only shows the shadow, so the page's ivory is the ground
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.name = 'ShadowFloor';
  scene.add(floor);

  const parts = buildCuriousForm();
  parts.root.rotation.y = -0.45;
  scene.add(parts.root);

  const camera = new THREE.PerspectiveCamera(cameras.intro.fov, 1, 0.1, 50);
  camera.position.copy(cameras.intro.pos);
  camera.lookAt(cameras.intro.look);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // On a narrow screen, step back so the whole object stays in frame
    camera.zoom = w < 700 ? 0.78 : 1;
    camera.updateProjectionMatrix();
  };
  const render = () => renderer.render(scene, camera);
  resize();

  return {
    renderer, scene, camera, parts, render, resize,
    dispose: () => { renderer.dispose(); pmrem.dispose(); },
  };
}
