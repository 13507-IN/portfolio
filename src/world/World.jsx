import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { END_X, HEX_R, LANDMARKS, START_X, TRAIL_Y, hash, lerp, smooth, tiles, trailZ, trees } from './terrain';

const WALK_SECONDS = 38;
const WIPE_SECONDS = 5;
const LOOP = WALK_SECONDS + WIPE_SECONDS;
const HEAD_START = 9;
const STILL_FRAME = 27;

const ramp = (stops) => {
  const parsed = stops.map(([x, hex]) => [x, new THREE.Color(hex)]);
  return (x, out) => {
    let i = 0;
    while (i < parsed.length - 2 && x > parsed[i + 1][0]) i += 1;
    const [x0, a] = parsed[i];
    const [x1, b] = parsed[i + 1];
    return out.lerpColors(a, b, smooth(x0, x1, x));
  };
};

// The land changes season from left to right: spring meadow to lilac highland.
const groundAt = ramp([[-14, '#5f9e58'], [-6, '#7fb25a'], [0, '#a5b954'], [5, '#d3a94c'], [10, '#c97e62'], [15, '#9a80b8']]);
const claimAt = ramp([[-13, '#b8dc62'], [-5, '#5cc6b4'], [1, '#f7c948'], [7, '#f58a5c'], [13, '#c79af0']]);
const treeAt = ramp([[-14, '#2f7350'], [-5, '#468c4d'], [0, '#8aa33d'], [4.5, '#dd9333'], [9.5, '#c75f52'], [15, '#7d63a6']]);

const dummy = new THREE.Object3D();
const tint = new THREE.Color();
const ROCK = new THREE.Color('#8b93a0');
const SNOW = new THREE.Color('#f4f7f8');

const loopTime = (elapsed, still) => (still ? STILL_FRAME : (elapsed + HEAD_START) % LOOP);
const walkerX = (t) => lerp(START_X, END_X, Math.min(1, t / WALK_SECONDS));

function baseColor(tile) {
  const out = new THREE.Color();
  if (tile.kind === 'water') out.set('#3f9fb5');
  else if (tile.kind === 'sand') out.set('#e3cd97');
  else if (tile.kind === 'trail') out.set('#ead9ae');
  else if (tile.kind === 'bridge') out.set('#a8764a');
  else {
    groundAt(tile.x, out);
    out.lerp(ROCK, smooth(1.7, 2.5, tile.h));
    if (tile.h > 2.85) out.copy(SNOW);
  }
  return out.offsetHSL(0, 0, (tile.rnd - 0.5) * 0.055);
}

const hexGeometry = new THREE.CylinderGeometry(HEX_R * 0.93, HEX_R * 0.99, 1, 6).translate(0, -0.5, 0);

function Ground({ still }) {
  const mesh = useRef();
  const data = useMemo(
    () =>
      tiles.map((tile) => ({
        ...tile,
        base: baseColor(tile),
        claimed: claimAt(tile.x, new THREE.Color()).offsetHSL(0, 0, (tile.rnd - 0.5) * 0.09),
      })),
    [],
  );

  useFrame(({ clock }) => {
    const t = loopTime(clock.elapsedTime, still);
    const front = walkerX(t);
    const wipe = t > WALK_SECONDS ? lerp(START_X - 3, END_X + 3, (t - WALK_SECONDS) / WIPE_SECONDS) : -99;

    dummy.rotation.set(0, 0, 0);
    data.forEach((tile, i) => {
      if (tile.kind === 'water') {
        const wave = Math.sin(t * 1.3 + tile.x * 0.9 + tile.z * 1.4);
        dummy.position.set(tile.x, 0.12 + wave * 0.035, tile.z);
        dummy.scale.set(1.06, 1.6, 1.06);
        tint.copy(tile.base).offsetHSL(0, 0, wave * 0.035);
      } else {
        let c = 0;
        if (tile.claimable) {
          c = smooth(0, 1.1, front - tile.x - tile.d * 0.55);
          c *= 1 - smooth(0, 2, wipe - tile.x);
        }
        dummy.position.set(tile.x, tile.h + Math.sin(c * Math.PI) * 0.28 + c * 0.05, tile.z);
        dummy.scale.set(1, tile.h + 1.6, 1);
        tint.lerpColors(tile.base, tile.claimed, c * 0.92);
      }
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      mesh.current.setColorAt(i, tint);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[hexGeometry, undefined, data.length]} castShadow receiveShadow frustumCulled={false}>
      <meshStandardMaterial flatShading roughness={0.9} />
    </instancedMesh>
  );
}

function Instances({ items, geometry, place, color }) {
  const mesh = useRef();
  useLayoutEffect(() => {
    items.forEach((item, i) => {
      place(item, dummy);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      mesh.current.setColorAt(i, color(item, tint));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
  }, [items, place, color]);
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, items.length]} castShadow receiveShadow frustumCulled={false}>
      <meshStandardMaterial flatShading roughness={0.95} />
    </instancedMesh>
  );
}

const trunkGeometry = new THREE.CylinderGeometry(0.05, 0.075, 0.4, 5).translate(0, 0.2, 0);
const coneGeometry = new THREE.ConeGeometry(0.36, 0.72, 6).translate(0, 0.62, 0);
const tipGeometry = new THREE.ConeGeometry(0.26, 0.6, 6).translate(0, 1.02, 0);
const roundGeometry = new THREE.IcosahedronGeometry(0.4, 1).translate(0, 0.68, 0);
const pines = trees.filter((tree) => !tree.round);
const rounds = trees.filter((tree) => tree.round);

const placeTree = (tree, o) => {
  o.position.set(tree.x, tree.y - 0.03, tree.z);
  o.rotation.set((tree.rnd - 0.5) * 0.12, tree.rnd * 6, 0);
  o.scale.set(tree.s, tree.s * (0.9 + tree.rnd * 0.3), tree.s);
};
const trunkColor = (_, out) => out.set('#7a5638');
const leafColor = (tree, out) => treeAt(tree.x + (tree.rnd - 0.5) * 3, out).offsetHSL(0, 0, (tree.rnd - 0.5) * 0.08);
const tipColor = (tree, out) => leafColor(tree, out).offsetHSL(0, 0, 0.05);

function Forest() {
  return (
    <>
      <Instances items={trees} geometry={trunkGeometry} place={placeTree} color={trunkColor} />
      <Instances items={pines} geometry={coneGeometry} place={placeTree} color={leafColor} />
      <Instances items={pines} geometry={tipGeometry} place={placeTree} color={tipColor} />
      <Instances items={rounds} geometry={roundGeometry} place={placeTree} color={leafColor} />
    </>
  );
}

const Mat = (props) => <meshStandardMaterial roughness={0.8} flatShading {...props} />;

function Box({ at, size, color, turn, shadow = true }) {
  return (
    <mesh castShadow={shadow} position={at} rotation={turn}>
      <boxGeometry args={size} />
      <Mat color={color} />
    </mesh>
  );
}

function Walker({ still }) {
  const root = useRef();
  const legs = useRef([]);
  const arms = useRef([]);

  useFrame(({ clock }) => {
    const t = loopTime(clock.elapsedTime, still);
    const x = walkerX(t);
    const step = t * 7.5;
    const size = smooth(0, 0.8, t) * (1 - smooth(WALK_SECONDS - 0.6, WALK_SECONDS, t));
    root.current.position.set(x, TRAIL_Y + Math.abs(Math.sin(step)) * 0.05, trailZ(x));
    root.current.rotation.y = -Math.atan2(trailZ(x + 0.1) - trailZ(x), 0.1);
    root.current.scale.setScalar(Math.max(0.001, size * 1.12));
    legs.current.forEach((leg, i) => { leg.rotation.z = Math.sin(step + i * Math.PI) * 0.65; });
    arms.current.forEach((arm, i) => { arm.rotation.z = -Math.sin(step + i * Math.PI) * 0.55; });
  });

  return (
    <group ref={root}>
      {[-0.075, 0.075].map((z, i) => (
        <group key={z} ref={(el) => { if (el) legs.current[i] = el; }} position={[0, 0.3, z]}>
          <Box at={[0, -0.14, 0]} size={[0.1, 0.3, 0.1]} color="#3d5a80" />
          <Box at={[0.03, -0.28, 0]} size={[0.17, 0.06, 0.11]} color="#f4f4f0" />
        </group>
      ))}
      <Box at={[0, 0.47, 0]} size={[0.2, 0.36, 0.28]} color="#232b38" />
      <Box at={[-0.15, 0.49, 0]} size={[0.13, 0.28, 0.24]} color="#f27f57" />
      {[-0.18, 0.18].map((z, i) => (
        <group key={z} ref={(el) => { if (el) arms.current[i] = el; }} position={[0, 0.6, z]}>
          <Box at={[0, -0.12, 0]} size={[0.08, 0.26, 0.08]} color="#232b38" />
          <Box at={[0, -0.27, 0]} size={[0.075, 0.07, 0.075]} color="#c98f68" />
        </group>
      ))}
      <Box at={[0.01, 0.8, 0]} size={[0.24, 0.25, 0.24]} color="#c98f68" />
      <Box at={[-0.02, 0.93, 0]} size={[0.28, 0.12, 0.28]} color="#1c1a20" />
      <Box at={[-0.11, 0.84, 0]} size={[0.08, 0.2, 0.27]} color="#1c1a20" />
    </group>
  );
}

function Stall() {
  return (
    <>
      {[[-0.62, -0.35], [0.62, -0.35], [-0.62, 0.35], [0.62, 0.35]].map(([x, z]) => (
        <Box key={`${x}${z}`} at={[x, 0.5, z]} size={[0.07, 1, 0.07]} color="#8a5f3c" />
      ))}
      <Box at={[0, 0.26, 0.28]} size={[1.3, 0.48, 0.24]} color="#b5804f" />
      <Box at={[0, 0.52, 0.28]} size={[1.4, 0.06, 0.34]} color="#e0b981" />
      {Array.from({ length: 7 }, (_, i) => (
        <group key={i} position={[-0.66 + i * 0.22, 1.14, 0]}>
          <Box at={[0, 0, 0.26]} turn={[0.5, 0, 0]} size={[0.22, 0.06, 0.66]} color={i % 2 ? '#fff6e4' : '#ee6f52'} />
          <Box at={[0, 0, -0.26]} turn={[-0.5, 0, 0]} size={[0.22, 0.06, 0.66]} color={i % 2 ? '#fff6e4' : '#ee6f52'} />
        </group>
      ))}
      {[[-0.42, '#5cc6b4', 0.2], [-0.18, '#f7c948', 0.14], [0.12, '#7d63a6', 0.22], [0.42, '#ee6f52', 0.16]].map(([x, c, h]) => (
        <Box key={x} at={[x, 0.55 + h / 2, 0.28]} turn={[0, x, 0]} size={[0.17, h, 0.13]} color={c} />
      ))}
    </>
  );
}

const flagGeometry = new THREE.PlaneGeometry(1.05, 0.62, 8, 2).translate(0.525, 0, 0);

function Beacon({ still }) {
  const flag = useRef();
  useFrame(({ clock }) => {
    const t = still ? 1 : clock.elapsedTime;
    const pos = flag.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      pos.setZ(i, Math.sin(x * 5 - t * 5) * 0.1 * x);
    }
    pos.needsUpdate = true;
  });
  return (
    <>
      {[[0.72, 0.2, '#f7c948'], [0.5, 0.42, '#f58a5c'], [0.29, 0.64, '#c79af0']].map(([r, h, c]) => (
        <mesh key={r} castShadow receiveShadow position={[0, h / 2, 0]}>
          <cylinderGeometry args={[r * 0.94, r, h, 6]} />
          <Mat color={c} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.5, 0]}><cylinderGeometry args={[0.035, 0.045, 1.8, 6]} /><Mat color="#f6f1e4" /></mesh>
      <mesh ref={flag} castShadow geometry={flagGeometry} position={[0.03, 2.05, 0]}><Mat color="#ee6f52" side={THREE.DoubleSide} /></mesh>
    </>
  );
}

function StickerPress({ still }) {
  const disc = useRef();
  useFrame(({ clock }) => {
    if (!still) disc.current.rotation.y = Math.sin(clock.elapsedTime * 0.8) * 0.4;
  });
  return (
    <>
      <Box at={[0, 0.14, 0]} size={[1.2, 0.28, 0.7]} color="#4a9fb0" />
      <Box at={[0, 0.34, 0]} size={[0.8, 0.12, 0.45]} color="#f6f1e4" />
      <group ref={disc} position={[0, 1.15, 0]}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.78, 0.78, 0.1, 28]} /><Mat color="#fffaf0" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.66, 0.66, 0.14, 28]} /><Mat color="#f7c948" /></mesh>
        {[-0.22, 0.22].map((x) => (
          <mesh key={x} position={[x, 0.14, 0.08]} scale={[1, 1.5, 0.4]}><sphereGeometry args={[0.075, 10, 8]} /><Mat color="#2b2a33" /></mesh>
        ))}
        <mesh position={[0, -0.06, 0.08]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.32, 0.045, 6, 18, Math.PI]} /><Mat color="#2b2a33" /></mesh>
      </group>
    </>
  );
}

function Lighthouse({ night, still }) {
  const beam = useRef();
  useFrame(({ clock }) => {
    if (!still) beam.current.rotation.y = clock.elapsedTime * 0.7;
  });
  return (
    <>
      <mesh castShadow position={[0, 0.16, 0]}><cylinderGeometry args={[0.72, 0.8, 0.32, 6]} /><Mat color="#8b93a0" /></mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} castShadow position={[0, 0.55 + i * 0.46, 0]}>
          <cylinderGeometry args={[0.44 - i * 0.05, 0.49 - i * 0.05, 0.46, 10]} />
          <Mat color={i % 2 ? '#8b6cc0' : '#fbf6ea'} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 2.2, 0]}><cylinderGeometry args={[0.42, 0.36, 0.08, 10]} /><Mat color="#3b3a4a" /></mesh>
      <mesh position={[0, 2.42, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.36, 8]} />
        <Mat color="#ffdf80" emissive="#ffc94d" emissiveIntensity={night ? 1.6 : 0.5} />
      </mesh>
      <mesh castShadow position={[0, 2.76, 0]}><coneGeometry args={[0.38, 0.36, 8]} /><Mat color="#8b6cc0" /></mesh>
      <group ref={beam} position={[0, 2.42, 0]} rotation={[0, 0.7, 0]} visible={night}>
        <mesh position={[2.7, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}>
          <coneGeometry args={[0.8, 5.2, 20, 1, true]} />
          <meshBasicMaterial color="#ffe6a3" transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </>
  );
}

const BUILDINGS = { campuskart: Stall, stepclaim: Beacon, funfy: StickerPress, inceptiq: Lighthouse };

function Landmark({ mark, night, still, onSelect }) {
  const group = useRef();
  const hovered = useRef(false);
  const Building = BUILDINGS[mark.id];
  useFrame((_, dt) => {
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, hovered.current ? 1.14 : 1, 9, dt));
  });
  useEffect(() => () => { document.body.style.cursor = ''; }, []);
  const setHover = (value) => (event) => {
    event.stopPropagation();
    hovered.current = value;
    document.body.style.cursor = value ? 'pointer' : '';
  };
  return (
    <group
      ref={group}
      position={[mark.x, mark.y, mark.z]}
      onPointerOver={setHover(true)}
      onPointerOut={setHover(false)}
      onClick={(event) => { event.stopPropagation(); onSelect(mark.id); }}
    >
      <Building night={night} still={still} />
      {/* Always mounted: changing the light count would recompile every shader. */}
      <pointLight position={[0, 1, 0.9]} color="#ffb65c" intensity={night ? 5 : 0} distance={4.5} />
    </group>
  );
}

const cloudSeeds = Array.from({ length: 6 }, (_, i) => ({
  x: -20 + i * 4, y: 5.6 + hash(i, 1) * 1.5, z: -7 - hash(i, 2) * 3, s: 0.7 + hash(i, 3) * 0.5,
}));

const starPoints = new Float32Array(160 * 3);
for (let i = 0; i < 160; i += 1) {
  starPoints.set([(hash(i, 4) - 0.5) * 64, 2 + hash(i, 5) * 16, -18 - hash(i, 6) * 6], i * 3);
}

function Sky({ night, still }) {
  const clouds = useRef([]);
  const birds = useRef([]);

  useFrame(({ clock, size }) => {
    const t = still ? 4 : clock.elapsedTime;
    clouds.current.forEach((cloud, i) => {
      const seed = cloudSeeds[i];
      // Clouds live over the right-hand sky and fade in and out, clear of the headline.
      const x = (seed.x + 20 + t * (0.18 + seed.s * 0.12)) % 24;
      cloud.visible = size.width >= 768;
      cloud.position.x = x - 1;
      cloud.scale.setScalar(Math.max(0.001, seed.s * smooth(0, 2, x) * (1 - smooth(21, 24, x))));
    });
    birds.current.forEach((bird, i) => {
      const x = ((t * 1.5 + 6) % 44) - 20 - Math.abs(i - 2) * 0.65;
      bird.position.set(x, 4.3 + Math.sin(t * 0.7) * 0.3, -2 + (i - 2) * 0.6);
      const flap = Math.sin(t * 8 + i) * 0.55;
      bird.children[0].rotation.x = flap;
      bird.children[1].rotation.x = -flap;
    });
  });

  return (
    <>
      {cloudSeeds.map((seed, i) => (
        <group key={seed.x} ref={(el) => { if (el) clouds.current[i] = el; }} position={[seed.x, seed.y, seed.z]} scale={seed.s}>
          {[[0, 0, 0.8], [0.85, -0.12, 0.58], [-0.85, -0.14, 0.54], [0.3, 0.32, 0.55]].map(([x, y, r]) => (
            <mesh key={x} position={[x, y, 0]} scale={[1.25, 0.72, 0.9]}>
              <icosahedronGeometry args={[r, 1]} />
              <meshStandardMaterial color={night ? '#5d7490' : '#ffffff'} flatShading roughness={1} transparent opacity={night ? 0.5 : 0.95} />
            </mesh>
          ))}
        </group>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} visible={!night} ref={(el) => { if (el) birds.current[i] = el; }}>
          {[1, -1].map((side) => (
            <group key={side}>
              <mesh position={[0, 0, side * 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.12, 0.32]} />
                <meshBasicMaterial color="#37505a" side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <points visible={night}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[starPoints, 3]} /></bufferGeometry>
        <pointsMaterial color="#fdf3cf" size={2} sizeAttenuation={false} transparent opacity={0.75} fog={false} />
      </points>
    </>
  );
}

function CameraRig({ still, labels }) {
  const mouse = useRef({ x: 0, y: 0 });
  const follow = useRef(null);
  const invalidate = useThree((state) => state.invalidate);
  const vectors = useMemo(() => ({ look: new THREE.Vector3(), point: new THREE.Vector3() }), []);

  useEffect(() => {
    // The canvas sits behind the copy, so read the pointer from the window.
    const move = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    invalidate();
    return () => window.removeEventListener('pointermove', move);
  }, [invalidate]);

  useFrame(({ camera, size, clock }, dt) => {
    const { look, point } = vectors;
    const narrow = size.width < 768;
    const { damp, clamp } = THREE.MathUtils;
    const target = narrow ? clamp(walkerX(loopTime(clock.elapsedTime, still)) + 0.8, -11, 11) : 0;
    follow.current = follow.current === null ? target : damp(follow.current, target, 1.6, dt);
    const px = follow.current + (still || narrow ? 0 : mouse.current.x * 1.1);
    const py = 9.2 - (still ? 0 : mouse.current.y * 0.7);
    camera.position.x = still || narrow ? px : damp(camera.position.x, px, 2.5, dt);
    camera.position.y = still ? py : damp(camera.position.y, py, 2.5, dt);
    // Squarer screens step back so all four landmarks stay in frame.
    const extra = 1.77 - clamp(size.width / size.height, 1, 2.4);
    camera.position.z = narrow ? 25 : 27 + extra * (extra > 0 ? 14 : 4);
    look.set(follow.current, narrow ? 2.7 : 3.95, 0);
    camera.lookAt(look);
    camera.updateMatrixWorld();

    LANDMARKS.forEach((mark) => {
      const el = labels.current[mark.id];
      if (!el) return;
      if (narrow) {
        el.style.transform = '';
        return;
      }
      point.set(mark.x, mark.y + mark.labelY, mark.z).project(camera);
      const x = ((point.x + 1) / 2) * size.width;
      const y = ((1 - point.y) / 2) * size.height;
      el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
  });
  return null;
}

export default function World({ night, still, active, labels, onSelect }) {
  return (
    <Canvas
      flat
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 1.75]}
      frameloop={active && !still ? 'always' : 'demand'}
      camera={{ fov: 27, position: [0, 9.2, 27], near: 1, far: 70 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <fog attach="fog" args={[night ? '#1d3b4c' : '#cfe9ea', 27, night ? 47 : 50]} />
      <hemisphereLight args={night ? ['#7fa6d8', '#1f3a3c', 1.25] : ['#f2faff', '#a9b483', 2.15]} />
      <directionalLight
        position={night ? [6, 13, 9] : [-8, 12, 11]}
        color={night ? '#a9c4ff' : '#ffefcf'}
        intensity={night ? 1.3 : 2.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      >
        <orthographicCamera attach="shadow-camera" args={[-19, 19, 12, -12, 0.5, 45]} />
      </directionalLight>
      <Ground still={still} />
      <Forest />
      <Walker still={still} />
      {LANDMARKS.map((mark) => (
        <Landmark key={mark.id} mark={mark} night={night} still={still} onSelect={onSelect} />
      ))}
      <Sky night={night} still={still} />
      <CameraRig still={still} labels={labels} />
    </Canvas>
  );
}
