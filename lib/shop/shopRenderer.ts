import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createWalker, walkByWheel, type WalkInput } from './walker';
import { artworkCanvas, chalkboardCanvas, contactShadowCanvas, paperCanvas, plankCanvas, plasterCanvas, printedSheetCanvas, rugCanvas, signCanvas } from './textures';
import type { Language, Topic } from '../pocket-paper';

// The bookshop from the David Prize pitch, as a room to walk round. You come
// in at the street door and look down the shop: used books along the left
// wall and on a table in the middle, vintage clothes on a rail down the right,
// art on the walls by the door, a small stage for author nights in the far
// left corner, and across the back the counter, with the coffee machine and
// the printer that prints the pocket papers.
// Everything is built here in code: there are no models or photos to load.

/** The things in the room that can be pointed at and walked up to. */
export type ShopTarget = 'printer' | 'clothes' | 'books' | 'coffee' | 'stage' | 'art';
export type ShopAppearance = { dark: boolean };

type Disposable = { dispose: () => void };
/** Where to stand to look at something, and which way to face. */
type Spot = { target: ShopTarget; x: number; z: number; facing: number; looking: number };

const HALF_WIDTH = 4.6;
const HEIGHT = 3.3;
const BACK = -5.6;
const FRONT = 5.6;
const EYE_HEIGHT = 1.6;
/** How close the visitor's eye comes to a wall or a piece of furniture. */
const REACH = 0.34;

const COUNTER = { left: -0.6, right: 3.6, z: -3.9, depth: 0.75, height: 1.02 };
const STAGE = { left: -HALF_WIDTH, right: -2.1, back: BACK, front: -3.8, height: 0.2 };
const SHELVES = { start: -3.1, bay: 1.9, bays: 3, depth: 0.32, height: 2.25 };
const TABLE = { x: -0.9, z: 0.9, width: 1.5, depth: 0.75, height: 0.74 };
const RAIL = { x: HALF_WIDTH - 0.46, y: 1.78, start: -2.6, end: 2.2 };

const BOOK_COLORS = ['#7a2e2a', '#23405c', '#2f5a45', '#c9a14a', '#e6dcc6', '#40334d', '#b8623a', '#1f2a2e', '#8b9a8e', '#a4455a'];
const CLOTH_COLORS = ['#d9a441', '#b5462f', '#2f4a6b', '#3e5a44', '#e8dcc0', '#ff5fa8', '#7c8a94', '#c98c5a', '#5b3a52', '#f2efe6', '#1f1f22', '#5f8a8b'];

function seeded(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function approach(current: number, target: number, rate: number, delta: number) {
  return current + (target - current) * (1 - Math.exp(-rate * delta));
}

/** The yaw that faces from one point on the floor toward another. */
function facingFrom(x: number, z: number, toX: number, toZ: number) {
  return Math.atan2(-(toX - x), -(toZ - z));
}

export function createShop(canvas: HTMLCanvasElement) {
  const resources = new Set<Disposable>();
  const track = <T extends Disposable>(resource: T) => {
    resources.add(resource);
    return resource;
  };
  let disposed = false;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  // A plain bright room for the metal in the shop to reflect.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflections = track(pmrem.fromScene(new RoomEnvironment(), 0.04)).texture;
  pmrem.dispose();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 60);
  camera.rotation.order = 'YXZ';

  const texture = (source: HTMLCanvasElement, repeat?: [number, number]) => {
    const map = track(new THREE.CanvasTexture(source));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    if (repeat) {
      map.wrapS = THREE.RepeatWrapping;
      map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(...repeat);
    }
    return map;
  };
  const standard = (parameters: THREE.MeshStandardMaterialParameters) => track(new THREE.MeshStandardMaterial(parameters));
  const metal = (color: string, roughness = 0.35) => standard({ color, roughness, metalness: 0.85, envMap: reflections, envMapIntensity: 0.9 });

  const plane = track(new THREE.PlaneGeometry(1, 1));
  const box = track(new THREE.BoxGeometry(1, 1, 1));
  const cylinder = track(new THREE.CylinderGeometry(1, 1, 1, 20));
  /** A box of this size with its center here, added to a parent. */
  const addBox = (parent: THREE.Object3D, material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(box, material);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  /** An upright cylinder of this radius and height with its center here. */
  const addCylinder = (parent: THREE.Object3D, material: THREE.Material, radius: number, h: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(cylinder, material);
    mesh.scale.set(radius, h, radius);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  const width = HALF_WIDTH * 2;
  const depth = FRONT - BACK;

  // ── The shell: plank floor, plaster over green panelling, a beamed ceiling ──
  const floorMaterial = standard({ map: texture(plankCanvas(), [width / 2.6, depth / 2.6]), roughness: 0.62 });
  const floor = new THREE.Mesh(plane, floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.scale.set(width, depth, 1);
  scene.add(floor);

  const plasterMaterial = standard({ map: texture(plasterCanvas(), [3, 1]), roughness: 0.95 });
  const panelMaterial = standard({ color: '#2f4a3d', roughness: 0.7 });
  const trimMaterial = standard({ color: '#263c32', roughness: 0.6 });
  const PANEL_HEIGHT = 1.05;
  // Each wall: where it stands, which way it faces, and how long it is.
  const walls: [number, number, number, number][] = [
    [0, BACK, 0, width],
    [0, FRONT, Math.PI, width],
    [-HALF_WIDTH, 0, Math.PI / 2, depth],
    [HALF_WIDTH, 0, -Math.PI / 2, depth],
  ];
  for (const [x, z, turn, length] of walls) {
    const wall = new THREE.Group();
    wall.position.set(x, 0, z);
    wall.rotation.y = turn;
    const upper = new THREE.Mesh(plane, plasterMaterial);
    upper.scale.set(length, HEIGHT - PANEL_HEIGHT, 1);
    upper.position.y = PANEL_HEIGHT + (HEIGHT - PANEL_HEIGHT) / 2;
    const lower = new THREE.Mesh(plane, panelMaterial);
    lower.scale.set(length, PANEL_HEIGHT, 1);
    lower.position.y = PANEL_HEIGHT / 2;
    wall.add(upper, lower);
    addBox(wall, trimMaterial, length, 0.06, 0.035, 0, PANEL_HEIGHT, 0.017);
    addBox(wall, trimMaterial, length, 0.12, 0.025, 0, 0.06, 0.012);
    scene.add(wall);
  }

  const ceilingMaterial = standard({ color: '#f1ece1', roughness: 1 });
  const ceiling = new THREE.Mesh(plane, ceilingMaterial);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.scale.set(width, depth, 1);
  ceiling.position.y = HEIGHT;
  scene.add(ceiling);
  const woodDark = standard({ color: '#4a3524', roughness: 0.75 });
  const woodMid = standard({ color: '#8a6238', roughness: 0.7 });
  const woodLight = standard({ color: '#b98d5a', roughness: 0.65 });
  for (let z = BACK + 1.4; z < FRONT; z += 2.8) addBox(scene, woodDark, width, 0.2, 0.16, 0, HEIGHT - 0.1, z);

  // ── The street door and shop window, in the wall you came in by ──
  const daylightMaterial = track(new THREE.MeshBasicMaterial({ color: '#f4f8ff', toneMapped: false }));
  const frameMaterial = standard({ color: '#1f2a25', roughness: 0.5 });
  const street = new THREE.Group();
  street.position.set(0, 0, FRONT - 0.02);
  street.rotation.y = Math.PI;
  scene.add(street);
  // Seen from inside, the door is on the right of the window.
  const pane = (x: number, y: number, w: number, h: number) => {
    const glass = new THREE.Mesh(plane, daylightMaterial);
    glass.scale.set(w, h, 1);
    glass.position.set(x, y, 0);
    street.add(glass);
  };
  pane(-1.1, 1.55, 3.6, 1.9);
  for (const x of [-2.92, -1.7, -0.5, 0.72]) addBox(street, frameMaterial, 0.06, 2.02, 0.05, x, 1.55, 0.02);
  for (const y of [0.57, 1.55, 2.53]) addBox(street, frameMaterial, 3.7, 0.06, 0.05, -1.1, y, 0.02);
  addBox(street, frameMaterial, 1.06, 2.32, 0.05, 2.3, 1.16, 0.01);
  pane(2.3, 1.5, 0.78, 1.3);
  addBox(street, metal('#c9a14a', 0.3), 0.03, 0.22, 0.05, 1.9, 1.05, 0.05);

  // ── Light: four warm pendants, daylight at the window, a lamp over the stage ──
  const ambient = new THREE.AmbientLight('#fff4e2', 0.5);
  const hemisphere = new THREE.HemisphereLight('#fff6e6', '#6f5d48', 0.9);
  scene.add(ambient, hemisphere);
  const shadeMaterial = standard({ color: '#23382e', roughness: 0.5, side: THREE.DoubleSide });
  const bulbMaterial = track(new THREE.MeshBasicMaterial({ color: '#fff0c8', toneMapped: false }));
  const shadeGeometry = track(new THREE.ConeGeometry(0.24, 0.2, 24, 1, true));
  const bulbGeometry = track(new THREE.SphereGeometry(0.05, 14, 10));
  const pendants: THREE.PointLight[] = [];
  for (const [x, z] of [[-1.7, 2.2], [1.7, 2.2], [-1.5, -1.6], [1.6, -2.2]]) {
    addCylinder(scene, frameMaterial, 0.008, 0.7, x, HEIGHT - 0.35, z);
    const shade = new THREE.Mesh(shadeGeometry, shadeMaterial);
    shade.position.set(x, HEIGHT - 0.78, z);
    const bulb = new THREE.Mesh(bulbGeometry, bulbMaterial);
    bulb.position.set(x, HEIGHT - 0.86, z);
    const light = new THREE.PointLight('#ffe2b0', 6, 9, 1.6);
    light.position.set(x, HEIGHT - 0.92, z);
    scene.add(shade, bulb, light);
    pendants.push(light);
  }
  const daylight = new THREE.PointLight('#e8f1ff', 9, 9, 1.5);
  daylight.position.set(-0.8, 1.7, FRONT - 0.9);
  const stageLight = new THREE.PointLight('#ffd9a0', 3, 5, 1.4);
  stageLight.position.set(-3.3, 2.7, -4.4);
  scene.add(daylight, stageLight);

  // Soft dark patches on the floor under the furniture, in place of real shadows.
  const shadowMap = texture(contactShadowCanvas());
  const groundShadow = (x: number, z: number, w: number, d: number, opacity = 0.5) => {
    const material = track(new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, opacity, depthWrite: false }));
    const shadow = new THREE.Mesh(plane, material);
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(w, d, 1);
    shadow.position.set(x, 0.006, z);
    scene.add(shadow);
  };

  // What can be pointed at: an unseen box round each thing, and where to stand to look at it.
  const hitMaterial = track(new THREE.MeshBasicMaterial({ visible: false }));
  const hits: THREE.Mesh[] = [];
  const addHit = (spot: Spot, w: number, h: number, d: number, x: number, y: number, z: number) => {
    const hit = addBox(scene, hitMaterial, w, h, d, x, y, z);
    hit.userData.spot = spot;
    hits.push(hit);
  };
  /** Rectangles of floor that cannot be walked: [left, right, back, front]. */
  const blocked: [number, number, number, number][] = [];

  // ── Used books: three bays of shelves down the left wall ──
  const shelfX = -HALF_WIDTH + SHELVES.depth / 2;
  const shelfEnd = SHELVES.start + SHELVES.bay * SHELVES.bays;
  const levels = [0.12, 0.54, 0.96, 1.38, 1.8];
  for (let bay = 0; bay <= SHELVES.bays; bay++) {
    addBox(scene, woodDark, SHELVES.depth, SHELVES.height, 0.035, shelfX, SHELVES.height / 2, SHELVES.start + bay * SHELVES.bay);
  }
  for (const y of [...levels, SHELVES.height - 0.02]) {
    addBox(scene, woodMid, SHELVES.depth, 0.03, shelfEnd - SHELVES.start, shelfX, y - 0.015, (SHELVES.start + shelfEnd) / 2);
  }
  // Every book is one box, a little different from the next; a few lean, and some shelves have gaps.
  const bookMatrices: THREE.Matrix4[] = [];
  const bookTones: THREE.Color[] = [];
  const random = seeded(7);
  const turned = new THREE.Quaternion();
  const lean = new THREE.Euler();
  for (let bay = 0; bay < SHELVES.bays; bay++) {
    for (const level of levels) {
      let z = SHELVES.start + bay * SHELVES.bay + 0.05;
      const end = SHELVES.start + (bay + 1) * SHELVES.bay - 0.05;
      while (z < end - 0.07) {
        if (random() < 0.05) {
          z += 0.1 + random() * 0.18;
          continue;
        }
        const thick = 0.022 + random() * 0.04;
        const tall = 0.19 + random() * 0.12;
        const deep = 0.15 + random() * 0.07;
        const leaning = random() < 0.06 ? (random() - 0.5) * 0.3 : 0;
        lean.set(leaning, 0, 0);
        bookMatrices.push(new THREE.Matrix4().compose(
          new THREE.Vector3(-HALF_WIDTH + 0.06 + deep / 2, level + tall / 2, z + thick / 2),
          turned.setFromEuler(lean),
          new THREE.Vector3(deep, tall, thick),
        ));
        bookTones.push(new THREE.Color(BOOK_COLORS[Math.floor(random() * BOOK_COLORS.length)]).multiplyScalar(0.75 + random() * 0.4));
        z += thick + 0.003;
      }
    }
  }
  // And a table in the middle of the floor, with a few stacks and the day's papers.
  const table = new THREE.Group();
  table.position.set(TABLE.x, 0, TABLE.z);
  scene.add(table);
  addBox(table, woodLight, TABLE.width, 0.05, TABLE.depth, 0, TABLE.height - 0.025, 0);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    addBox(table, woodMid, 0.06, TABLE.height - 0.05, 0.06, x * (TABLE.width / 2 - 0.08), (TABLE.height - 0.05) / 2, z * (TABLE.depth / 2 - 0.08));
  }
  for (const [x, z, count, turn] of [[-0.5, -0.1, 5, 0.2], [-0.12, 0.12, 3, -0.3], [0.5, -0.12, 4, 0.1]]) {
    for (let i = 0; i < count; i++) {
      const w = 0.2 + random() * 0.05;
      const d = 0.14 + random() * 0.04;
      lean.set(0, turn + (random() - 0.5) * 0.25, 0);
      bookMatrices.push(new THREE.Matrix4().compose(
        new THREE.Vector3(TABLE.x + x, TABLE.height + 0.02 + i * 0.04, TABLE.z + z),
        turned.setFromEuler(lean),
        new THREE.Vector3(w, 0.038, d),
      ));
      bookTones.push(new THREE.Color(BOOK_COLORS[Math.floor(random() * BOOK_COLORS.length)]));
    }
  }
  const books = new THREE.InstancedMesh(box, standard({ color: '#ffffff', roughness: 0.8 }), bookMatrices.length);
  bookMatrices.forEach((matrix, index) => {
    books.setMatrixAt(index, matrix);
    books.setColorAt(index, bookTones[index]);
  });
  scene.add(books);
  groundShadow(shelfX + 0.1, (SHELVES.start + shelfEnd) / 2, 0.9, shelfEnd - SHELVES.start + 0.4, 0.45);
  groundShadow(TABLE.x, TABLE.z, TABLE.width + 0.7, TABLE.depth + 0.7, 0.4);
  blocked.push([-HALF_WIDTH, -HALF_WIDTH + SHELVES.depth, SHELVES.start, shelfEnd]);
  blocked.push([TABLE.x - TABLE.width / 2, TABLE.x + TABLE.width / 2, TABLE.z - TABLE.depth / 2, TABLE.z + TABLE.depth / 2]);
  const shelfMiddle = (SHELVES.start + shelfEnd) / 2;
  addHit({ target: 'books', x: -2.55, z: shelfMiddle + 0.3, facing: Math.PI / 2, looking: -0.06 }, 0.5, SHELVES.height, shelfEnd - SHELVES.start, shelfX + 0.1, SHELVES.height / 2, shelfMiddle);
  addHit({ target: 'books', x: TABLE.x, z: TABLE.z + 1.25, facing: 0, looking: -0.45 }, TABLE.width, 0.5, TABLE.depth, TABLE.x, TABLE.height + 0.2, TABLE.z);

  // A worn rug under the table.
  const rug = new THREE.Mesh(plane, standard({ map: texture(rugCanvas()), roughness: 1 }));
  rug.rotation.x = -Math.PI / 2;
  rug.scale.set(2.7, 3.7, 1);
  rug.position.set(TABLE.x, 0.004, TABLE.z + 0.15);
  scene.add(rug);

  // ── Vintage clothes: a rail down the right wall, the pieces fanned toward the door ──
  const chrome = metal('#d8d9dc', 0.22);
  const rail = new THREE.Mesh(cylinder, chrome);
  rail.scale.set(0.016, RAIL.end - RAIL.start + 0.3, 0.016);
  rail.rotation.x = Math.PI / 2;
  rail.position.set(RAIL.x, RAIL.y, (RAIL.start + RAIL.end) / 2);
  scene.add(rail);
  for (let z = RAIL.start; z <= RAIL.end + 0.01; z += (RAIL.end - RAIL.start) / 3) {
    const bracket = new THREE.Mesh(cylinder, chrome);
    bracket.scale.set(0.011, HALF_WIDTH - RAIL.x, 0.011);
    bracket.rotation.z = Math.PI / 2;
    bracket.position.set((RAIL.x + HALF_WIDTH) / 2, RAIL.y, z);
    scene.add(bracket);
  }
  // One tee shape, cut flat and given a little thickness.
  const teeOutline = new THREE.Shape();
  teeOutline.moveTo(-0.075, 0);
  teeOutline.lineTo(-0.2, -0.035);
  teeOutline.lineTo(-0.35, -0.15);
  teeOutline.lineTo(-0.3, -0.25);
  teeOutline.lineTo(-0.2, -0.19);
  teeOutline.lineTo(-0.2, -0.68);
  teeOutline.lineTo(0.2, -0.68);
  teeOutline.lineTo(0.2, -0.19);
  teeOutline.lineTo(0.3, -0.25);
  teeOutline.lineTo(0.35, -0.15);
  teeOutline.lineTo(0.2, -0.035);
  teeOutline.lineTo(0.075, 0);
  teeOutline.quadraticCurveTo(0, -0.07, -0.075, 0);
  const teeGeometry = track(new THREE.ExtrudeGeometry(teeOutline, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }));
  teeGeometry.translate(0, 0, -0.015);
  const hookGeometry = track(new THREE.TorusGeometry(0.028, 0.004, 6, 14, Math.PI * 1.5));
  type Garment = { swing: THREE.Group; sway: number; velocity: number; phase: number };
  const garments: Garment[] = [];
  const garmentCount = 12;
  for (let i = 0; i < garmentCount; i++) {
    const z = RAIL.start + 0.2 + (i / (garmentCount - 1)) * (RAIL.end - RAIL.start - 0.4);
    const hanger = new THREE.Group();
    hanger.position.set(RAIL.x, RAIL.y, z);
    // Turned to show its front to someone coming down the shop from the door.
    hanger.rotation.y = -Math.PI / 2 + THREE.MathUtils.degToRad(52);
    const swing = new THREE.Group();
    hanger.add(swing);
    const hook = new THREE.Mesh(hookGeometry, chrome);
    hook.position.y = -0.03;
    hook.rotation.z = Math.PI * 0.75;
    addBox(swing, woodLight, 0.4, 0.014, 0.014, 0, -0.085, 0);
    const size = 0.92 + random() * 0.16;
    const tee = new THREE.Mesh(teeGeometry, standard({ color: CLOTH_COLORS[i % CLOTH_COLORS.length], roughness: 0.92 }));
    tee.position.y = -0.07;
    tee.scale.set(size, size, 1);
    swing.add(hook, tee);
    scene.add(hanger);
    garments.push({ swing, sway: 0, velocity: 0, phase: random() * Math.PI * 2 });
  }
  const railMiddle = (RAIL.start + RAIL.end) / 2;
  groundShadow(RAIL.x - 0.05, railMiddle, 1.1, RAIL.end - RAIL.start + 0.8, 0.32);
  blocked.push([RAIL.x - 0.3, HALF_WIDTH, RAIL.start - 0.2, RAIL.end + 0.2]);
  addHit({ target: 'clothes', x: 2.9, z: railMiddle + 0.5, facing: facingFrom(2.9, railMiddle + 0.5, RAIL.x, railMiddle - 0.2), looking: -0.1 }, 0.8, 1.1, RAIL.end - RAIL.start + 0.3, RAIL.x, RAIL.y - 0.45, railMiddle);

  // ── The counter across the back: the printer, a stack of papers, the coffee ──
  const counterMiddle = (COUNTER.left + COUNTER.right) / 2;
  const counterWidth = COUNTER.right - COUNTER.left;
  const top = COUNTER.height + 0.045;
  addBox(scene, woodMid, counterWidth, COUNTER.height, COUNTER.depth, counterMiddle, COUNTER.height / 2, COUNTER.z);
  addBox(scene, woodLight, counterWidth + 0.1, 0.045, COUNTER.depth + 0.1, counterMiddle, COUNTER.height + 0.0225, COUNTER.z);
  addBox(scene, woodDark, counterWidth + 0.02, 0.1, COUNTER.depth + 0.02, counterMiddle, 0.05, COUNTER.z);
  for (let x = COUNTER.left + 0.6; x < COUNTER.right - 0.2; x += 0.6) addBox(scene, woodDark, 0.012, COUNTER.height - 0.2, 0.01, x, COUNTER.height / 2 + 0.04, COUNTER.z + COUNTER.depth / 2 + 0.004);
  groundShadow(counterMiddle, COUNTER.z + 0.1, counterWidth + 0.8, COUNTER.depth + 1, 0.45);
  // Staff only behind it.
  blocked.push([COUNTER.left, COUNTER.right, BACK, COUNTER.z + COUNTER.depth / 2]);

  // The printer: a plain office box. The paper comes out of the slot at the front.
  const PRINTER_X = 0.55;
  const printer = new THREE.Group();
  printer.position.set(PRINTER_X, top, COUNTER.z + 0.02);
  scene.add(printer);
  const printerBody = standard({ color: '#e7e4dc', roughness: 0.55 });
  const printerDark = standard({ color: '#2a2b2d', roughness: 0.5 });
  addBox(printer, printerBody, 0.46, 0.19, 0.36, 0, 0.095, 0);
  addBox(printer, printerDark, 0.42, 0.012, 0.3, 0, 0.196, -0.01);
  addBox(printer, printerDark, 0.3, 0.03, 0.02, 0, 0.085, 0.175);
  addBox(printer, printerBody, 0.3, 0.012, 0.16, 0, 0.055, 0.25).rotation.x = 0.12;
  const ledMaterial = track(new THREE.MeshBasicMaterial({ color: '#58e08a', toneMapped: false }));
  addBox(printer, ledMaterial, 0.018, 0.008, 0.004, 0.18, 0.15, 0.181);
  const paperMap = texture(paperCanvas());
  const paperMaterial = standard({ map: paperMap, roughness: 0.9, side: THREE.DoubleSide });
  const sheet = new THREE.Mesh(plane, paperMaterial);
  sheet.rotation.x = -Math.PI / 2 + 0.12;
  sheet.scale.set(0.15, 0.21, 1);
  printer.add(sheet);
  /** How far out of the slot the sheet is, 0 to 1. */
  const placeSheet = (out: number) => {
    sheet.position.set(0, 0.086 - out * 0.022, 0.07 + out * 0.2);
  };
  placeSheet(0);
  // A stack of papers beside it, already printed.
  const stackSide = standard({ color: '#e9e2d0', roughness: 0.95 });
  const stackTop = standard({ map: paperMap, roughness: 0.9 });
  const stack = new THREE.Mesh(box, [stackSide, stackSide, stackTop, stackSide, stackSide, stackSide]);
  stack.scale.set(0.15, 0.045, 0.21);
  stack.position.set(PRINTER_X - 0.5, top + 0.0225, COUNTER.z + 0.1);
  stack.rotation.y = 0.12;
  scene.add(stack);
  // Close in and looking down, so the paper can be watched coming out.
  addHit({ target: 'printer', x: PRINTER_X - 0.05, z: COUNTER.z + COUNTER.depth / 2 + REACH + 0.06, facing: 0, looking: -0.68 }, 1.05, 0.5, 0.6, PRINTER_X - 0.2, top + 0.2, COUNTER.z + 0.05);

  // The coffee: a two-group espresso machine, its cups warming on top.
  const COFFEE_X = 2.7;
  const steel = metal('#c4c6c9', 0.3);
  const coffee = new THREE.Group();
  coffee.position.set(COFFEE_X, top, COUNTER.z - 0.04);
  scene.add(coffee);
  // A dark base, a steel back, and a head that overhangs the drip tray.
  addBox(coffee, printerDark, 0.62, 0.09, 0.46, 0, 0.045, 0.02);
  addBox(coffee, steel, 0.62, 0.3, 0.24, 0, 0.24, -0.09);
  addBox(coffee, steel, 0.62, 0.1, 0.46, 0, 0.41, 0.02);
  addBox(coffee, printerDark, 0.56, 0.012, 0.2, 0, 0.096, 0.13);
  const cupMaterial = standard({ color: '#f4f1e8', roughness: 0.4 });
  for (const x of [-0.15, 0.15]) {
    // The group head, the handle of its filter pointing out at the barista's side, and a cup underneath.
    addCylinder(coffee, steel, 0.04, 0.05, x, 0.335, 0.13);
    addCylinder(coffee, printerDark, 0.043, 0.026, x, 0.3, 0.13);
    const handle = addCylinder(coffee, printerDark, 0.012, 0.13, x, 0.285, 0.2);
    handle.rotation.x = Math.PI / 2 - 0.25;
    addCylinder(coffee, cupMaterial, 0.032, 0.05, x, 0.127, 0.13);
    // A pressure gauge above each.
    const gauge = addCylinder(coffee, printerDark, 0.026, 0.008, x, 0.41, 0.252);
    gauge.rotation.x = Math.PI / 2;
  }
  // Steam wands at either end.
  for (const x of [-0.28, 0.28]) addCylinder(coffee, chrome, 0.006, 0.2, x, 0.27, 0.2).rotation.z = x > 0 ? 0.2 : -0.2;
  // Cups in two rows on top, behind a low rail.
  for (let i = 0; i < 6; i++) {
    for (const z of [-0.09, 0.0]) addCylinder(coffee, cupMaterial, 0.032, 0.05, -0.22 + i * 0.088, 0.485, z);
  }
  addBox(coffee, chrome, 0.6, 0.008, 0.008, 0, 0.5, 0.24);
  for (const x of [-0.295, 0.295]) addBox(coffee, chrome, 0.008, 0.04, 0.008, x, 0.48, 0.24);
  addHit({ target: 'coffee', x: COFFEE_X - 0.15, z: COUNTER.z + COUNTER.depth / 2 + REACH + 0.6, facing: 0, looking: -0.2 }, 0.9, 0.7, 0.6, COFFEE_X, top + 0.3, COUNTER.z);

  // On the wall behind: the shop's sign, and a chalkboard of what to ask for.
  const sign = new THREE.Mesh(plane, standard({ map: texture(signCanvas()), roughness: 0.7 }));
  sign.scale.set(3, 0.6, 1);
  sign.position.set(counterMiddle, 2.5, BACK + 0.04);
  const chalkboard = new THREE.Mesh(plane, standard({ map: texture(chalkboardCanvas()), roughness: 0.95 }));
  chalkboard.scale.set(1, 1.25, 1);
  chalkboard.position.set(-1.35, 1.72, BACK + 0.04);
  scene.add(sign, chalkboard);
  addBox(scene, woodDark, 3.1, 0.7, 0.03, counterMiddle, 2.5, BACK + 0.018);
  addBox(scene, woodDark, 1.08, 1.33, 0.03, -1.35, 1.72, BACK + 0.018);

  // ── The stage in the far left corner: a low platform, a stool and a microphone ──
  const stageMiddleX = (STAGE.left + STAGE.right) / 2;
  const stageMiddleZ = (STAGE.back + STAGE.front) / 2;
  addBox(scene, woodLight, STAGE.right - STAGE.left, STAGE.height, STAGE.front - STAGE.back, stageMiddleX, STAGE.height / 2, stageMiddleZ);
  addBox(scene, woodDark, STAGE.right - STAGE.left + 0.02, 0.04, STAGE.front - STAGE.back + 0.02, stageMiddleX, 0.02, stageMiddleZ);
  const stool = new THREE.Group();
  stool.position.set(stageMiddleX + 0.3, STAGE.height, stageMiddleZ - 0.05);
  scene.add(stool);
  addCylinder(stool, woodMid, 0.17, 0.035, 0, 0.66, 0);
  for (let leg = 0; leg < 3; leg++) {
    const angle = (leg / 3) * Math.PI * 2;
    const post = addCylinder(stool, woodMid, 0.014, 0.66, Math.cos(angle) * 0.11, 0.33, Math.sin(angle) * 0.11);
    post.rotation.set(Math.sin(angle) * 0.1, 0, -Math.cos(angle) * 0.1);
  }
  const mic = new THREE.Group();
  mic.position.set(stageMiddleX + 0.78, STAGE.height, stageMiddleZ + 0.3);
  scene.add(mic);
  addCylinder(mic, printerDark, 0.13, 0.015, 0, 0.008, 0);
  addCylinder(mic, chrome, 0.009, 1.32, 0, 0.67, 0);
  addCylinder(mic, printerDark, 0.022, 0.1, 0, 1.36, 0.02).rotation.x = 0.5;
  groundShadow(stageMiddleX, stageMiddleZ + 0.2, STAGE.right - STAGE.left + 0.6, STAGE.front - STAGE.back + 0.8, 0.4);
  blocked.push([STAGE.left, STAGE.right, STAGE.back, STAGE.front]);
  addHit({ target: 'stage', x: -2.5, z: -1.7, facing: facingFrom(-2.5, -1.7, stageMiddleX, stageMiddleZ), looking: -0.1 }, STAGE.right - STAGE.left, 1.7, STAGE.front - STAGE.back, stageMiddleX, 0.85, stageMiddleZ);

  // ── Art: framed pieces by the door and over the stage, and the paper's own front page ──
  const frameWood = standard({ color: '#1c1a17', roughness: 0.5 });
  /** Hang a picture on a wall. `stand` is where to look at it from; `toward`, if it is not the picture itself, is what to face. */
  const hang = (map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, turn: number, stand: [number, number], toward: [number, number] = [x, z]) => {
    const piece = new THREE.Group();
    piece.position.set(x, y, z);
    piece.rotation.y = turn;
    addBox(piece, frameWood, w + 0.09, h + 0.09, 0.035, 0, 0, 0.018);
    const picture = new THREE.Mesh(plane, standard({ map, roughness: 0.85 }));
    picture.scale.set(w, h, 1);
    picture.position.z = 0.037;
    piece.add(picture);
    scene.add(piece);
    const sideways = Math.abs(Math.sin(turn)) > 0.5;
    addHit(
      { target: 'art', x: stand[0], z: stand[1], facing: facingFrom(stand[0], stand[1], toward[0], toward[1]), looking: (y - EYE_HEIGHT) * 0.35 },
      sideways ? 0.12 : w + 0.1, h + 0.1, sideways ? w + 0.1 : 0.12, x, y, z,
    );
  };
  // The first one hung is where "Art on the walls" walks to: the pair by the door, from between them.
  hang(texture(artworkCanvas(1)), 0.75, 0.95, HALF_WIDTH - 0.02, 1.7, 3.2, -Math.PI / 2, [2.45, 3.78], [HALF_WIDTH, 3.78]);
  hang(texture(artworkCanvas(2)), 0.75, 0.95, HALF_WIDTH - 0.02, 1.7, 4.35, -Math.PI / 2, [2.45, 3.78], [HALF_WIDTH, 3.78]);
  hang(texture(artworkCanvas(0)), 1.25, 0.95, stageMiddleX - 0.25, 2.05, BACK + 0.02, 0, [stageMiddleX - 0.25, -2.2]);
  hang(texture(artworkCanvas(3)), 0.75, 0.95, -HALF_WIDTH + 0.02, 1.7, 3.35, Math.PI / 2, [-2.7, 3.35]);
  hang(paperMap, 0.62, 0.87, -HALF_WIDTH + 0.02, 1.7, 4.45, Math.PI / 2, [-2.9, 4.45]);

  // ── Walking, pointing and tapping ──
  const walkable = (point: THREE.Vector2) => {
    point.x = THREE.MathUtils.clamp(point.x, -HALF_WIDTH + REACH, HALF_WIDTH - REACH);
    point.y = THREE.MathUtils.clamp(point.y, BACK + REACH, FRONT - REACH);
    for (const [left, right, back, front] of blocked) {
      const l = left - REACH;
      const r = right + REACH;
      const b = back - REACH;
      const f = front + REACH;
      if (point.x <= l || point.x >= r || point.y <= b || point.y >= f) continue;
      // Inside something: step out by the shortest way.
      const out = Math.min(point.x - l, r - point.x, point.y - b, f - point.y);
      if (out === point.x - l) point.x = l;
      else if (out === r - point.x) point.x = r;
      else if (out === point.y - b) point.y = b;
      else point.y = f;
    }
    return point;
  };
  const walker = createWalker({ x: 0.3, z: FRONT - 1.1, pitch: -0.05, pitchRange: [-0.75, 0.55], constrain: walkable });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  /** What is under this point of the view, from -1 to 1 each way: a thing in the shop, the floor, or nothing. */
  const pick = (x: number, y: number): { spot: Spot } | { floor: THREE.Vector3 } | null => {
    pointer.set(x, -y);
    raycaster.setFromCamera(pointer, camera);
    const thing = raycaster.intersectObjects(hits, false)[0];
    const ground = raycaster.intersectObject(floor, false)[0];
    if (thing && (!ground || thing.distance < ground.distance)) return { spot: thing.object.userData.spot as Spot };
    return ground ? { floor: ground.point } : null;
  };

  let dark = false;
  let steady = false;
  let viewHeight = 1;
  let previousTime = 0;
  let hovered: ShopTarget | null = null;
  let ledPulse = 0;
  let stageGlow = 0;
  // A print in progress: how far the sheet is out, and who is waiting for it.
  let printing: { progress: number; done: () => void } | null = null;
  // The last paper printed, painted for its topic and language; until then the sheet shows the front page.
  let printedMap: THREE.CanvasTexture | null = null;

  const walkUpTo = (spot: Spot) => walker.walkUpTo(spot.x, spot.z, spot.facing, spot.looking);
  const spotFor = (target: ShopTarget) => hits.map((hit) => hit.userData.spot as Spot).find((spot) => spot.target === target);
  const printerSpot = spotFor('printer') as Spot;

  const api = {
    resize(w: number, h: number) {
      viewHeight = Math.max(1, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      // A tall phone gets a wider view, or the room feels like a corridor.
      camera.fov = camera.aspect < 1 ? 66 + (1 - camera.aspect) * 22 : 62;
      camera.updateProjectionMatrix();
    },
    /** Dark mode is the shop after hours: the street is dark and the lamps do the work. */
    setAppearance({ dark: isDark }: ShopAppearance) {
      dark = isDark;
      renderer.setClearColor(isDark ? '#07080b' : '#efe8da');
      renderer.toneMappingExposure = isDark ? 0.92 : 1;
      ambient.intensity = isDark ? 0.14 : 0.5;
      hemisphere.intensity = isDark ? 0.24 : 0.9;
      daylight.intensity = isDark ? 0 : 9;
      for (const light of pendants) light.intensity = isDark ? 9 : 6;
      daylightMaterial.color.set(isDark ? '#0d1626' : '#f4f8ff');
      ceilingMaterial.color.set(isDark ? '#8f8a80' : '#f1ece1');
    },
    /** With reduced motion nothing sways, bobs or slides: things simply arrive. */
    setReducedMotion(reduced: boolean) {
      steady = reduced;
    },
    setInput(input: WalkInput) {
      walker.setInput(input);
    },
    look(dx: number, dy: number) {
      walker.look(dx, dy, viewHeight);
    },
    wheel(event: WheelEvent) {
      walkByWheel(walker, event, viewHeight);
    },
    /** Point at a spot in the view; says what is there, if anything. */
    hover(x: number, y: number): ShopTarget | null {
      const found = pick(x, y);
      const next = found && 'spot' in found ? found.spot.target : null;
      // Pointing at the rail sets the clothes swinging.
      if (next === 'clothes' && hovered !== 'clothes') for (const garment of garments) garment.velocity += 1.2 + Math.sin(garment.phase) * 0.5;
      hovered = next;
      return next;
    },
    /** Nothing is pointed at any more, as when the pointer leaves or a drag starts. */
    clearHover() {
      hovered = null;
    },
    /** Tap a spot in the view: walk up to the thing there, or to that place on the floor. */
    tap(x: number, y: number): ShopTarget | 'floor' | null {
      const found = pick(x, y);
      if (!found) return null;
      if ('spot' in found) {
        walkUpTo(found.spot);
        return found.spot.target;
      }
      walker.walkTo(found.floor.x, found.floor.z);
      return 'floor';
    },
    /** Walk up to something by name, for the buttons that do without pointing. */
    visit(target: ShopTarget) {
      const spot = spotFor(target);
      if (spot) walkUpTo(spot);
    },
    /** Feed a paper on this topic, in this language, out of the printer. Settles when it is out. */
    print(topic: Topic, language: Language) {
      return new Promise<void>((resolve) => {
        printing?.done();
        const map = new THREE.CanvasTexture(printedSheetCanvas(topic, language));
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        printedMap?.dispose();
        printedMap = map;
        paperMaterial.map = map;
        paperMaterial.needsUpdate = true;
        printing = { progress: 0, done: resolve };
        placeSheet(0);
      });
    },
    render(now: number) {
      if (disposed) return;
      // On a slow machine the room skips ahead rather than slowing down, as long as it manages ten frames a second.
      const delta = previousTime ? Math.min(0.1, Math.max(0, (now - previousTime) / 1000)) : 0;
      previousTime = now;
      const seconds = now / 1000;

      walker.update(delta, steady);
      camera.position.set(walker.position.x, EYE_HEIGHT + walker.bob, walker.position.y);
      camera.rotation.set(walker.pitch, walker.yaw, 0);

      // The printer waits for the visitor to come near the counter, so they see their paper come out.
      const atPrinter = !walker.guided || Math.hypot(walker.position.x - printerSpot.x, walker.position.y - printerSpot.z) < 1.6;
      if (printing && (steady || atPrinter)) {
        printing.progress = steady ? 1 : Math.min(1, printing.progress + delta / 1.3);
        // The sheet comes out in the short pushes of a printer's rollers.
        const eased = printing.progress + (steady ? 0 : Math.sin(printing.progress * Math.PI * 10) * 0.012);
        placeSheet(THREE.MathUtils.clamp(eased, 0, 1));
        if (printing.progress >= 1) {
          const { done } = printing;
          printing = null;
          done();
        }
      }
      // The printer's light blinks while it prints and glows steadily when pointed at.
      ledPulse = approach(ledPulse, printing || hovered === 'printer' ? 1 : 0, 8, delta);
      const blink = printing && !steady ? 0.6 + Math.sin(seconds * 22) * 0.4 : 1;
      ledMaterial.color.setRGB(0.2 + ledPulse * 0.2 * blink, 0.55 + ledPulse * 0.45 * blink, 0.32 + ledPulse * 0.2 * blink);

      stageGlow = approach(stageGlow, hovered === 'stage' ? 1 : 0, 5, delta);
      stageLight.intensity = (dark ? 5 : 3) + stageGlow * 5;

      for (const garment of garments) {
        if (steady) {
          garment.sway = 0;
          garment.velocity = 0;
        } else {
          // A damped pendulum, with a breath of air through the shop so it never hangs dead still.
          garment.velocity += (-garment.sway * 26 - garment.velocity * 2.4 + Math.sin(seconds * 0.9 + garment.phase) * 0.35) * delta;
          garment.sway += garment.velocity * delta;
        }
        garment.swing.rotation.z = garment.sway * 0.1;
        garment.swing.rotation.x = garment.sway * 0.04;
      }

      renderer.render(scene, camera);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      printing?.done();
      printing = null;
      printedMap?.dispose();
      books.dispose();
      resources.forEach((resource) => resource.dispose());
      resources.clear();
      renderer.dispose();
    },
    releaseContext: () => renderer.forceContextLoss(),
  };

  api.setAppearance({ dark: false });
  return api;
}

export type Shop = ReturnType<typeof createShop>;
