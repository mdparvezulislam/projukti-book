import { useMemo, useRef, useState } from "react";
import { Mafs, Coordinates, Plot, Vector, Point, Text as MafsText, Polygon } from "mafs";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Grid, Float } from "@react-three/drei";
import type { Group, Mesh } from "three";
import type { VisualSpec } from "@bd-pdf/schema";
import { BookOpen, Pause, Play, RotateCcw } from "lucide-react";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { MathTex } from "../../components/MathTex";
import { ChromosomeShapeSvg, MitosisSimulatorSvg } from "./CellDivisionInteractive";
import { FractionLabSvg, GeometryLabSvg } from "./MathGeometrySvg";
import {
  EarthRotationSvg,
  EnergyTransformSvg,
  GreenhouseLabSvg,
} from "./ScienceExtraInteractive";
import {
  LandformsSvg,
  PollutionShieldSvg,
  TechTimelineSvg,
} from "./ScienceFinalSvgs";
import {
  FoodChainSvg,
  FoodPyramidSvg,
  HabitatsSvg,
  LeverBalanceSvg,
  WaterCycleSvg,
} from "./ScienceSvgDiagrams";

interface VisualLabPanelProps {
  visuals: VisualSpec[];
  onJumpToPage: (page: number) => void;
}

function MafsForceVectorLab({
  defaults,
}: {
  defaults: Extract<VisualSpec, { kind: "mafs-force-vectors" }>["defaults"];
}) {
  const [mass, setMass] = useState(defaults.mass_kg);
  const [applied, setApplied] = useState(defaults.applied_force_n);
  const [mu, setMu] = useState(defaults.friction_coeff);
  const g = defaults.gravity;

  const normal = mass * g;
  const maxFriction = mu * normal;
  const friction = Math.min(applied, maxFriction);
  const netForce = Math.max(0, applied - friction);
  const accel = netForce / mass;

  // Scale forces down to fit [-6, 6] comfortably
  const scale = 0.08;
  const fTip = Math.min(5.2, applied * scale);
  const frTip = -Math.min(5.2, friction * scale);
  const nTip = Math.min(3.5, (normal / 12) * 0.6);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl">
        <Mafs
          height={290}
          viewBox={{ x: [-5.5, 5.5], y: [-3.2, 3.2] }}
          pan={false}
          zoom={false}
        >
          <Coordinates.Cartesian subdivisions={2} />
          {/* Block */}
          <Polygon
            points={[
              [-0.85, -0.5],
              [0.85, -0.5],
              [0.85, 0.8],
              [-0.85, 0.8],
            ]}
            color="#0f766e"
            fillOpacity={0.28}
          />
          {/* Applied Force */}
          {applied > 0 && (
            <>
              <Vector tail={[0.85, 0.15]} tip={[0.85 + fTip, 0.15]} color="#0f766e" weight={4} />
              <MafsText x={0.85 + fTip / 2} y={0.62} size={13}>
                F = {applied.toFixed(0)} N
              </MafsText>
            </>
          )}
          {/* Friction */}
          {friction > 0 && (
            <>
              <Vector tail={[-0.85, 0.15]} tip={[-0.85 + frTip, 0.15]} color="#e11d48" weight={4} />
              <MafsText x={-0.85 + frTip / 2} y={0.62} size={13}>
                f = {friction.toFixed(1)} N
              </MafsText>
            </>
          )}
          {/* Normal & Weight */}
          <Vector tail={[0, 0.8]} tip={[0, 0.8 + nTip]} color="#2563eb" weight={3} />
          <MafsText x={0.55} y={0.8 + nTip} size={12}>
            N={normal.toFixed(0)}N
          </MafsText>
          <Vector tail={[0, -0.5]} tip={[0, -0.5 - nTip]} color="#b45309" weight={3} />
          <MafsText x={0.65} y={-0.5 - nTip} size={12}>
            mg={normal.toFixed(0)}N
          </MafsText>
          {/* Acceleration response curve preview */}
          <Plot.OfX y={() => 0} color="#64748b" opacity={0.25} />
          <Point x={0} y={0.15} color="#0f172a" />
        </Mafs>
      </div>

      {/* Sliders */}
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>ভর (m)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{mass.toFixed(1)} kg</span>
          </span>
          <input
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>প্রযুক্ত বল (F)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{applied.toFixed(0)} N</span>
          </span>
          <input
            type="range"
            min={0}
            max={80}
            step={1}
            value={applied}
            onChange={(e) => setApplied(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>ঘর্ষণ গুণাঙ্ক (μ)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{mu.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={0.8}
            step={0.05}
            value={mu}
            onChange={(e) => setMu(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </div>

      {/* Live readout */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-sm">
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">ঘর্ষণ বল (f)</p>
          <p className="font-bold tabular-nums text-[var(--danger-ink)]">{friction.toFixed(2)} N</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">নিট বল (F − f)</p>
          <p className="font-bold tabular-nums text-[var(--ink-primary)]">{netForce.toFixed(2)} N</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">ত্বরণ (a)</p>
          <p className="font-bold tabular-nums text-[var(--accent-ink)]">{accel.toFixed(2)} m/s²</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">অবস্থা</p>
          <p className="font-semibold text-[var(--ink-primary)]">
            {netForce > 0.01 ? "ত্বরণশীল গতি" : "স্থির (সাম্যাবস্থা)"}
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectileScene({
  speed,
  angleDeg,
  gravity,
  playing,
  onFpsSample,
}: {
  speed: number;
  angleDeg: number;
  gravity: number;
  playing: boolean;
  onFpsSample: (fps: number) => void;
}) {
  const ballRef = useRef<Mesh>(null);
  const tRef = useRef(0);
  const fpsAccRef = useRef({ frames: 0, elapsed: 0 });

  const rad = (angleDeg * Math.PI) / 180;
  const vx = speed * Math.cos(rad);
  const vy = speed * Math.sin(rad);
  const flightTime = (2 * vy) / gravity;
  const scale = 0.22; // map meters to 3D scene units

  const trailPoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = (flightTime * i) / steps;
      const x = (vx * t - (vx * flightTime) / 2) * scale;
      const y = Math.max(0, vy * t - 0.5 * gravity * t * t) * scale;
      pts.push([x, y + 0.25, 0]);
    }
    return pts;
  }, [vx, vy, gravity, flightTime]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    fpsAccRef.current.frames += 1;
    fpsAccRef.current.elapsed += delta;
    if (fpsAccRef.current.elapsed >= 0.75) {
      onFpsSample(Math.round(fpsAccRef.current.frames / fpsAccRef.current.elapsed));
      fpsAccRef.current.frames = 0;
      fpsAccRef.current.elapsed = 0;
    }

    if (playing) {
      tRef.current = (tRef.current + dt) % Math.max(flightTime, 0.2);
    }
    const t = tRef.current;
    if (ballRef.current) {
      const x = (vx * t - (vx * flightTime) / 2) * scale;
      const y = Math.max(0, vy * t - 0.5 * gravity * t * t) * scale + 0.25;
      ballRef.current.position.set(x, y, 0);
    }
  });

  const startX = trailPoints[0]?.[0] ?? 0;
  const endX = trailPoints[trailPoints.length - 1]?.[0] ?? 0;

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 12, 8]} intensity={1.1} />
      <Grid
        infiniteGrid
        cellSize={1}
        sectionSize={5}
        fadeDistance={30}
        cellColor="#94a3b8"
        sectionColor="#0f766e"
      />
      {/* Launch & landing markers */}
      <mesh position={[startX, 0.12, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 0.24, 24]} />
        <meshStandardMaterial color="#0f766e" />
      </mesh>
      <mesh position={[endX, 0.08, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.16, 24]} />
        <meshStandardMaterial color="#e11d48" />
      </mesh>
      {/* Trajectory path */}
      <Line points={trailPoints} color="#0f766e" lineWidth={3} />
      {/* Animated projectile */}
      <mesh ref={ballRef} position={[startX, 0.25, 0]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color="#f97316" roughness={0.35} metalness={0.1} />
      </mesh>
      <OrbitControls enableDamping maxPolarAngle={Math.PI / 2 - 0.05} />
    </>
  );
}

function R3fProjectileLab({
  defaults,
}: {
  defaults: Extract<VisualSpec, { kind: "r3f-projectile-motion" }>["defaults"];
}) {
  const [speed, setSpeed] = useState(defaults.speed_mps);
  const [angle, setAngle] = useState(defaults.angle_deg);
  const [gravity, setGravity] = useState(defaults.gravity);
  const [playing, setPlaying] = useState(true);
  const [fps, setFps] = useState<number | null>(null);

  const rad = (angle * Math.PI) / 180;
  const maxHeight = (speed * speed * Math.sin(rad) ** 2) / (2 * gravity);
  const range = (speed * speed * Math.sin(2 * rad)) / gravity;
  const flightTime = (2 * speed * Math.sin(rad)) / gravity;

  return (
    <div className="space-y-4">
      <div className="relative h-[22rem] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0f172a]">
        <ErrorBoundary
          label="WebGL 3D ভিউয়ার এই ডিভাইসে চালু হয়নি"
          fallback={
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-200">
              WebGL সাপোর্ট না থাকায় 3D ক্যানভাসটি দেখানো যায়নি। নিচের গাণিতিক মানগুলো ও Mafs 2D ল্যাব ব্যবহার করুন।
            </div>
          }
        >
          <Canvas camera={{ position: [0, 5.5, 13], fov: 46 }}>
            <color attach="background" args={["#0b1520"]} />
            <ProjectileScene
              speed={speed}
              angleDeg={angle}
              gravity={gravity}
              playing={playing}
              onFpsSample={setFps}
            />
          </Canvas>
        </ErrorBoundary>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-900/80 px-2.5 py-1 font-medium text-teal-300 tabular-nums">
            {fps !== null ? `${fps} FPS` : "3D সক্রিয়"}
          </span>
          <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-slate-200">
            ঘোরাতে ড্র্যাগ / জুম করতে পিঞ্চ করুন
          </span>
        </div>
        <div className="absolute bottom-3 right-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "বিরতি" : "চালু করুন"}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white shadow"
          >
            {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {playing ? "পজ" : "প্লে"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSpeed(defaults.speed_mps);
              setAngle(defaults.angle_deg);
              setGravity(defaults.gravity);
            }}
            aria-label="রিসেট"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-100 shadow"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>নিক্ষেপণ বেগ (v₀)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{speed.toFixed(0)} m/s</span>
          </span>
          <input
            type="range"
            min={8}
            max={35}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>কোণ (θ)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{angle.toFixed(0)}°</span>
          </span>
          <input
            type="range"
            min={10}
            max={80}
            step={1}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="flex justify-between font-medium">
            <span>অভিকর্ষ (g)</span>
            <span className="tabular-nums text-[var(--accent-ink)]">{gravity.toFixed(1)} m/s²</span>
          </span>
          <input
            type="range"
            min={1.6}
            max={15}
            step={0.1}
            value={gravity}
            onChange={(e) => setGravity(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </div>

      {/* Formula + Metrics */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-sm">
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">আনুভূমিক পাল্লা (R)</p>
          <p className="font-bold tabular-nums text-[var(--accent-ink)]">{range.toFixed(1)} m</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">সর্বোচ্চ উচ্চতা (H)</p>
          <p className="font-bold tabular-nums text-[var(--ink-primary)]">{maxHeight.toFixed(1)} m</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
          <p className="text-xs text-[var(--ink-secondary)]">উড্ডয়নকাল (T)</p>
          <p className="font-bold tabular-nums text-[var(--ink-primary)]">{flightTime.toFixed(2)} s</p>
        </div>
        <div className="rounded-xl bg-[var(--surface-subtle)] p-3 flex flex-col justify-center">
          <MathTex latex="R = \frac{v_0^2\sin 2\theta}{g}" className="text-xs" />
        </div>
      </div>
    </div>
  );
}

function BanglaIslandScene({
  cycloneMode,
  onFpsSample,
}: {
  cycloneMode: boolean;
  onFpsSample: (fps: number) => void;
}) {
  const boatRef = useRef<Group>(null);
  const vortexRef = useRef<Group>(null);
  const fpsAccRef = useRef({ frames: 0, elapsed: 0 });

  useFrame((state, delta) => {
    fpsAccRef.current.frames += 1;
    fpsAccRef.current.elapsed += delta;
    if (fpsAccRef.current.elapsed >= 0.8) {
      onFpsSample(Math.round(fpsAccRef.current.frames / fpsAccRef.current.elapsed));
      fpsAccRef.current.frames = 0;
      fpsAccRef.current.elapsed = 0;
    }

    const t = state.clock.elapsedTime;
    if (boatRef.current) {
      const speed = cycloneMode ? 1.8 : 0.45;
      const radius = cycloneMode ? 3.2 : 2.7;
      boatRef.current.position.x = Math.cos(t * speed) * radius;
      boatRef.current.position.z = Math.sin(t * speed) * radius;
      boatRef.current.position.y = Math.sin(t * (cycloneMode ? 4.5 : 2)) * (cycloneMode ? 0.18 : 0.06) + 0.12;
      boatRef.current.rotation.y = -t * speed;
      boatRef.current.rotation.z = Math.sin(t * (cycloneMode ? 5 : 2)) * (cycloneMode ? 0.25 : 0.06);
    }
    if (vortexRef.current) {
      vortexRef.current.rotation.y += delta * (cycloneMode ? 3.2 : 0.25);
    }
  });

  return (
    <>
      <ambientLight intensity={cycloneMode ? 0.45 : 0.85} />
      <directionalLight position={[6, 10, 6]} intensity={cycloneMode ? 0.65 : 1.3} color={cycloneMode ? "#bae6fd" : "#fff7ed"} />
      {/* River Water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <circleGeometry args={[7.5, 48]} />
        <meshStandardMaterial color={cycloneMode ? "#0c4a6e" : "#0d9488"} roughness={0.25} metalness={0.2} />
      </mesh>
      {/* Green Bangladesh Island */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.9, 2.25, 0.55, 32]} />
        <meshStandardMaterial color="#16a34a" roughness={0.8} />
      </mesh>
      {/* Village Hut (কুটির) */}
      <mesh position={[-0.45, 0.72, 0.2]}>
        <boxGeometry args={[0.75, 0.55, 0.6]} />
        <meshStandardMaterial color="#fef3c7" />
      </mesh>
      <mesh position={[-0.45, 1.2, 0.2]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.68, 0.55, 4]} />
        <meshStandardMaterial color="#b45309" />
      </mesh>
      {/* Trees */}
      <mesh position={[0.75, 0.8, -0.3]}>
        <cylinderGeometry args={[0.08, 0.11, 0.75, 12]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      <mesh position={[0.75, 1.4, -0.3]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
      {/* Animated Wooden Boat (নৌকা) */}
      <group ref={boatRef}>
        <mesh scale={[1, 0.35, 0.5]}>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshStandardMaterial color="#7c2d12" />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <coneGeometry args={[0.32, 0.7, 3]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      </group>
      {/* Golden Sun */}
      <Float speed={1.5} floatIntensity={0.4}>
        <mesh position={[3.8, 4.4, -3.5]}>
          <sphereGeometry args={[cycloneMode ? 0.45 : 0.72, 24, 24]} />
          <meshStandardMaterial
            color={cycloneMode ? "#94a3b8" : "#facc15"}
            emissive={cycloneMode ? "#334155" : "#f59e0b"}
            emissiveIntensity={cycloneMode ? 0.3 : 1.1}
          />
        </mesh>
      </Float>
      {/* Swirling Wind / Cyclone Vortex Rings */}
      <group ref={vortexRef} visible={cycloneMode} position={[0, 0.4, 0]}>
        {[0.9, 1.5, 2.2, 3.0, 3.8].map((r, i) => (
          <mesh key={r} position={[0, i * 0.65, 0]} rotation={[Math.PI / 2, 0, i * 0.5]}>
            <torusGeometry args={[r, 0.08, 12, 48, Math.PI * 1.4]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#e0f2fe" : "#38bdf8"} transparent opacity={0.78} />
          </mesh>
        ))}
      </group>
      <OrbitControls enableDamping maxPolarAngle={Math.PI / 2 - 0.08} minDistance={4} maxDistance={14} />
    </>
  );
}

function BanglaStoryWorld3D() {
  const [cycloneMode, setCycloneMode] = useState(false);
  const [fps, setFps] = useState<number | null>(null);

  return (
    <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[var(--ink-primary)]">
            3D রূপসী বাংলাদেশ ও সাইক্লোন সিমুলেটর
          </h3>
          <p className="text-xs text-[var(--ink-secondary)]">
            আঙুল বা মাউস দিয়ে 3D দ্বীপটি ঘোরাও! পাঠ ৭ (`সাইক্লোন`)-এর ঘূর্ণি হাওয়া সরাসরি 3D-তে দেখো।
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCycloneMode((c) => !c)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              cycloneMode
                ? "bg-sky-600 text-white shadow-md"
                : "border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
            }`}
          >
            {cycloneMode ? "শান্ত নদীতে ফিরো" : "সাইক্লোন ঘূর্ণি চালাও"}
          </button>
        </div>
      </div>

      <div className="relative h-[22rem] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0f172a]">
        <ErrorBoundary
          label="WebGL 3D চালু হয়নি"
          fallback={
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-200">
              এই ডিভাইসে WebGL পাওয়া যায়নি। নিচের বৈচিত্র্য এক্সপ্লোরার কার্ড ব্যবহার করো।
            </div>
          }
        >
          <Canvas camera={{ position: [5.5, 4.8, 7.5], fov: 44 }}>
            <color attach="background" args={[cycloneMode ? "#0f172a" : "#0b3b4e"]} />
            <BanglaIslandScene cycloneMode={cycloneMode} onFpsSample={setFps} />
          </Canvas>
        </ErrorBoundary>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-2 text-xs">
          <span className="rounded-full bg-slate-900/75 px-2.5 py-1 font-medium text-teal-300 tabular-nums">
            {fps !== null ? `${fps} FPS` : "3D সক্রিয়"}
          </span>
          <span className="rounded-full bg-slate-900/75 px-2.5 py-1 text-slate-100">
            {cycloneMode ? "ঘূর্ণিঝড় সক্রিয় (পাঠ ৭)" : "নৌকা ও সবুজ বাংলা (পাঠ ১, ৩)"}
          </span>
        </div>
      </div>
    </article>
  );
}

function BanglaDiversityExplorer({
  communities,
  onJumpToPage,
}: {
  communities: Extract<VisualSpec, { kind: "bangla-diversity-explorer" }>["communities"];
  onJumpToPage: (page: number) => void;
}) {
  const [selectedId, setSelectedId] = useState(communities[0]?.id ?? "");
  const selected = communities.find((c) => c.id === selectedId) ?? communities[0];
  if (!selected) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="সম্প্রদায় নির্বাচন">
        {communities.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === selected.id}
            onClick={() => setSelectedId(c.id)}
            className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
              c.id === selected.id
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
            }`}
          >
            {c.name_bn}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
          <p className="text-xs text-[var(--ink-secondary)]">বসবাসের অঞ্চল</p>
          <p className="mt-1 text-base font-semibold text-[var(--ink-primary)]">{selected.region_bn}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
          <p className="text-xs text-[var(--ink-secondary)]">মাতৃভাষা</p>
          <p className="mt-1 text-base font-semibold text-[var(--accent-ink)]">{selected.language_bn}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
          <p className="text-xs text-[var(--ink-secondary)]">প্রধান উৎসব</p>
          <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">{selected.festival_bn}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
          <p className="text-xs text-[var(--ink-secondary)]">ঐতিহ্যবাহী পোশাক</p>
          <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">{selected.attire_bn}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
        <span>মোট {communities.length}টি সম্প্রদায়ের তথ্য সরাসরি পাঠ ১ থেকে নেওয়া</span>
        <button
          type="button"
          onClick={() => onJumpToPage(selected.pdf_page)}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1 font-medium text-[var(--accent-ink)] tabular-nums"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          পাঠের পৃষ্ঠা {selected.pdf_page}-এ যান
        </button>
      </div>
    </div>
  );
}

function SolarSystemScene({ speedScale }: { speedScale: number }) {
  const earthGroupRef = useRef<Group>(null);
  const moonRef = useRef<Mesh>(null);
  const marsRef = useRef<Mesh>(null);
  const saturnGroupRef = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speedScale;
    if (earthGroupRef.current) {
      earthGroupRef.current.position.x = Math.cos(t * 0.55) * 3.1;
      earthGroupRef.current.position.z = Math.sin(t * 0.55) * 3.1;
    }
    if (moonRef.current) {
      moonRef.current.position.x = Math.cos(t * 2.5) * 0.72;
      moonRef.current.position.z = Math.sin(t * 2.5) * 0.72;
    }
    if (marsRef.current) {
      marsRef.current.position.x = Math.cos(t * 0.36 + 1.4) * 4.4;
      marsRef.current.position.z = Math.sin(t * 0.36 + 1.4) * 4.4;
    }
    if (saturnGroupRef.current) {
      saturnGroupRef.current.position.x = Math.cos(t * 0.22 + 3.2) * 5.9;
      saturnGroupRef.current.position.z = Math.sin(t * 0.22 + 3.2) * 5.9;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 0, 0]} intensity={3.2} color="#fff7ed" />
      {/* Orbit Rings */}
      {[3.1, 4.4, 5.9].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r - 0.025, r + 0.025, 72]} />
          <meshBasicMaterial color="#475569" transparent opacity={0.55} />
        </mesh>
      ))}
      {/* Glowing Sun */}
      <mesh>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshStandardMaterial color="#facc15" emissive="#f59e0b" emissiveIntensity={1.5} />
      </mesh>
      {/* Earth + Moon */}
      <group ref={earthGroupRef}>
        <mesh>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#0284c7" roughness={0.4} />
        </mesh>
        <mesh ref={moonRef}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
      </group>
      {/* Mars */}
      <mesh ref={marsRef}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#ea580c" roughness={0.6} />
      </mesh>
      {/* Saturn with Ring */}
      <group ref={saturnGroupRef}>
        <mesh>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshStandardMaterial color="#fde68a" />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[0.68, 1.0, 36]} />
          <meshBasicMaterial color="#fcd34d" transparent opacity={0.7} />
        </mesh>
      </group>
      <OrbitControls enableDamping minDistance={5} maxDistance={18} />
    </>
  );
}

function SolarSystem3DLab() {
  const [speed, setSpeed] = useState(1);
  return (
    <div className="space-y-3">
      <div className="relative h-[22rem] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#030712]">
        <ErrorBoundary label="WebGL চালু হয়নি">
          <Canvas camera={{ position: [0, 7.5, 11.5], fov: 45 }}>
            <color attach="background" args={["#030712"]} />
            <SolarSystemScene speedScale={speed} />
          </Canvas>
        </ErrorBoundary>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs text-amber-300">
          ☀️ সূর্য → 🌍 পৃথিবী + চাঁদ → 🔴 মঙ্গল → 🪐 শনি
        </span>
      </div>
      <label className="flex items-center gap-3 text-sm font-medium">
        <span>ঘূর্ণনের গতি:</span>
        <input
          type="range"
          min={0}
          max={3}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="flex-1 accent-[var(--accent)]"
        />
        <span className="w-10 text-right tabular-nums text-[var(--accent-ink)]">{speed.toFixed(1)}×</span>
      </label>
    </div>
  );
}

function MatterAtomsScene({ phase }: { phase: "solid" | "liquid" | "gas" }) {
  const groupRef = useRef<Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 27 }, (_, i) => ({
        x: (i % 3) - 1,
        y: (Math.floor(i / 3) % 3) - 1,
        z: Math.floor(i / 9) - 1,
        px: ((i * 37) % 100) / 100,
        py: ((i * 73) % 100) / 100,
        pz: ((i * 19) % 100) / 100,
      })),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const s = seeds[i]!;
      if (phase === "solid") {
        child.position.set(
          s.x * 0.95 + Math.sin(t * 14 + i) * 0.04,
          s.y * 0.95 + Math.cos(t * 12 + i) * 0.04,
          s.z * 0.95
        );
      } else if (phase === "liquid") {
        child.position.set(
          s.x * 1.35 + Math.sin(t * 2.2 + s.px * 6) * 0.45,
          s.y * 0.7 - 0.8 + Math.cos(t * 2.0 + s.py * 6) * 0.35,
          s.z * 1.35 + Math.sin(t * 1.9 + s.pz * 6) * 0.45
        );
      } else {
        child.position.set(
          Math.sin(t * 1.8 + s.px * 12) * 2.4,
          Math.cos(t * 1.6 + s.py * 12) * 1.8,
          Math.sin(t * 1.4 + s.pz * 12) * 2.2
        );
      }
    });
  });

  const color = phase === "solid" ? "#0ea5e9" : phase === "liquid" ? "#14b8a6" : "#f97316";

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <mesh>
        <boxGeometry args={[5.4, 4.2, 5.0]} />
        <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.35} />
      </mesh>
      <group ref={groupRef}>
        {seeds.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.28, 20, 20]} />
            <meshStandardMaterial color={color} roughness={0.25} metalness={0.15} />
          </mesh>
        ))}
      </group>
      <OrbitControls enableDamping />
    </>
  );
}

function MatterStates3DLab() {
  const [phase, setPhase] = useState<"solid" | "liquid" | "gas">("solid");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["solid", "কঠিন (বরফ)"],
            ["liquid", "তরল (পানি)"],
            ["gas", "বায়বীয় (বাষ্প)"],
          ] as const
        ).map(([p, lbl]) => (
          <button
            key={p}
            type="button"
            onClick={() => setPhase(p)}
            className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
              phase === p
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="h-[20rem] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0f172a]">
        <ErrorBoundary label="WebGL চালু হয়নি">
          <Canvas camera={{ position: [5.5, 3.8, 7.2], fov: 45 }}>
            <color attach="background" args={["#0b1520"]} />
            <MatterAtomsScene phase={phase} />
          </Canvas>
        </ErrorBoundary>
      </div>
      <p className="text-xs text-[var(--ink-secondary)]">
        {phase === "solid"
          ? "কঠিনে অণুগুলোর আকর্ষণ বল সবচেয়ে বেশি — তারা নিজ জায়গায় কাঁপে।"
          : phase === "liquid"
          ? "তরলে আকর্ষণ বল মাঝারি — অণুগুলো একে অপরের পাশ দিয়ে বয়ে চলে।"
          : "বায়বীয় অবস্থায় আকর্ষণ সবচেয়ে কম — অণুগুলো পুরো পাত্রে ছোটাছুটি করে।"}
      </p>
    </div>
  );
}

export function VisualLabPanel({ visuals, onJumpToPage }: VisualLabPanelProps) {
  return (
    <section aria-label="ইন্টার‍্যাক্টিভ 3D ও গণিত ল্যাব" className="space-y-5">
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
        <h2 className="text-lg font-bold text-[var(--ink-primary)]">
          ইন্টার‍্যাক্টিভ 3D ও ম্যাথ ল্যাব
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          সম্পূর্ণ JSON-ড্রিভেন প্রি-বিল্ট কম্পোনেন্ট — কোনো `eval()` বা অনিরাপদ স্ক্রিপ্ট নেই এবং ১০০% অফলাইনে চলে।
        </p>
      </div>

      {visuals.some((v) => v.kind === "bangla-diversity-explorer") && <BanglaStoryWorld3D />}

      {visuals.map((vis) => (
        <article
          key={vis.id}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                {vis.title_bn}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">{vis.description_bn}</p>
            </div>
            <button
              type="button"
              onClick={() => onJumpToPage(vis.pdf_page)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--accent-ink)] tabular-nums shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              PDF পৃ. {vis.pdf_page}
            </button>
          </div>

          {vis.kind === "mafs-force-vectors" && (
            <MafsForceVectorLab defaults={vis.defaults} />
          )}
          {vis.kind === "r3f-projectile-motion" && (
            <R3fProjectileLab defaults={vis.defaults} />
          )}
          {vis.kind === "bangla-diversity-explorer" && (
            <BanglaDiversityExplorer
              communities={vis.communities}
              onJumpToPage={onJumpToPage}
            />
          )}
          {vis.kind === "r3f-solar-orbit" && <SolarSystem3DLab />}
          {vis.kind === "r3f-matter-states" && <MatterStates3DLab />}
          {vis.kind === "svg-food-chain" && <FoodChainSvg />}
          {vis.kind === "svg-water-cycle" && <WaterCycleSvg />}
          {vis.kind === "svg-food-pyramid" && <FoodPyramidSvg />}
          {vis.kind === "svg-lever-balance" && <LeverBalanceSvg />}
          {vis.kind === "svg-habitats" && <HabitatsSvg />}
          {vis.kind === "svg-fraction-lab" && <FractionLabSvg />}
          {vis.kind === "svg-geometry-lab" && <GeometryLabSvg />}
          {vis.kind === "svg-cell-division" && <MitosisSimulatorSvg />}
          {vis.kind === "svg-chromosome-shape" && <ChromosomeShapeSvg />}
          {vis.kind === "svg-energy-transform" && <EnergyTransformSvg />}
          {vis.kind === "svg-earth-rotation" && <EarthRotationSvg />}
          {vis.kind === "svg-greenhouse-lab" && <GreenhouseLabSvg />}
          {vis.kind === "svg-landforms" && <LandformsSvg />}
          {vis.kind === "svg-pollution-shield" && <PollutionShieldSvg />}
          {vis.kind === "svg-tech-timeline" && <TechTimelineSvg />}
        </article>
      ))}
    </section>
  );
}
