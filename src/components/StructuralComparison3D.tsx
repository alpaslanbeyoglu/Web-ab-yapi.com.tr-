import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Box,
  Move3d,
  Eye,
  LayoutGrid,
} from 'lucide-react';

export type StructuralTopicId = 'rebar' | 'concrete' | 'foundation' | 'shearwall';

export interface StructuralComparison3DProps {
  activeTopic: StructuralTopicId;
  onSelectTopic: (topic: StructuralTopicId) => void;
  language?: 'tr' | 'en' | 'ar';
}

const TOPICS_ORDER: StructuralTopicId[] = ['rebar', 'concrete', 'foundation', 'shearwall'];

const OVERVIEW_POSITIONS: Record<StructuralTopicId, [number, number]> = {
  rebar: [-4.2, -3.1],
  concrete: [4.2, -3.1],
  foundation: [-4.2, 3.1],
  shearwall: [4.2, 3.1],
};

// Reusable math helpers outside render loop (Zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();

// ---------------------------------------------------------------------------
// Procedural Canvas Textures (Zero external assets, SRGB + max anisotropy)
// ---------------------------------------------------------------------------
function makeLabelTexture(
  title: string,
  subtitle: string,
  accentHex: string,
  bgHex: string,
  maxAniso: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top accent hairline
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, canvas.width, 8);

  // Crisp subtle border
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.fillStyle = accentHex;
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, canvas.width / 2, 48);

  ctx.fillStyle = '#e7e5e4';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(subtitle, canvas.width / 2, 88);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  return tex;
}

function makeConcreteTexture(
  variant: 'old' | 'new',
  maxAniso: number
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const albedo = document.createElement('canvas');
  albedo.width = size;
  albedo.height = size;
  const aCtx = albedo.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bCtx = bump.getContext('2d')!;

  if (variant === 'old') {
    // Low-strength C14-C16: warm dusty gray, honeycomb voids, coarse gravel, cracks
    aCtx.fillStyle = '#8b8378';
    aCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // Deterministic pseudo-random helper
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Uneven blotches (poor compaction & segregation)
    for (let i = 0; i < 65; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 18 + rand() * 58;
      const g = aCtx.createRadialGradient(x, y, 2, x, y, r);
      const dark = rand() > 0.45;
      g.addColorStop(0, dark ? 'rgba(72, 62, 54, 0.28)' : 'rgba(176, 166, 150, 0.22)');
      g.addColorStop(1, 'rgba(139, 131, 120, 0)');
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Coarse unwashed gravel specks
    for (let i = 0; i < 240; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rx = 2 + rand() * 7;
      const ry = 2 + rand() * 6;
      const tone = 95 + Math.floor(rand() * 70);
      aCtx.fillStyle = `rgb(${tone + 10}, ${tone}, ${tone - 10})`;
      aCtx.beginPath();
      aCtx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      aCtx.fill();

      const bt = 145 + Math.floor(rand() * 60);
      bCtx.fillStyle = `rgb(${bt},${bt},${bt})`;
      bCtx.beginPath();
      bCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Deep air pockets / honeycomb voids
    for (let i = 0; i < 95; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 2 + rand() * 8.5;
      aCtx.fillStyle = 'rgba(38, 32, 28, 0.78)';
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      bCtx.fillStyle = '#181818';
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Subtle hairline structural cracks
    aCtx.strokeStyle = 'rgba(42, 26, 22, 0.82)';
    bCtx.strokeStyle = '#121212';
    const cracks = [
      [
        [60, 0],
        [88, 92],
        [72, 185],
        [118, 282],
        [98, 360],
      ],
      [
        [370, 512],
        [342, 415],
        [365, 315],
        [312, 228],
        [330, 150],
      ],
      [
        [185, 190],
        [238, 240],
        [262, 310],
      ],
    ];
    cracks.forEach((pts) => {
      aCtx.lineWidth = 3;
      bCtx.lineWidth = 4;
      aCtx.beginPath();
      bCtx.beginPath();
      pts.forEach(([x, y], idx) => {
        if (idx === 0) {
          aCtx.moveTo(x, y);
          bCtx.moveTo(x, y);
        } else {
          aCtx.lineTo(x, y);
          bCtx.lineTo(x, y);
        }
      });
      aCtx.stroke();
      bCtx.stroke();
    });
  } else {
    // High-strength C30+ architectural concrete: dense, smooth, fine uniform grain
    aCtx.fillStyle = '#b4b8bd';
    aCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#848484';
    bCtx.fillRect(0, 0, size, size);

    let seed = 8831;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Subtle homogeneous shading
    for (let i = 0; i < 40; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 30 + rand() * 80;
      const g = aCtx.createRadialGradient(x, y, 2, x, y, r);
      const lighter = rand() > 0.5;
      g.addColorStop(0, lighter ? 'rgba(218, 222, 228, 0.14)' : 'rgba(130, 136, 144, 0.14)');
      g.addColorStop(1, 'rgba(180, 184, 189, 0)');
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Fine calibrated aggregate matrix
    for (let i = 0; i < 700; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.7 + rand() * 1.6;
      const shade = 152 + Math.floor(rand() * 48);
      aCtx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 5})`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      const bt = 122 + Math.floor(rand() * 20);
      bCtx.fillStyle = `rgb(${bt},${bt},${bt})`;
      bCtx.fillRect(x, y, r, r);
    }

    // Crisp formwork architectural seam lines
    aCtx.strokeStyle = 'rgba(105, 112, 120, 0.25)';
    aCtx.lineWidth = 2;
    aCtx.strokeRect(20, 20, size - 40, size - 40);
    aCtx.beginPath();
    aCtx.moveTo(0, size / 2);
    aCtx.lineTo(size, size / 2);
    aCtx.stroke();

    // Very tiny scattered pinholes (realistic vibrated C30+)
    for (let i = 0; i < 24; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.8 + rand() * 1.4;
      aCtx.fillStyle = 'rgba(95, 100, 108, 0.45)';
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(albedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAniso;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

function makeSoilStrataTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#4c3f35');
  grad.addColorStop(0.26, '#5c4b3c');
  grad.addColorStop(0.27, '#463b32');
  grad.addColorStop(0.62, '#3d342d');
  grad.addColorStop(0.63, '#332e2a');
  grad.addColorStop(1.0, '#292522');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  let seed = 1973;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 320; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const rx = 2 + rand() * 8;
    const ry = 1 + rand() * 3.5;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(130, 112, 92, 0.25)' : 'rgba(20, 18, 16, 0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export const StructuralComparison3D: React.FC<StructuralComparison3DProps> = ({
  activeTopic,
  onSelectTopic,
  language = 'tr',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const [isOverview, setIsOverview] = useState<boolean>(false);
  const [isCutaway, setIsCutaway] = useState<boolean>(true);
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  const stateRef = useRef({
    activeTopic,
    isOverview,
    isCutaway,
  });
  stateRef.current = { activeTopic, isOverview, isCutaway };

  const onSelectTopicRef = useRef(onSelectTopic);
  onSelectTopicRef.current = onSelectTopic;

  const cameraGoalRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(0, 3.05, 7.2),
    target: new THREE.Vector3(0, 1.35, 0),
  });

  const requestRenderRef = useRef<() => void>(() => {});
  const syncSceneRef = useRef<() => void>(() => {});

  const focusCamera = (topic: StructuralTopicId, overview: boolean) => {
    if (overview) {
      cameraGoalRef.current.pos.set(0, 8.8, 13.8);
      cameraGoalRef.current.target.set(0, 0.9, 0.2);
    } else if (topic === 'rebar') {
      cameraGoalRef.current.pos.set(0.0, 2.75, 6.7);
      cameraGoalRef.current.target.set(0, 1.55, 0);
    } else if (topic === 'concrete') {
      cameraGoalRef.current.pos.set(0.25, 2.55, 6.2);
      cameraGoalRef.current.target.set(0, 1.18, 0);
    } else if (topic === 'foundation') {
      cameraGoalRef.current.pos.set(0.35, 2.85, 6.6);
      cameraGoalRef.current.target.set(0, 1.0, 0);
    } else {
      cameraGoalRef.current.pos.set(0.3, 3.0, 7.0);
      cameraGoalRef.current.target.set(0, 1.55, 0);
    }
    cameraGoalRef.current.active = true;
    requestRenderRef.current();
  };

  // Sync camera & visible bay whenever topic / overview changes
  useEffect(() => {
    syncSceneRef.current();
    focusCamera(activeTopic, isOverview);
  }, [activeTopic, isOverview]);

  useEffect(() => {
    syncSceneRef.current();
    requestRenderRef.current();
  }, [isCutaway]);

  const handleReset = () => {
    setIsCutaway(true);
    focusCamera(activeTopic, isOverview);
  };

  // Build Three.js Scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const probeGl = document.createElement('canvas').getContext('webgl2');
    const isSoftwareGl = (() => {
      if (!probeGl) return true;
      const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probeGl.RENDERER;
      const gpu = String(probeGl.getParameter(param) ?? '');
      probeGl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 320);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y pinch-zoom';
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Track disposables cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1A1C1E');
    scene.fog = new THREE.Fog('#1A1C1E', 18, 38);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(0, 2.75, 6.7);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.55, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = Math.PI * 0.12;
    controls.autoRotate = false;
    controls.update();

    // Studio Environment (PMREM + RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;

    // Balanced 3-Point Warm / Cool Studio Lighting Rig
    const keyLight = new THREE.DirectionalLight('#fff2df', 2.35);
    keyLight.position.set(8, 14, 10);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 36;
      keyLight.shadow.camera.left = -10;
      keyLight.shadow.camera.right = 10;
      keyLight.shadow.camera.top = 9;
      keyLight.shadow.camera.bottom = -9;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight('#d8e6f5', '#3e3832', 0.72);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#d8c4a6', 0.75);
    rimLight.position.set(-9, 6, -9);
    scene.add(rimLight);

    // -----------------------------------------------------------------------
    // Procedural Textures & PBR Materials
    // -----------------------------------------------------------------------
    const oldConcreteTex = makeConcreteTexture('old', maxAniso);
    const newConcreteTex = makeConcreteTexture('new', maxAniso);
    const soilTex = makeSoilStrataTexture(maxAniso);
    trackTex(oldConcreteTex.map);
    trackTex(oldConcreteTex.bumpMap);
    trackTex(newConcreteTex.map);
    trackTex(newConcreteTex.bumpMap);
    trackTex(soilTex);

    const deckMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#17191b', roughness: 0.9, metalness: 0.06 })
    );
    const plinthBodyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#24272a', roughness: 0.72, metalness: 0.14 })
    );
    const oldTrimMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#8C5E52', roughness: 0.48, metalness: 0.35 })
    );
    const newTrimMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#B88746', roughness: 0.32, metalness: 0.8 })
    );
    const dividerMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#3f4347', roughness: 0.6, metalness: 0.3 })
    );

    // Steel Materials
    const oldSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#80645a',
        roughness: 0.68,
        metalness: 0.46,
      })
    );
    const newSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#bcc4ce',
        roughness: 0.24,
        metalness: 0.9,
      })
    );
    const newStirrupMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#c99b5b',
        roughness: 0.28,
        metalness: 0.86,
      })
    );
    const steelPlateMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#32363b',
        roughness: 0.32,
        metalness: 0.82,
      })
    );

    // Concrete Materials
    const oldConcreteSolidMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: oldConcreteTex.map,
        bumpMap: oldConcreteTex.bumpMap,
        bumpScale: 0.035,
        roughness: 0.94,
        metalness: 0.02,
      })
    );
    const newConcreteSolidMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: newConcreteTex.map,
        bumpMap: newConcreteTex.bumpMap,
        bumpScale: 0.008,
        roughness: 0.56,
        metalness: 0.06,
      })
    );
    const oldConcreteShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#8e8478',
        roughness: 0.78,
        metalness: 0.02,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      })
    );
    const newConcreteShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#adb3ba',
        roughness: 0.48,
        metalness: 0.05,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      })
    );
    const concreteEdgeOldMat = trackMat(
      new THREE.LineBasicMaterial({ color: '#a17a6e', transparent: true, opacity: 0.5 })
    );
    const concreteEdgeNewMat = trackMat(
      new THREE.LineBasicMaterial({ color: '#d0a468', transparent: true, opacity: 0.55 })
    );

    // Soil / Foundation Materials
    const soilMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: soilTex,
        roughness: 0.96,
        metalness: 0.0,
      })
    );
    const soilTopMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#463b32',
        roughness: 0.96,
        metalness: 0.0,
      })
    );
    const grobetonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#8c8f94',
        roughness: 0.88,
        metalness: 0.02,
      })
    );
    const membraneMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#18191b',
        roughness: 0.36,
        metalness: 0.28,
      })
    );
    const dampSoilMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#2e2b29',
        roughness: 0.42,
        metalness: 0.15,
      })
    );

    // Helper: create a beveled museum pedestal with front nameplate
    const createPedestal = (
      x: number,
      title: string,
      subtitle: string,
      isNew: boolean
    ): THREE.Group => {
      const g = new THREE.Group();
      g.position.set(x, 0, 0);

      const base = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.55, 0.28, 2.35)), plinthBodyMat);
      base.position.y = 0.14;
      base.castShadow = !isSoftwareGl;
      base.receiveShadow = !isSoftwareGl;
      g.add(base);

      const topPlate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.42, 0.04, 2.22)),
        steelPlateMat
      );
      topPlate.position.y = 0.3;
      topPlate.receiveShadow = !isSoftwareGl;
      g.add(topPlate);

      const trim = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.59, 0.035, 2.39)),
        isNew ? newTrimMat : oldTrimMat
      );
      trim.position.y = 0.275;
      g.add(trim);

      const tex = trackTex(
        makeLabelTexture(
          title,
          subtitle,
          isNew ? '#D0A468' : '#b88374',
          '#1b1e21',
          maxAniso
        )
      );
      const plateMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.52,
          metalness: 0.15,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        })
      );
      const nameplate = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.9, 0.48)), plateMat);
      nameplate.position.set(0, 0.2, 1.24);
      nameplate.rotation.x = -0.35;
      g.add(nameplate);

      // Backing wedge behind angled nameplate
      const wedge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.94, 0.22, 0.14)), plinthBodyMat);
      wedge.position.set(0, 0.12, 1.19);
      g.add(wedge);

      return g;
    };

    const createDividerBar = (): THREE.Mesh => {
      const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.02, 2.2)), dividerMat);
      bar.position.set(0, 0.02, 0);
      return bar;
    };

    const addTranslucentShell = (
      parent: THREE.Group,
      w: number,
      h: number,
      d: number,
      yCenter: number,
      isNew: boolean
    ) => {
      const boxGeo = trackGeo(new THREE.BoxGeometry(w, h, d));
      const mesh = new THREE.Mesh(boxGeo, isNew ? newConcreteShellMat : oldConcreteShellMat);
      mesh.position.y = yCenter;
      mesh.renderOrder = 4;
      parent.add(mesh);

      const edges = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(boxGeo, 15)),
        isNew ? concreteEdgeNewMat : concreteEdgeOldMat
      );
      edges.position.y = yCenter;
      parent.add(edges);
    };

    // Studio Floor Deck (expanded for overview mode)
    const floorDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(30, 0.2, 26)), deckMat);
    floorDeck.position.y = -0.1;
    floorDeck.receiveShadow = !isSoftwareGl;
    scene.add(floorDeck);

    const grid = new THREE.GridHelper(26, 26, '#2f3338', '#222529');
    grid.position.y = 0.004;
    scene.add(grid);

    const bayGroups: Record<StructuralTopicId, THREE.Group> = {
      rebar: new THREE.Group(),
      concrete: new THREE.Group(),
      foundation: new THREE.Group(),
      shearwall: new THREE.Group(),
    };

    const lbl = {
      old: language === 'en' ? 'LEGACY SYSTEM' : language === 'ar' ? 'النظام القديم' : 'ESKİ UYGULAMA',
      new: language === 'en' ? 'AB YAPI · NEW' : language === 'ar' ? 'AB YAPI · حديث' : 'YENİ · AB YAPI',
      sub:
        language === 'en'
          ? {
              rebarOld: 'S220 · 25-30 cm',
              rebarNew: 'B420C · 8-10 cm',
              concreteOld: 'C14 - C16 · Low',
              concreteNew: 'C30+ / C40 · High',
              fdnOld: 'Isolated · Unsealed',
              fdnNew: 'Raft Slab · Tanking',
              wallOld: 'Weak Column · Open',
              wallNew: 'Shear Wall · Tied',
            }
          : language === 'ar'
          ? {
              rebarOld: 'S220 · 25-30 سم',
              rebarNew: 'B420C · 8-10 سم',
              concreteOld: 'C14 - C16 · ضعيف',
              concreteNew: 'C30+ / C40 · عالٍ',
              fdnOld: 'منفصل · غير معزول',
              fdnNew: 'حصيري · عزل مائي',
              wallOld: 'عمود نحيف · بلا قص',
              wallNew: 'جدار قص · محصور',
            }
          : {
              rebarOld: 'S220 · 25-30 cm',
              rebarNew: 'B420C · 8-10 cm',
              concreteOld: 'C14 - C16 · Düşük',
              concreteNew: 'C30+ / C40 · Yüksek',
              fdnOld: 'Münferit · Yalıtımsız',
              fdnNew: 'Radye Jeneral · Bohçalama',
              wallOld: 'Zayıf Kolon · Perdesiz',
              wallNew: 'Perde Duvar · Sargılı Düğüm',
            },
    };

    // -----------------------------------------------------------------------
    // BAY 01: DONATI ÇELİĞİ VE ETRİYE DÜZENİ (Smooth S220 vs Ribbed B420C)
    // -----------------------------------------------------------------------
    {
      const bay = bayGroups.rebar;
      bay.add(createDividerBar());

      // LEFT: OLD (Smooth S220, 4 thin bars, wide 90° open stirrups)
      const oldPed = createPedestal(-1.62, lbl.old, lbl.sub.rebarOld, false);
      bay.add(oldPed);

      const oldCol = new THREE.Group();
      oldCol.position.set(-1.62, 0.32, 0);
      addTranslucentShell(oldCol, 1.05, 2.55, 1.05, 1.275, false);

      const oldBarGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 2.7, 14));
      const oldOffsets: [number, number][] = [
        [-0.35, -0.35],
        [0.35, -0.35],
        [-0.35, 0.35],
        [0.35, 0.35],
      ];
      oldOffsets.forEach(([bx, bz]) => {
        const bar = new THREE.Mesh(oldBarGeo, oldSteelMat);
        bar.position.set(bx, 1.35, bz);
        bar.castShadow = !isSoftwareGl;
        oldCol.add(bar);
      });

      // Only 4 widely spaced smooth stirrups with 90° OPEN hooks
      const oldStirrupY = [0.35, 1.02, 1.69, 2.32];
      const oldPts = [
        new THREE.Vector3(-0.37, 0, -0.37),
        new THREE.Vector3(0.37, 0, -0.37),
        new THREE.Vector3(0.37, 0, 0.37),
        new THREE.Vector3(-0.37, 0, 0.37),
        new THREE.Vector3(-0.37, 0, -0.37),
        new THREE.Vector3(-0.56, 0, -0.37), // 90° open leg sticking out
      ];
      const oldStirrupGeo = trackGeo(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(oldPts, false, 'centripetal', 0.12), 40, 0.016, 8, false)
      );
      oldStirrupY.forEach((sy) => {
        const loop = new THREE.Mesh(oldStirrupGeo, oldSteelMat);
        loop.position.y = sy;
        loop.rotation.y = sy > 1.3 ? Math.PI : 0;
        loop.castShadow = !isSoftwareGl;
        oldCol.add(loop);
      });

      // Subtle rust corrosion patch on front corner bar
      const rustCollar = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.052, 0.048, 0.38, 10)),
        oldTrimMat
      );
      rustCollar.position.set(-0.35, 0.85, 0.35);
      oldCol.add(rustCollar);

      bay.add(oldCol);

      // RIGHT: NEW (Ribbed B420C, 8 thick bars with InstancedMesh physical ribs + 135° dense stirrups)
      const newPed = createPedestal(1.62, lbl.new, lbl.sub.rebarNew, true);
      bay.add(newPed);

      const newCol = new THREE.Group();
      newCol.position.set(1.62, 0.32, 0);
      addTranslucentShell(newCol, 1.12, 2.55, 1.12, 1.275, true);

      const newOffsets: [number, number][] = [
        [-0.38, -0.38],
        [0, -0.38],
        [0.38, -0.38],
        [-0.38, 0],
        [0.38, 0],
        [-0.38, 0.38],
        [0, 0.38],
        [0.38, 0.38],
      ];
      const newBarGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 2.74, 16));
      newOffsets.forEach(([bx, bz]) => {
        const bar = new THREE.Mesh(newBarGeo, newSteelMat);
        bar.position.set(bx, 1.37, bz);
        bar.castShadow = !isSoftwareGl;
        newCol.add(bar);
      });

      // Physical steel RIBS (nervür) along all 8 vertical bars via InstancedMesh
      const ribGeo = trackGeo(new THREE.TorusGeometry(0.053, 0.011, 6, 12));
      const ribCountPerBar = 24;
      const ribsMesh = new THREE.InstancedMesh(
        ribGeo,
        newSteelMat,
        newOffsets.length * ribCountPerBar
      );
      let ribIdx = 0;
      newOffsets.forEach(([bx, bz]) => {
        for (let k = 0; k < ribCountPerBar; k++) {
          _dummy.position.set(bx, 0.14 + k * 0.108, bz);
          _dummy.rotation.set(Math.PI / 2 + 0.24, 0, k % 2 === 0 ? 0.18 : -0.18);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          ribsMesh.setMatrixAt(ribIdx++, _dummy.matrix);
        }
      });
      ribsMesh.instanceMatrix.needsUpdate = true;
      ribsMesh.computeBoundingSphere();
      newCol.add(ribsMesh);

      // Dense seismic stirrups (sarılma bölgeleri bottom & top dense, middle moderate) with 135° hooks
      const newStirrupY = [
        0.16, 0.3, 0.44, 0.58, 0.72, 0.86,
        1.14, 1.42, 1.7,
        1.94, 2.08, 2.22, 2.36, 2.5,
      ];
      const newPts = [
        new THREE.Vector3(-0.31, 0, -0.31), // 135° inward seismic hook start
        new THREE.Vector3(-0.42, 0, -0.42),
        new THREE.Vector3(0.42, 0, -0.42),
        new THREE.Vector3(0.42, 0, 0.42),
        new THREE.Vector3(-0.42, 0, 0.42),
        new THREE.Vector3(-0.42, 0, -0.42),
        new THREE.Vector3(-0.27, 0, -0.27), // 135° inward hook end
      ];
      const newStirrupGeo = trackGeo(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(newPts, false, 'centripetal', 0.08), 52, 0.019, 8, false)
      );
      newStirrupY.forEach((sy, idx) => {
        const loop = new THREE.Mesh(newStirrupGeo, newStirrupMat);
        loop.position.y = sy;
        loop.rotation.y = (idx % 4) * (Math.PI / 2);
        loop.castShadow = !isSoftwareGl;
        newCol.add(loop);
      });

      // Internal diamond cross-tie (çiroz) in confinement zones
      const crosstieGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.78, 8));
      [0.3, 0.58, 1.42, 2.08, 2.36].forEach((cy) => {
        const tieX = new THREE.Mesh(crosstieGeo, newStirrupMat);
        tieX.rotation.z = Math.PI / 2;
        tieX.position.set(0, cy, 0);
        newCol.add(tieX);
      });

      bay.add(newCol);
      scene.add(bay);
    }

    // -----------------------------------------------------------------------
    // BAY 02: BETON SINIFI VE YÜK DİRENCİ (C14-C16 Porous vs C30+ Dense)
    // -----------------------------------------------------------------------
    {
      const bay = bayGroups.concrete;
      bay.add(createDividerBar());

      // LEFT: OLD (Low-strength porous concrete specimen + chipped corner + cracks)
      bay.add(createPedestal(-1.62, lbl.old, lbl.sub.concreteOld, false));
      const oldGroup = new THREE.Group();
      oldGroup.position.set(-1.62, 0.32, 0);

      // Lower steel seating plate
      const oldBasePlate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.56, 0.08, 1.56)),
        steelPlateMat
      );
      oldBasePlate.position.y = 0.04;
      oldGroup.add(oldBasePlate);

      // Main weathered porous concrete cube
      const oldCube = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.38, 1.38, 1.38)),
        oldConcreteSolidMat
      );
      oldCube.position.y = 0.77;
      oldCube.castShadow = !isSoftwareGl;
      oldCube.receiveShadow = !isSoftwareGl;
      oldGroup.add(oldCube);

      // Exposed loose coarse pebbles showing segregation
      const pebbleGeo = trackGeo(new THREE.DodecahedronGeometry(0.065, 0));
      const pebbleCoords: [number, number, number][] = [
        [-0.64, 0.35, 0.65],
        [-0.56, 0.25, 0.67],
        [0.58, 1.24, 0.64],
        [0.65, 1.15, 0.56],
        [0.66, 0.48, 0.63],
        [-0.66, 1.18, 0.58],
        [-0.38, 0.21, 0.66],
        [0.32, 0.24, 0.67],
      ];
      const pebbleMat = trackMat(
        new THREE.MeshStandardMaterial({ color: '#5c5349', roughness: 0.96, metalness: 0.0 })
      );
      pebbleCoords.forEach(([px, py, pz]) => {
        const p = new THREE.Mesh(pebbleGeo, pebbleMat);
        p.position.set(px, py, pz);
        p.scale.set(1.1, 0.75, 0.9);
        oldGroup.add(p);
      });

      // Chipped spalling scar at front-right upper corner
      const chipMat = trackMat(
        new THREE.MeshStandardMaterial({ color: '#473c35', roughness: 0.98, metalness: 0.0 })
      );
      const chip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.22, 0.24)), chipMat);
      chip.position.set(0.61, 1.38, 0.61);
      chip.rotation.set(0.18, 0.25, -0.14);
      oldGroup.add(chip);

      // Weak upper cap slightly tilted under compression
      const oldTopCap = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.48, 0.09, 1.48)),
        oldTrimMat
      );
      oldTopCap.position.y = 1.51;
      oldTopCap.rotation.z = -0.025;
      oldGroup.add(oldTopCap);

      // Recessed weak rebar exposed inside chipped corner
      const exposedBar = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 10)),
        oldSteelMat
      );
      exposedBar.position.set(0.61, 1.36, 0.61);
      oldGroup.add(exposedBar);

      bay.add(oldGroup);

      // RIGHT: NEW (Precision-cast C30+ high-strength concrete prism + lab platen press)
      bay.add(createPedestal(1.62, lbl.new, lbl.sub.concreteNew, true));
      const newGroup = new THREE.Group();
      newGroup.position.set(1.62, 0.32, 0);

      // Heavy machined compression base plate
      const newBasePlate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.64, 0.1, 1.64)),
        steelPlateMat
      );
      newBasePlate.position.y = 0.05;
      newGroup.add(newBasePlate);

      // Precision chamfered C30+ concrete cube (ExtrudeGeometry with clean bevel)
      const cubeShape = new THREE.Shape();
      const s = 0.67;
      cubeShape.moveTo(-s, -s);
      cubeShape.lineTo(s, -s);
      cubeShape.lineTo(s, s);
      cubeShape.lineTo(-s, s);
      cubeShape.closePath();

      const newCubeGeo = trackGeo(
        new THREE.ExtrudeGeometry(cubeShape, {
          depth: 1.32,
          bevelEnabled: true,
          bevelThickness: 0.045,
          bevelSize: 0.045,
          bevelSegments: 3,
        })
      );
      newCubeGeo.center();
      const newCube = new THREE.Mesh(newCubeGeo, newConcreteSolidMat);
      newCube.position.y = 0.8;
      newCube.castShadow = !isSoftwareGl;
      newCube.receiveShadow = !isSoftwareGl;
      newGroup.add(newCube);

      // Clean architectural bronze calibration ring band around midsection
      const calBand = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.46, 0.045, 1.46)),
        newTrimMat
      );
      calBand.position.y = 0.8;
      newGroup.add(calBand);

      // Top precision steel compression platen & hydraulic cylinder head
      const topPlaten = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.58, 0.1, 1.58)),
        steelPlateMat
      );
      topPlaten.position.y = 1.56;
      topPlaten.castShadow = !isSoftwareGl;
      newGroup.add(topPlaten);

      const loadHead = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.42, 0.5, 0.18, 28)),
        newSteelMat
      );
      loadHead.position.y = 1.7;
      loadHead.castShadow = !isSoftwareGl;
      newGroup.add(loadHead);

      const loadCollar = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 24)),
        newTrimMat
      );
      loadCollar.position.y = 1.87;
      newGroup.add(loadCollar);

      // 4 subtle machined corner alignment studs (lab testing rig silhouette)
      const studGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 1.78, 12));
      [
        [-0.76, -0.76],
        [0.76, -0.76],
        [-0.76, 0.76],
        [0.76, 0.76],
      ].forEach(([sx, sz]) => {
        const stud = new THREE.Mesh(studGeo, newSteelMat);
        stud.position.set(sx, 0.92, sz);
        newGroup.add(stud);
      });

      bay.add(newGroup);
      scene.add(bay);
    }

    // -----------------------------------------------------------------------
    // BAY 03: TEMEL SİSTEMİ (Isolated Shallow Footings vs Double-Mat Raft Slab)
    // -----------------------------------------------------------------------
    {
      const bay = bayGroups.foundation;
      bay.add(createDividerBar());

      const soilGeo = trackGeo(new THREE.BoxGeometry(2.15, 0.64, 1.85));
      const soilMats = [soilMat, soilMat, soilTopMat, soilTopMat, soilMat, soilMat];

      // LEFT: OLD (Unconnected shallow footings + damp seepage + no tie beam)
      bay.add(createPedestal(-1.62, lbl.old, lbl.sub.fdnOld, false));
      const oldFdn = new THREE.Group();
      oldFdn.position.set(-1.62, 0.32, 0);

      const oldSoil = new THREE.Mesh(soilGeo, soilMats);
      oldSoil.position.y = 0.32;
      oldSoil.receiveShadow = !isSoftwareGl;
      oldFdn.add(oldSoil);

      // Damp water ingress patches under shallow pads
      const dampPatch = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.17, 0.12, 1.87)),
        dampSoilMat
      );
      dampPatch.position.y = 0.57;
      oldFdn.add(dampPatch);

      // Two separate isolated shallow footing pads with gap (differential settlement risk)
      [-0.58, 0.58].forEach((fx, idx) => {
        const tilt = idx === 0 ? 0.035 : -0.02;
        const padGroup = new THREE.Group();
        padGroup.position.set(fx, 0.66, 0);
        padGroup.rotation.z = tilt;

        const pad = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.68, 0.24, 0.92)),
          oldConcreteSolidMat
        );
        pad.position.y = 0.12;
        pad.castShadow = !isSoftwareGl;
        padGroup.add(pad);

        const stubCol = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.28, 0.88, 0.28)),
          oldConcreteSolidMat
        );
        stubCol.position.y = 0.68;
        stubCol.castShadow = !isSoftwareGl;
        padGroup.add(stubCol);

        oldFdn.add(padGroup);
      });

      bay.add(oldFdn);

      // RIGHT: NEW (Lean concrete + Waterproof Membrane + Continuous Raft Slab + Double Rebar Mat)
      bay.add(createPedestal(1.62, lbl.new, lbl.sub.fdnNew, true));
      const newFdn = new THREE.Group();
      newFdn.position.set(1.62, 0.32, 0);

      const newSoil = new THREE.Mesh(soilGeo, soilMats);
      newSoil.position.y = 0.32;
      newSoil.receiveShadow = !isSoftwareGl;
      newFdn.add(newSoil);

      // Lean concrete layer (Grobeton)
      const grobeton = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.12, 0.09, 1.82)),
        grobetonMat
      );
      grobeton.position.y = 0.685;
      newFdn.add(grobeton);

      // Bituminous waterproofing membrane (Bohçalama)
      const membrane = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.08, 0.045, 1.78)),
        membraneMat
      );
      membrane.position.y = 0.752;
      newFdn.add(membrane);

      // Continuous thick Radye Jeneral foundation slab (cutaway shell reveals double mat inside!)
      const raftBody = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.0, 0.42, 1.7)),
        newConcreteShellMat
      );
      raftBody.position.y = 0.985;
      raftBody.renderOrder = 4;
      newFdn.add(raftBody);

      const raftEdges = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.0, 0.42, 1.7), 15)),
        concreteEdgeNewMat
      );
      raftEdges.position.y = 0.985;
      newFdn.add(raftEdges);

      // Double-layer rebar mat (çift hasır donatı) clearly visible inside raft slab
      const matBarXGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.017, 1.88, 8));
      const matBarZGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.017, 1.58, 8));
      [0.86, 1.11].forEach((ly) => {
        for (let iz = -0.68; iz <= 0.681; iz += 0.226) {
          const bx = new THREE.Mesh(matBarXGeo, newStirrupMat);
          bx.rotation.z = Math.PI / 2;
          bx.position.set(0, ly, iz);
          newFdn.add(bx);
        }
        for (let ix = -0.84; ix <= 0.841; ix += 0.28) {
          const bz = new THREE.Mesh(matBarZGeo, newSteelMat);
          bz.rotation.x = Math.PI / 2;
          bz.position.set(ix, ly + 0.018, 0);
          newFdn.add(bz);
        }
      });

      // Solid starter column piers with protruding ribbed starter bars (filiz donatı)
      [-0.56, 0.56].forEach((cx) => {
        const pier = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.36, 0.54, 0.36)),
          newConcreteSolidMat
        );
        pier.position.set(cx, 1.46, 0);
        pier.castShadow = !isSoftwareGl;
        newFdn.add(pier);

        const filizGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 10));
        [
          [-0.1, -0.1],
          [0.1, -0.1],
          [-0.1, 0.1],
          [0.1, 0.1],
        ].forEach(([fx, fz]) => {
          const filiz = new THREE.Mesh(filizGeo, newSteelMat);
          filiz.position.set(cx + fx, 1.88, fz);
          newFdn.add(filiz);
        });
      });

      bay.add(newFdn);
      scene.add(bay);
    }

    // -----------------------------------------------------------------------
    // BAY 04: PERDE DUVAR VE KOLON-KİRİŞ BİRLEŞİM (Weak Frame vs Shear Wall)
    // -----------------------------------------------------------------------
    {
      const bay = bayGroups.shearwall;
      bay.add(createDividerBar());

      // LEFT: OLD (Slender column + deep heavy beam, no shear wall, sparse joint)
      bay.add(createPedestal(-1.62, lbl.old, lbl.sub.wallOld, false));
      const oldFrame = new THREE.Group();
      oldFrame.position.set(-1.62, 0.32, 0);

      // Thin base plinth slab
      const oldFloor = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.05, 0.14, 1.4)),
        oldConcreteSolidMat
      );
      oldFloor.position.y = 0.07;
      oldFrame.add(oldFloor);

      // Slender vulnerable left & right columns
      [-0.78, 0.78].forEach((cx) => {
        const slenderCol = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.24, 2.05, 0.24)),
          oldConcreteSolidMat
        );
        slenderCol.position.set(cx, 1.16, 0);
        slenderCol.castShadow = !isSoftwareGl;
        oldFrame.add(slenderCol);

        // Diagonal shear damage accent band near top joint
        const dmg = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.26, 0.06, 0.26)),
          oldTrimMat
        );
        dmg.position.set(cx, 1.85, 0);
        dmg.rotation.z = cx < 0 ? 0.42 : -0.42;
        oldFrame.add(dmg);
      });

      // Disproportionately deep heavy beam (güçlü kiriş / zayıf kolon)
      const heavyBeam = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.92, 0.56, 0.28)),
        oldConcreteSolidMat
      );
      heavyBeam.position.set(0, 2.02, 0);
      heavyBeam.castShadow = !isSoftwareGl;
      oldFrame.add(heavyBeam);

      // Unconfined empty joint indicator bars at left corner
      const looseBarGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.7, 8));
      [-0.84, -0.72].forEach((lx) => {
        const lb = new THREE.Mesh(looseBarGeo, oldSteelMat);
        lb.position.set(lx, 2.02, 0.16);
        oldFrame.add(lb);
      });

      bay.add(oldFrame);

      // RIGHT: NEW (Continuous Shear Wall + Strong Column / Confined Joint Cage)
      bay.add(createPedestal(1.62, lbl.new, lbl.sub.wallNew, true));
      const newFrame = new THREE.Group();
      newFrame.position.set(1.62, 0.32, 0);

      // Rigid floor slab
      const newFloor = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.12, 0.18, 1.5)),
        newConcreteSolidMat
      );
      newFloor.position.y = 0.09;
      newFloor.castShadow = !isSoftwareGl;
      newFrame.add(newFloor);

      // Continuous Reinforced Concrete Shear Wall (left/back spanning core)
      const shearWall = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.32, 2.18, 1.28)),
        newConcreteSolidMat
      );
      shearWall.position.set(-0.76, 1.27, 0);
      shearWall.castShadow = !isSoftwareGl;
      shearWall.receiveShadow = !isSoftwareGl;
      newFrame.add(shearWall);

      // Shear wall boundary-zone steel bar reveal strip
      const wallEdgeBarGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 2.12, 10));
      [-0.83, -0.69].forEach((wx) => {
        const wb = new THREE.Mesh(wallEdgeBarGeo, newStirrupMat);
        wb.position.set(wx, 1.27, 0.66);
        newFrame.add(wb);
      });

      // Right Strong Column (cutaway upper joint shows confined steel!)
      const lowerCol = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.46, 1.58, 0.46)),
        newConcreteSolidMat
      );
      lowerCol.position.set(0.76, 0.97, 0);
      lowerCol.castShadow = !isSoftwareGl;
      newFrame.add(lowerCol);

      // Cutaway confined joint zone box
      const jointShell = new THREE.Group();
      jointShell.position.set(0.76, 1.76, 0);
      addTranslucentShell(jointShell, 0.46, 0.62, 0.46, 0.31, true);

      // Dense internal joint stirrups (düğüm noktası sargı etriyeleri)
      const jointPts = [
        new THREE.Vector3(-0.18, 0, -0.18),
        new THREE.Vector3(0.18, 0, -0.18),
        new THREE.Vector3(0.18, 0, 0.18),
        new THREE.Vector3(-0.18, 0, 0.18),
        new THREE.Vector3(-0.18, 0, -0.18),
      ];
      const jointStirrupGeo = trackGeo(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(jointPts, false, 'centripetal', 0.06), 32, 0.015, 6, false)
      );
      [0.08, 0.19, 0.3, 0.41, 0.52].forEach((jy) => {
        const jLoop = new THREE.Mesh(jointStirrupGeo, newStirrupMat);
        jLoop.position.y = jy;
        jointShell.add(jLoop);
      });

      const jBarGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 10));
      [
        [-0.14, -0.14],
        [0.14, -0.14],
        [-0.14, 0.14],
        [0.14, 0.14],
      ].forEach(([jx, jz]) => {
        const jb = new THREE.Mesh(jBarGeo, newSteelMat);
        jb.position.set(jx, 0.31, jz);
        jointShell.add(jb);
      });
      newFrame.add(jointShell);

      // Proportioned ductile beam (güçlü kolon / zayıf kiriş)
      const ductileBeam = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.76, 0.36, 0.32)),
        newConcreteSolidMat
      );
      ductileBeam.position.set(0.0, 2.04, 0);
      ductileBeam.castShadow = !isSoftwareGl;
      newFrame.add(ductileBeam);

      // Bronze engineering accent trim highlighting continuous rigid frame
      const beamTrim = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.88, 0.035, 0.36)),
        newTrimMat
      );
      beamTrim.position.set(0.0, 2.23, 0);
      newFrame.add(beamTrim);

      bay.add(newFrame);
      scene.add(bay);
    }

    // Apply initial visibility & cutaway state
    const syncScene = () => {
      const { activeTopic: topic, isOverview: overview, isCutaway: cutaway } = stateRef.current;

      // Toggle concrete ghosted shell vs semi-solid concrete encasement
      oldConcreteShellMat.opacity = cutaway ? 0.16 : 0.66;
      newConcreteShellMat.opacity = cutaway ? 0.18 : 0.68;

      TOPICS_ORDER.forEach((id) => {
        const grp = bayGroups[id];
        if (overview) {
          grp.visible = true;
          const [ox, oz] = OVERVIEW_POSITIONS[id];
          grp.position.set(ox, 0, oz);
        } else {
          grp.visible = id === topic;
          grp.position.set(0, 0, 0);
        }
      });
    };

    syncSceneRef.current = syncScene;
    syncScene();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycast click support in Overview mode so clicking any 3D bay focuses it!
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!stateRef.current.isOverview) return;
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist > 6) return; // ignore drags

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      for (const id of TOPICS_ORDER) {
        const hits = raycaster.intersectObject(bayGroups[id], true);
        if (hits.length > 0) {
          setIsOverview(false);
          onSelectTopicRef.current(id);
          return;
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // On-demand Render Loop with software WebGL fence sync pacing
    let isDisposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    let isUserDragging = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          gl.deleteSync(sync);
          return;
        }
        const st = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        if (isDisposed) return;

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        let needsMore = false;

        if (cameraGoalRef.current.active && !isUserDragging) {
          _targetPos.copy(cameraGoalRef.current.pos);
          _targetLook.copy(cameraGoalRef.current.target);

          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 6.2, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 6.2, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 6.2, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 6.2, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 6.2, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 6.2, dt);

          const posDist = camera.position.distanceTo(_targetPos);
          const tgtDist = controls.target.distanceTo(_targetLook);
          if (posDist < 0.02 && tgtDist < 0.02) {
            cameraGoalRef.current.active = false;
          } else {
            needsMore = true;
          }
        }

        if (controls.update()) {
          needsMore = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (isDisposed) return;
          if (renderDirty || needsMore) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    requestRenderRef.current = requestRender;

    const onControlStart = () => {
      isUserDragging = true;
      cameraGoalRef.current.active = false;
    };
    const onControlEnd = () => {
      isUserDragging = false;
    };
    const onControlChange = () => {
      requestRender();
    };

    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);
    controls.addEventListener('change', onControlChange);

    const resizeObserver = new ResizeObserver((entries) => {
      if (isDisposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Initial render
    requestRender();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // Rebuild scene only on language change so pedestal engravings update cleanly
  }, [language]);

  const labels = {
    tr: {
      badge: 'Eski ve Yeni Taşıyıcı Sistem Kıyaslaması',
      hint: 'Döndürmek için sürükleyin · Yakınlaştırmak için kaydırın',
      overviewHint: 'Yakından incelemek için bir 3B bloğa tıklayın',
      overview: '4’lü Vitrin',
      single: 'Yakın Kıyaslama',
      cutawayOn: 'Betonu Dolgu Yap',
      cutawayOff: 'Kesit Görünümü',
      reset: 'Sıfırla',
      hideHud: 'Gizle',
      showHud: '3B Kontroller',
      topicTabs: {
        rebar: '01 · Donatı',
        concrete: '02 · Beton',
        foundation: '03 · Temel',
        shearwall: '04 · Perde',
      },
      fallbackTitle: '3B Kıyaslama Önizlemesi Kullanılamıyor',
      fallbackDesc: 'Cihazınızda donanım hızlandırmalı WebGL desteklenmediği için aşağıdaki teknik karşılaştırma kartlarını inceleyebilirsiniz.',
    },
    en: {
      badge: 'Legacy vs. Modern Structural Comparison',
      hint: 'Drag to orbit · Scroll or pinch to zoom',
      overviewHint: 'Click any 3D specimen bay to inspect closely',
      overview: 'All 4 Overview',
      single: 'Single Pair',
      cutawayOn: 'Show Concrete',
      cutawayOff: 'X-Ray Cutaway',
      reset: 'Reset',
      hideHud: 'Hide',
      showHud: '3D Controls',
      topicTabs: {
        rebar: '01 · Rebar',
        concrete: '02 · Concrete',
        foundation: '03 · Foundation',
        shearwall: '04 · Shear Wall',
      },
      fallbackTitle: '3D Comparison Unavailable',
      fallbackDesc: 'WebGL is unavailable on this browser. Please review the technical comparison cards below.',
    },
    ar: {
      badge: 'مقارنة النظام الإنشائي القديم والحديث',
      hint: 'اسحب للتدوير · كبّر بالإصبعين',
      overviewHint: 'انقر على أي نموذج للفحص عن قرب',
      overview: 'عرض الأربعة',
      single: 'مقارنة مركّزة',
      cutawayOn: 'إظهار الخرسانة',
      cutawayOff: 'عرض مقطعي',
      reset: 'إعادة ضبط',
      hideHud: 'إخفاء',
      showHud: 'أدوات العرض',
      topicTabs: {
        rebar: '01 · التسليح',
        concrete: '02 · الخرسانة',
        foundation: '03 · الأساس',
        shearwall: '04 · جدار القص',
      },
      fallbackTitle: 'المعاينة ثلاثية الأبعاد غير متاحة',
      fallbackDesc: 'المتصفح الحالي لا يدعم WebGL. يمكنك مراجعة بطاقات المقارنة الفنية أدناه.',
    },
  }[language] || {
    badge: 'Eski ve Yeni Taşıyıcı Sistem Kıyaslaması',
    hint: 'Döndürmek için sürükleyin · Yakınlaştırmak için kaydırın',
    overviewHint: 'Yakından incelemek için bir 3B bloğa tıklayın',
    overview: '4’lü Vitrin',
    single: 'Yakın Kıyaslama',
    cutawayOn: 'Betonu Dolgu Yap',
    cutawayOff: 'Kesit Görünümü',
    reset: 'Sıfırla',
    hideHud: 'Gizle',
    showHud: '3B Kontroller',
    topicTabs: {
      rebar: '01 · Donatı',
      concrete: '02 · Beton',
      foundation: '03 · Temel',
      shearwall: '04 · Perde',
    },
    fallbackTitle: '3B Kıyaslama Önizlemesi Kullanılamıyor',
    fallbackDesc: 'Cihazınızda donanım hızlandırmalı WebGL desteklenmediği için aşağıdaki teknik karşılaştırma kartlarını inceleyebilirsiniz.',
  };

  if (webglError) {
    return (
      <div className="w-full h-[380px] sm:h-[460px] rounded-2xl bg-[#1A1C1E] border border-stone-800 flex flex-col items-center justify-center p-6 text-center text-stone-300 space-y-2">
        <Box className="w-8 h-8 text-amber-500" aria-hidden="true" />
        <p className="font-semibold text-sm text-white">{labels.fallbackTitle}</p>
        <p className="text-xs text-stone-400 max-w-sm">{labels.fallbackDesc}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] sm:h-[470px] lg:h-[510px] rounded-2xl overflow-hidden bg-[#1A1C1E] border border-stone-800 select-none">
      {/* Isolated WebGL Mount Point (Zero React children inside mountRef) */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={labels.badge}
      />

      {/* Minimal Top Bar (Solid surface, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <div className="bg-[#181B1F]/95 border border-stone-700/80 rounded-lg px-3 py-1.5 inline-flex items-center gap-2">
          <Move3d className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold text-stone-100">
            {labels.badge}
          </span>
        </div>

        <span className="hidden sm:inline-block bg-[#181B1F]/90 border border-stone-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-400">
          {isOverview ? labels.overviewHint : labels.hint}
        </span>
      </div>

      {/* Collapsible Bottom Control Dock (Zero viewport clutter, solid rgba surface) */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-center pointer-events-none">
        {isDockCollapsed ? (
          <button
            type="button"
            onClick={() => setIsDockCollapsed(false)}
            className="pointer-events-auto bg-[#181B1F]/95 hover:bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-3.5 py-2 text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>{labels.showHud}</span>
          </button>
        ) : (
          <div className="pointer-events-auto bg-[#181B1F]/95 border border-stone-700/90 rounded-xl p-1.5 sm:p-2 flex flex-wrap items-center justify-center gap-1.5 shadow-xl max-w-full">
            {/* 4 Topic Selectors */}
            <div className="flex items-center gap-1 pr-1.5 border-r border-stone-700/80 overflow-x-auto max-w-full">
              {TOPICS_ORDER.map((id) => {
                const isActive = !isOverview && activeTopic === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setIsOverview(false);
                      onSelectTopic(id);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-amber-600 text-white'
                        : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                    }`}
                  >
                    {labels.topicTabs[id]}
                  </button>
                );
              })}
            </div>

            {/* 4-Box Gallery Overview Toggle */}
            <button
              type="button"
              onClick={() => setIsOverview((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isOverview
                  ? 'bg-teal-800 text-white'
                  : 'bg-stone-800/80 text-stone-200 hover:bg-stone-700'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isOverview ? labels.single : labels.overview}</span>
            </button>

            {/* Concrete Cutaway / X-Ray Toggle */}
            <button
              type="button"
              onClick={() => setIsCutaway((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isCutaway
                  ? 'bg-stone-800/80 text-amber-400 hover:bg-stone-700'
                  : 'bg-stone-800/80 text-stone-200 hover:bg-stone-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isCutaway ? labels.cutawayOn : labels.cutawayOff}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
              title={labels.reset}
              aria-label={labels.reset}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsDockCollapsed(true)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
              title={labels.hideHud}
              aria-label={labels.hideHud}
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
