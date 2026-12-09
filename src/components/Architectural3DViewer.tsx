import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Layers,
  Eye,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Box,
  Move3d,
} from 'lucide-react';

export type CameraPreset = 'facade' | 'foundation' | 'aerial';

interface Architectural3DViewerProps {
  externalPreset?: CameraPreset;
  externalExploded?: boolean;
  externalXray?: boolean;
  language?: 'tr' | 'en' | 'ar';
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  facade: { pos: [9.8, 6.2, 10.6], target: [0, 3.6, 0] },
  foundation: { pos: [8.4, 2.5, 8.6], target: [0, 1.4, 0] },
  aerial: { pos: [10.5, 11.8, 10.5], target: [0, 3.2, 0] },
};

export const Architectural3DViewer: React.FC<Architectural3DViewerProps> = ({
  externalPreset,
  externalExploded,
  externalXray,
  language = 'tr',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const [preset, setPreset] = useState<CameraPreset>('facade');
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [isXray, setIsXray] = useState<boolean>(false);
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Sync optional external triggers from parent section cards
  useEffect(() => {
    if (externalPreset !== undefined) setPreset(externalPreset);
  }, [externalPreset]);

  useEffect(() => {
    if (externalExploded !== undefined) setIsExploded(externalExploded);
  }, [externalExploded]);

  useEffect(() => {
    if (externalXray !== undefined) setIsXray(externalXray);
  }, [externalXray]);

  // Mutable animation target refs read cleanly inside Three.js loop
  const targetExplodeRef = useRef<number>(0);
  const targetXrayRef = useRef<number>(0);
  const targetCameraRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.facade.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.facade.target),
  });
  const requestRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    targetExplodeRef.current = isExploded ? 1 : 0;
    requestRenderRef.current();
  }, [isExploded]);

  useEffect(() => {
    targetXrayRef.current = isXray ? 1 : 0;
    requestRenderRef.current();
  }, [isXray]);

  const applyCameraPreset = (next: CameraPreset) => {
    setPreset(next);
    const cfg = CAMERA_PRESETS[next];
    targetCameraRef.current.pos.set(...cfg.pos);
    targetCameraRef.current.target.set(...cfg.target);
    targetCameraRef.current.active = true;
    requestRenderRef.current();
  };

  useEffect(() => {
    if (externalPreset) {
      const cfg = CAMERA_PRESETS[externalPreset];
      targetCameraRef.current.pos.set(...cfg.pos);
      targetCameraRef.current.target.set(...cfg.target);
      targetCameraRef.current.active = true;
      requestRenderRef.current();
    }
  }, [externalPreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    const gl = renderer.getContext();
    const dbgInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererString = dbgInfo
      ? String(gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL) ?? '')
      : '';
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);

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

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#111315');
    scene.fog = new THREE.Fog('#111315', 22, 46);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.facade.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.facade.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 7.5;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = Math.PI * 0.12;
    controls.autoRotate = false;
    controls.update();

    // Environment & Lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;

    const keyLight = new THREE.DirectionalLight('#fff4e2', 2.2);
    keyLight.position.set(10, 16, 9);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 36;
      keyLight.shadow.camera.left = -8;
      keyLight.shadow.camera.right = 8;
      keyLight.shadow.camera.top = 11;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight('#dbeafe', '#44403c', 0.65);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#bae6fd', 0.65);
    rimLight.position.set(-9, 8, -10);
    scene.add(rimLight);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Materials
    const plinthMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#1b1e22',
        roughness: 0.88,
        metalness: 0.08,
      })
    );
    const raftConcreteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#6b7280',
        roughness: 0.78,
        metalness: 0.05,
      })
    );
    const rebarAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#d97706',
        roughness: 0.35,
        metalness: 0.82,
      })
    );
    const structuralConcreteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#9ca3af',
        roughness: 0.64,
        metalness: 0.05,
      })
    );
    const slabEdgeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#57534e',
        roughness: 0.7,
        metalness: 0.1,
      })
    );
    const travertineMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#e8e0d2',
        roughness: 0.58,
        metalness: 0.04,
        transparent: true,
        opacity: 1,
      })
    );
    const bronzeMullionMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#292524',
        roughness: 0.3,
        metalness: 0.78,
        transparent: true,
        opacity: 1,
      })
    );
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#8fd3df',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        envMapIntensity: 1.2,
      })
    );
    const balconyGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#99f6e4',
        roughness: 0.1,
        metalness: 0.1,
        transparent: true,
        opacity: 0.36,
        envMapIntensity: 1.1,
      })
    );
    const roofDarkMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#26292e',
        roughness: 0.45,
        metalness: 0.45,
      })
    );
    const warmInteriorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        emissive: '#d97706',
        emissiveIntensity: 0.35,
        roughness: 0.5,
      })
    );

    // Master building root anchored at y = 0
    const buildingGroup = new THREE.Group();
    scene.add(buildingGroup);

    // 1. Ground Urban Parcel Plinth (y <= 0)
    const groundGroup = new THREE.Group();
    const plinth = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(10.8, 0.28, 9.6)), plinthMat);
    plinth.position.set(0, -0.14, 0);
    plinth.receiveShadow = !isSoftwareGl;
    groundGroup.add(plinth);

    const gridHelper = new THREE.GridHelper(10.6, 12, '#334155', '#1f2937');
    gridHelper.position.y = 0.005;
    groundGroup.add(gridHelper);
    buildingGroup.add(groundGroup);

    // 2. Radye Jeneral Temel (Foundation Layer)
    const foundationGroup = new THREE.Group();
    const raftSlab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.8, 0.52, 4.8)),
      raftConcreteMat
    );
    raftSlab.position.set(0, 0.26, 0);
    raftSlab.castShadow = !isSoftwareGl;
    raftSlab.receiveShadow = !isSoftwareGl;
    foundationGroup.add(raftSlab);

    // Steel rebar perimeter bands highlighting raft mat reinforcement
    const rebarTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.88, 0.08, 4.88)),
      rebarAccentMat
    );
    rebarTrim.position.set(0, 0.38, 0);
    foundationGroup.add(rebarTrim);

    const rebarTrimBottom = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.88, 0.07, 4.88)),
      rebarAccentMat
    );
    rebarTrimBottom.position.set(0, 0.14, 0);
    foundationGroup.add(rebarTrimBottom);
    buildingGroup.add(foundationGroup);

    // 3. C30+ Concrete Shear Core & Column Grid
    const coreGroup = new THREE.Group();
    const storyHeight = 1.42;
    const numStories = 5;
    const totalFrameHeight = storyHeight * numStories;
    const baseFrameY = 0.52;

    // Central elevator/stair shear core
    const centralCore = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.5, totalFrameHeight, 1.35)),
      structuralConcreteMat
    );
    centralCore.position.set(0, baseFrameY + totalFrameHeight / 2, -0.2);
    centralCore.castShadow = !isSoftwareGl;
    centralCore.receiveShadow = !isSoftwareGl;
    coreGroup.add(centralCore);

    // Interior warm stairwell light strip visible in X-Ray mode
    const coreGlow = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.45, totalFrameHeight - 0.5, 0.45)),
      warmInteriorMat
    );
    coreGlow.position.set(0, baseFrameY + totalFrameHeight / 2, -0.2);
    coreGroup.add(coreGlow);

    // Seismic Shear Walls (Perde Duvarlar)
    const shearWallGeo = trackGeo(new THREE.BoxGeometry(0.28, totalFrameHeight, 1.45));
    const shearWallPositions: [number, number][] = [
      [-2.35, -0.1],
      [2.35, -0.1],
    ];
    shearWallPositions.forEach(([x, z]) => {
      const wall = new THREE.Mesh(shearWallGeo, structuralConcreteMat);
      wall.position.set(x, baseFrameY + totalFrameHeight / 2, z);
      wall.castShadow = !isSoftwareGl;
      wall.receiveShadow = !isSoftwareGl;
      coreGroup.add(wall);
    });

    // 8 Perimeter C30+ Columns
    const colGeo = trackGeo(new THREE.BoxGeometry(0.32, totalFrameHeight, 0.32));
    const colCoords: [number, number][] = [
      [-2.35, 1.82],
      [-0.85, 1.82],
      [0.85, 1.82],
      [2.35, 1.82],
      [-2.35, -1.82],
      [-0.85, -1.82],
      [0.85, -1.82],
      [2.35, -1.82],
    ];
    colCoords.forEach(([x, z]) => {
      const col = new THREE.Mesh(colGeo, structuralConcreteMat);
      col.position.set(x, baseFrameY + totalFrameHeight / 2, z);
      col.castShadow = !isSoftwareGl;
      col.receiveShadow = !isSoftwareGl;
      coreGroup.add(col);
    });
    buildingGroup.add(coreGroup);

    // 4. Individual Floor Slabs + Envelopes (for Smooth Exploded View)
    const floorLevels: {
      group: THREE.Group;
      baseY: number;
      explodeOffset: number;
      envelopeGroup: THREE.Group;
    }[] = [];

    const slabGeo = trackGeo(new THREE.BoxGeometry(5.1, 0.2, 4.05));
    const slabBandGeo = trackGeo(new THREE.BoxGeometry(5.14, 0.08, 4.09));
    const cornerPierGeo = trackGeo(new THREE.BoxGeometry(0.56, storyHeight - 0.2, 0.44));
    const sideSpandrelGeo = trackGeo(new THREE.BoxGeometry(0.34, storyHeight - 0.2, 3.35));
    const frontGlassGeo = trackGeo(new THREE.BoxGeometry(4.15, storyHeight - 0.34, 0.06));
    const mullionVGeo = trackGeo(new THREE.BoxGeometry(0.07, storyHeight - 0.28, 0.1));
    const balconyFloorGeo = trackGeo(new THREE.BoxGeometry(2.6, 0.12, 0.72));
    const balconyRailGeo = trackGeo(new THREE.BoxGeometry(2.6, 0.44, 0.05));
    const balconyCapGeo = trackGeo(new THREE.BoxGeometry(2.64, 0.04, 0.07));

    for (let i = 0; i < numStories; i++) {
      const floorGroup = new THREE.Group();
      const floorBaseY = baseFrameY + i * storyHeight;
      floorGroup.position.y = floorBaseY;

      // Structural slab at top of this story
      const slab = new THREE.Mesh(slabGeo, structuralConcreteMat);
      slab.position.set(0, storyHeight - 0.1, 0);
      slab.castShadow = !isSoftwareGl;
      slab.receiveShadow = !isSoftwareGl;
      floorGroup.add(slab);

      const band = new THREE.Mesh(slabBandGeo, slabEdgeMat);
      band.position.set(0, storyHeight - 0.1, 0);
      floorGroup.add(band);

      // Architectural Envelope Group (travertine piers, bronze mullions, glass, balconies)
      const envelopeGroup = new THREE.Group();
      const midY = (storyHeight - 0.2) / 2;

      // Corner Travertine Stone Piers (front and back)
      const pierPositions: [number, number][] = [
        [-2.27, 1.84],
        [2.27, 1.84],
        [-2.27, -1.84],
        [2.27, -1.84],
      ];
      pierPositions.forEach(([px, pz]) => {
        const pier = new THREE.Mesh(cornerPierGeo, travertineMat);
        pier.position.set(px, midY, pz);
        pier.castShadow = !isSoftwareGl;
        pier.receiveShadow = !isSoftwareGl;
        envelopeGroup.add(pier);
      });

      // Side Travertine Wall Cladding
      const leftWall = new THREE.Mesh(sideSpandrelGeo, travertineMat);
      leftWall.position.set(-2.42, midY, 0);
      leftWall.castShadow = !isSoftwareGl;
      envelopeGroup.add(leftWall);

      const rightWall = new THREE.Mesh(sideSpandrelGeo, travertineMat);
      rightWall.position.set(2.42, midY, 0);
      rightWall.castShadow = !isSoftwareGl;
      envelopeGroup.add(rightWall);

      // Front & Back Curtain Glazing + Bronze Mullions
      [1.92, -1.92].forEach((fz) => {
        const glass = new THREE.Mesh(frontGlassGeo, glassMat);
        glass.position.set(0, midY, fz);
        envelopeGroup.add(glass);

        [-1.35, -0.45, 0.45, 1.35].forEach((mx) => {
          const mullion = new THREE.Mesh(mullionVGeo, bronzeMullionMat);
          mullion.position.set(mx, midY, fz);
          envelopeGroup.add(mullion);
        });
      });

      // Upper residential floors (stories 1..4) get cantilevered glass balconies
      if (i >= 1) {
        const balconyFloor = new THREE.Mesh(balconyFloorGeo, travertineMat);
        balconyFloor.position.set(0, 0.06, 2.34);
        balconyFloor.castShadow = !isSoftwareGl;
        envelopeGroup.add(balconyFloor);

        const balconyGlass = new THREE.Mesh(balconyRailGeo, balconyGlassMat);
        balconyGlass.position.set(0, 0.34, 2.68);
        envelopeGroup.add(balconyGlass);

        const balconyCap = new THREE.Mesh(balconyCapGeo, bronzeMullionMat);
        balconyCap.position.set(0, 0.56, 2.68);
        envelopeGroup.add(balconyCap);
      } else {
        // Ground Floor Lobby Entrance Canopy
        const canopy = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.4, 0.14, 0.85)),
          bronzeMullionMat
        );
        canopy.position.set(0, storyHeight - 0.28, 2.38);
        envelopeGroup.add(canopy);
      }

      floorGroup.add(envelopeGroup);
      buildingGroup.add(floorGroup);

      floorLevels.push({
        group: floorGroup,
        baseY: floorBaseY,
        explodeOffset: 0.38 + i * 0.44,
        envelopeGroup,
      });
    }

    // 5. Roof Parapet & Architectural Penthouse Crown
    const roofGroup = new THREE.Group();
    const roofBaseY = baseFrameY + numStories * storyHeight;
    roofGroup.position.y = roofBaseY;

    const parapetFront = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.2, 0.46, 0.24)),
      travertineMat
    );
    parapetFront.position.set(0, 0.23, 1.94);
    roofGroup.add(parapetFront);

    const parapetBack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.2, 0.46, 0.24)),
      travertineMat
    );
    parapetBack.position.set(0, 0.23, -1.94);
    roofGroup.add(parapetBack);

    const parapetLeft = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.46, 3.65)),
      travertineMat
    );
    parapetLeft.position.set(-2.48, 0.23, 0);
    roofGroup.add(parapetLeft);

    const parapetRight = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.46, 3.65)),
      travertineMat
    );
    parapetRight.position.set(2.48, 0.23, 0);
    roofGroup.add(parapetRight);

    const copingCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.26, 0.07, 4.16)),
      bronzeMullionMat
    );
    copingCap.position.set(0, 0.49, 0);
    roofGroup.add(copingCap);

    const penthouse = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.1, 0.85, 1.8)),
      roofDarkMat
    );
    penthouse.position.set(0, 0.425, -0.3);
    penthouse.castShadow = !isSoftwareGl;
    roofGroup.add(penthouse);

    buildingGroup.add(roofGroup);

    // Animation & Render Loop (on-demand + smooth damping)
    let animId: number | null = null;
    let isDisposed = false;
    let currentExplode = 0;
    let currentXray = 0;
    let lastTime = performance.now();
    let isUserDragging = false;

    const renderFrame = () => {
      if (isDisposed) return;
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        gl.finish();
      }
    };

    const scheduleTick = () => {
      if (isDisposed || animId !== null) return;
      animId = requestAnimationFrame(tick);
    };

    requestRenderRef.current = scheduleTick;

    const tick = (now: number) => {
      animId = null;
      if (isDisposed) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let needsMore = false;

      // 1. Exploded structural view interpolation
      const targetEx = targetExplodeRef.current;
      if (Math.abs(currentExplode - targetEx) > 0.001) {
        currentExplode = THREE.MathUtils.damp(currentExplode, targetEx, 6.5, dt);
        needsMore = true;
      } else {
        currentExplode = targetEx;
      }

      foundationGroup.position.y = -0.18 * currentExplode;
      coreGroup.position.y = 0.22 * currentExplode;
      floorLevels.forEach((lvl) => {
        lvl.group.position.y = lvl.baseY + lvl.explodeOffset * currentExplode;
        // Subtle lateral pull on envelope glass/travertine when exploded? Keep clean vertical axonometric!
      });
      roofGroup.position.y = roofBaseY + (0.38 + numStories * 0.44 + 0.35) * currentExplode;

      // 2. X-Ray / Structural Skeleton envelope transparency
      const targetXr = targetXrayRef.current;
      if (Math.abs(currentXray - targetXr) > 0.001) {
        currentXray = THREE.MathUtils.damp(currentXray, targetXr, 7, dt);
        needsMore = true;
      } else {
        currentXray = targetXr;
      }

      travertineMat.opacity = THREE.MathUtils.lerp(1, 0.14, currentXray);
      travertineMat.depthWrite = currentXray < 0.35;
      bronzeMullionMat.opacity = THREE.MathUtils.lerp(1, 0.25, currentXray);
      glassMat.opacity = THREE.MathUtils.lerp(0.44, 0.12, currentXray);
      balconyGlassMat.opacity = THREE.MathUtils.lerp(0.36, 0.1, currentXray);

      // 3. Camera preset transition
      if (targetCameraRef.current.active && !isUserDragging) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          targetCameraRef.current.pos.x,
          5.5,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          targetCameraRef.current.pos.y,
          5.5,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          targetCameraRef.current.pos.z,
          5.5,
          dt
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          targetCameraRef.current.target.x,
          5.5,
          dt
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          targetCameraRef.current.target.y,
          5.5,
          dt
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          targetCameraRef.current.target.z,
          5.5,
          dt
        );

        const posDist = camera.position.distanceTo(targetCameraRef.current.pos);
        const tgtDist = controls.target.distanceTo(targetCameraRef.current.target);
        if (posDist < 0.03 && tgtDist < 0.03) {
          targetCameraRef.current.active = false;
        } else {
          needsMore = true;
        }
      }

      const controlsChanged = controls.update();
      if (controlsChanged) {
        needsMore = true;
      }

      renderFrame();

      if (needsMore) {
        scheduleTick();
      }
    };

    const handleControlStart = () => {
      isUserDragging = true;
      targetCameraRef.current.active = false;
    };
    const handleControlEnd = () => {
      isUserDragging = false;
    };
    const handleControlChange = () => {
      scheduleTick();
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('end', handleControlEnd);
    controls.addEventListener('change', handleControlChange);

    // ResizeObserver for crisp viewport tracking
    const resizeObserver = new ResizeObserver((entries) => {
      if (isDisposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        scheduleTick();
      }
    });
    resizeObserver.observe(container);

    // Context loss / restore resilience
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };
    const handleContextRestored = () => {
      scheduleTick();
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Initial draw
    renderFrame();

    return () => {
      isDisposed = true;
      if (animId !== null) cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('end', handleControlEnd);
      controls.removeEventListener('change', handleControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envRT.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const labels = {
    tr: {
      badge: 'TBDY 2018 · 3B Yapı Kesit Modeli',
      hint: 'Döndürmek için sürükleyin · Yakınlaştırmak için kaydırın',
      facade: 'Cephe',
      foundation: 'Temel & Statik',
      aerial: 'Kuş Bakışı',
      explodeOn: 'Katları Birleştir',
      explodeOff: 'Kesit Aç',
      xrayOn: 'Cepheyi Göster',
      xrayOff: 'Statik İskelet',
      reset: 'Sıfırla',
      hideHud: 'Gizle',
      showHud: '3B Kontroller',
      fallbackTitle: '3B Yapı Önizlemesi Kullanılamıyor',
      fallbackDesc: 'Cihazınızda donanım hızlandırmalı WebGL desteklenmediği için statik mimari görünüm aktiftir.',
    },
    en: {
      badge: 'TBDY 2018 · 3D Structural Model',
      hint: 'Drag to orbit · Pinch or scroll to zoom',
      facade: 'Facade',
      foundation: 'Foundation',
      aerial: 'Aerial',
      explodeOn: 'Assemble Floors',
      explodeOff: 'Explode Layers',
      xrayOn: 'Show Cladding',
      xrayOff: 'Structural Frame',
      reset: 'Reset',
      hideHud: 'Hide',
      showHud: '3D Controls',
      fallbackTitle: '3D Preview Unavailable',
      fallbackDesc: 'Hardware-accelerated WebGL is unavailable on this browser.',
    },
    ar: {
      badge: 'TBDY 2018 · نموذج هندسي ثلاثي الأبعاد',
      hint: 'اسحب للتدوير · كبّر بالإصبعين',
      facade: 'الواجهة',
      foundation: 'الأساس والهيكل',
      aerial: 'منظور علوي',
      explodeOn: 'تجميع الطوابق',
      explodeOff: 'تفكيك الطبقات',
      xrayOn: 'إظهار الواجهة',
      xrayOff: 'الهيكل الإنشائي',
      reset: 'إعادة ضبط',
      hideHud: 'إخفاء',
      showHud: 'أدوات العرض',
      fallbackTitle: 'المعاينة ثلاثية الأبعاد غير متاحة',
      fallbackDesc: 'المتصفح الحالي لا يدعم تسريع الرسوميات WebGL.',
    },
  }[language] || {
    badge: 'TBDY 2018 · 3B Yapı Kesit Modeli',
    hint: 'Döndürmek için sürükleyin · Yakınlaştırmak için kaydırın',
    facade: 'Cephe',
    foundation: 'Temel & Statik',
    aerial: 'Kuş Bakışı',
    explodeOn: 'Katları Birleştir',
    explodeOff: 'Kesit Aç',
    xrayOn: 'Cepheyi Göster',
    xrayOff: 'Statik İskelet',
    reset: 'Sıfırla',
    hideHud: 'Gizle',
    showHud: '3B Kontroller',
    fallbackTitle: '3B Yapı Önizlemesi Kullanılamıyor',
    fallbackDesc: 'Cihazınızda donanım hızlandırmalı WebGL desteklenmediği için statik mimari görünüm aktiftir.',
  };

  if (webglError) {
    return (
      <div className="w-full h-[380px] sm:h-[460px] rounded-2xl bg-[#111315] border border-stone-800 flex flex-col items-center justify-center p-6 text-center text-stone-300 space-y-2">
        <Box className="w-8 h-8 text-amber-500" aria-hidden="true" />
        <p className="font-semibold text-sm text-white">{labels.fallbackTitle}</p>
        <p className="text-xs text-stone-400 max-w-sm">{labels.fallbackDesc}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden bg-[#111315] border border-stone-800 select-none">
      {/* Isolated WebGL Mount Point (Zero React children inside mountRef) */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={labels.badge}
      />

      {/* Minimal Top-Left Caption (Solid background, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <div className="bg-[#181B1F]/95 border border-stone-700/80 rounded-lg px-3 py-1.5 inline-flex items-center gap-2">
          <Move3d className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold text-stone-100">{labels.badge}</span>
        </div>

        <span className="hidden sm:inline-block bg-[#181B1F]/90 border border-stone-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-400">
          {labels.hint}
        </span>
      </div>

      {/* Collapsible Bottom Control Dock (No backdrop-filter over WebGL) */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-center pointer-events-none">
        {isDockCollapsed ? (
          <button
            onClick={() => setIsDockCollapsed(false)}
            className="pointer-events-auto bg-[#181B1F]/95 hover:bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-3.5 py-2 text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>{labels.showHud}</span>
          </button>
        ) : (
          <div className="pointer-events-auto bg-[#181B1F]/95 border border-stone-700/90 rounded-xl p-1.5 sm:p-2 flex flex-wrap items-center justify-center gap-1.5 shadow-xl max-w-full">
            {/* Camera Presets */}
            <div className="flex items-center gap-1 pr-1.5 border-r border-stone-700/80">
              {(
                [
                  { id: 'facade', label: labels.facade },
                  { id: 'foundation', label: labels.foundation },
                  { id: 'aerial', label: labels.aerial },
                ] as { id: CameraPreset; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => applyCameraPreset(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    preset === item.id
                      ? 'bg-teal-800 text-white'
                      : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Structural Inspection Toggles */}
            <button
              onClick={() => setIsExploded((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isExploded
                  ? 'bg-amber-600 text-white'
                  : 'bg-stone-800/80 text-stone-200 hover:bg-stone-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isExploded ? labels.explodeOn : labels.explodeOff}</span>
            </button>

            <button
              onClick={() => setIsXray((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isXray
                  ? 'bg-amber-600 text-white'
                  : 'bg-stone-800/80 text-stone-200 hover:bg-stone-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isXray ? labels.xrayOn : labels.xrayOff}</span>
            </button>

            <button
              onClick={() => {
                setIsExploded(false);
                setIsXray(false);
                applyCameraPreset('facade');
              }}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
              title={labels.reset}
              aria-label={labels.reset}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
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
