"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

type DriverProps = {
  onSpeed: (speed: number) => void;
  onDistance: (distance: number) => void;
  onCrash: () => void;
  running: boolean;
  controls: { current: Record<string, boolean> };
};

type TrafficKind = "sedan" | "bus" | "lorry";

const traffic: { kind: TrafficKind; color: string; startZ: number; lane: number }[] = [
  { kind: "sedan", color: "#2563eb", startZ: -34, lane: -1 },
  { kind: "bus", color: "#f59e0b", startZ: -55, lane: 1 },
  { kind: "lorry", color: "#e5e7eb", startZ: -76, lane: 0 },
];

function Wheel({ position, radius = 0.3 }: { position: [number, number, number]; radius?: number }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, 0.2, 24]} />
        <meshStandardMaterial color="#111318" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.106, 0]}>
        <cylinderGeometry args={[radius * 0.53, radius * 0.53, 0.018, 16]} />
        <meshStandardMaterial color="#aab3c0" metalness={0.8} roughness={0.24} />
      </mesh>
    </group>
  );
}

function SportsCar() {
  const glass = new THREE.MeshPhysicalMaterial({ color: "#152b3c", metalness: 0.38, roughness: 0.16, clearcoat: 1 });
  return (
    <group>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[1.72, 0.48, 3.05]} />
        <meshPhysicalMaterial color="#d7193f" metalness={0.62} roughness={0.22} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.83, -0.28]} castShadow>
        <boxGeometry args={[1.32, 0.57, 1.43]} />
        <meshPhysicalMaterial color="#e52c4e" metalness={0.48} roughness={0.2} clearcoat={0.9} />
      </mesh>
      <mesh position={[0, 0.85, -0.29]}>
        <boxGeometry args={[1.2, 0.41, 1.31]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[0, 0.53, 1.14]}>
        <boxGeometry args={[1.28, 0.1, 0.32]} />
        <meshStandardMaterial color="#fae9c0" emissive="#ffc46a" emissiveIntensity={1.3} />
      </mesh>
      <mesh position={[0, 0.35, 1.53]}>
        <boxGeometry args={[1.7, 0.16, 0.12]} />
        <meshStandardMaterial color="#242832" metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.38, -1.54]}>
        <boxGeometry args={[1.66, 0.17, 0.14]} />
        <meshStandardMaterial color="#292d36" metalness={0.4} />
      </mesh>
      {[-0.61, 0.61].map((x) => (
        <mesh key={x} position={[x, 0.53, -1.17]}>
          <boxGeometry args={[0.36, 0.1, 0.08]} />
          <meshStandardMaterial color="#ff263d" emissive="#e40020" emissiveIntensity={0.8} />
        </mesh>
      ))}
      {[-0.91, 0.91].map((x) => [-1.03, 1.04].map((z) => (
        <Wheel key={`${x}-${z}`} position={[x, 0.31, z]} radius={0.34} />
      )))}
      <mesh position={[0, 0.81, -1.48]}>
        <boxGeometry args={[1.48, 0.08, 0.12]} />
        <meshStandardMaterial color="#171a21" />
      </mesh>
      <mesh position={[0, 0.76, 1.58]}>
        <boxGeometry args={[1.3, 0.06, 0.08]} />
        <meshStandardMaterial color="#171a21" />
      </mesh>
    </group>
  );
}

function TrafficVehicle({ kind, color }: { kind: TrafficKind; color: string }) {
  const isBus = kind === "bus";
  const isLorry = kind === "lorry";
  const width = isBus ? 2.25 : isLorry ? 2.35 : 1.72;
  const length = isBus ? 5.8 : isLorry ? 5.4 : 3.15;
  const bodyY = isBus ? 1.02 : isLorry ? 0.78 : 0.48;
  const bodyH = isBus ? 1.9 : isLorry ? 1.35 : 0.52;
  const cabColor = new THREE.Color(color);
  return (
    <group>
      <mesh position={[0, bodyY, 0]} castShadow>
        <boxGeometry args={[width, bodyH, length]} />
        <meshPhysicalMaterial color={color} metalness={0.35} roughness={0.3} clearcoat={0.55} />
      </mesh>
      {isLorry && (
        <>
          <mesh position={[0, 1.15, 1.62]} castShadow>
            <boxGeometry args={[2.18, 1.95, 1.45]} />
            <meshPhysicalMaterial color={color} metalness={0.38} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.57, 2.37]}>
            <boxGeometry args={[1.75, 0.66, 0.04]} />
            <meshStandardMaterial color="#173044" metalness={0.35} roughness={0.18} />
          </mesh>
          <mesh position={[0, 1.1, 2.38]}>
            <boxGeometry args={[1.85, 0.1, 0.05]} />
            <meshStandardMaterial color="#5b6570" metalness={0.75} />
          </mesh>
        </>
      )}
      {isBus && Array.from({ length: 6 }, (_, index) => (
        <mesh key={index} position={[-0.01, 1.38, -2.35 + index * 0.88]}>
          <boxGeometry args={[width + 0.015, 0.64, 0.68]} />
          <meshStandardMaterial color="#17364a" metalness={0.36} roughness={0.16} />
        </mesh>
      ))}
      {!isBus && !isLorry && (
        <>
          <mesh position={[0, 0.83, -0.28]}>
            <boxGeometry args={[1.35, 0.58, 1.42]} />
            <meshPhysicalMaterial color={cabColor.clone().multiplyScalar(0.82)} metalness={0.3} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.85, -0.27]}>
            <boxGeometry args={[1.25, 0.42, 1.28]} />
            <meshStandardMaterial color="#163247" metalness={0.35} roughness={0.18} />
          </mesh>
        </>
      )}
      {isBus && <mesh position={[0, 0.52, length / 2 - 0.07]}>
        <boxGeometry args={[1.9, 0.16, 0.12]} />
        <meshStandardMaterial color="#292d33" />
      </mesh>}
      {[-0.68, 0.68].map((x) => (
        <mesh key={x} position={[x, 0.43, length / 2 + 0.02]}>
          <boxGeometry args={[0.38, 0.14, 0.05]} />
          <meshStandardMaterial color="#fff0c7" emissive="#ffc768" emissiveIntensity={1.1} />
        </mesh>
      ))}
      {[-1, 1].map((x) => (isBus ? [-2, 0, 2] : [-1.7, 1.7]).map((z) => (
        <Wheel key={`${x}-${z}`} position={[x * (width / 2 - 0.04), 0.31, z]} radius={isBus ? 0.38 : 0.34} />
      )))}
      {isLorry && <mesh position={[0, 0.16, -0.1]}>
        <boxGeometry args={[2.1, 0.08, length - 0.2]} />
        <meshStandardMaterial color="#58616c" metalness={0.55} roughness={0.42} />
      </mesh>}
    </group>
  );
}

function PlayerCar({ onSpeed, onDistance, onCrash, running, controls }: DriverProps) {
  const car = useRef<THREE.Group>(null);
  const speed = useRef(0);
  const distance = useRef(0);
  const trafficRefs = useRef<(THREE.Group | null)[]>([]);
  const trafficZ = useRef(traffic.map((vehicle) => vehicle.startZ));

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      controls.current[event.key.toLowerCase()] = true;
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(event.key.toLowerCase())) event.preventDefault();
    };
    const up = (event: KeyboardEvent) => { controls.current[event.key.toLowerCase()] = false; };
    const clear = () => { controls.current = {}; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }, [controls]);

  useFrame((_, delta) => {
    if (!running || !car.current) return;
    const player = car.current;
    const dt = Math.min(delta, 0.04);
    const accelerate = controls.current.arrowup || controls.current.w;
    const brake = controls.current.arrowdown || controls.current.s;
    const left = controls.current.arrowleft || controls.current.a;
    const right = controls.current.arrowright || controls.current.d;

    speed.current = THREE.MathUtils.clamp(speed.current + (accelerate ? 32 : brake ? -55 : -8) * dt, 0, 180);
    const targetX = left ? -3.1 : right ? 3.1 : 0;
    player.position.x = THREE.MathUtils.damp(player.position.x, targetX, 7, dt);
    player.rotation.z = THREE.MathUtils.damp(player.rotation.z, left ? 0.1 : right ? -0.1 : 0, 8, dt);

    const movement = (speed.current / 180) * 28 * dt;
    distance.current += movement;
    onSpeed(Math.round(speed.current));
    onDistance(Math.floor(distance.current * 10));

    traffic.forEach((vehicle, index) => {
      const current = trafficRefs.current[index];
      if (!current) return;
      trafficZ.current[index] += movement;
      if (trafficZ.current[index] > 9) {
        trafficZ.current[index] = -55 - Math.random() * 35;
        current.position.x = (Math.floor(Math.random() * 3) - 1) * 3.1;
      }
      current.position.z = trafficZ.current[index];
      const vehicleLength = vehicle.kind === "bus" ? 5.8 : vehicle.kind === "lorry" ? 5.4 : 3.15;
        if (Math.abs(current.position.x - player.position.x) < 1.65 &&
          Math.abs(trafficZ.current[index] - player.position.z) < (vehicleLength + 3.05) / 2) {
        speed.current = 0;
        onCrash();
      }
    });
  });

  return (
    <>
      <group ref={car} position={[0, 0, 5.2]}>
        <SportsCar />
      </group>
      {traffic.map((vehicle, index) => (
        <group
          key={vehicle.kind}
          ref={(instance) => { trafficRefs.current[index] = instance; }}
          position={[vehicle.lane * 3.1, 0, vehicle.startZ]}
        >
          <TrafficVehicle kind={vehicle.kind} color={vehicle.color} />
        </group>
      ))}
    </>
  );
}

function Roadside({ running }: { running: boolean }) {
  const scenery = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!running || !scenery.current) return;
    scenery.current.children.forEach((chunk) => {
      chunk.position.z += delta * 13;
      if (chunk.position.z > 13) chunk.position.z -= 78;
    });
  });

  return (
    <group ref={scenery}>
      {Array.from({ length: 13 }, (_, index) => (
        <group key={index} position={[0, 0, -62 + index * 6]}>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 8, 0, 0]}>
              <mesh position={[0, 1.45, 0]} castShadow>
                <cylinderGeometry args={[0.13, 0.2, 2.9, 8]} />
                <meshStandardMaterial color="#51463b" roughness={1} />
              </mesh>
              <mesh position={[0, 3.05, 0]} castShadow>
                <coneGeometry args={[1.25, 3.1, 9]} />
                <meshStandardMaterial color={index % 2 ? "#254d39" : "#315c3d"} roughness={0.9} />
              </mesh>
              <mesh position={[side * -1.4, 1.25, 1.3]} castShadow>
                <boxGeometry args={[0.12, 0.55, 0.1]} />
                <meshStandardMaterial color="#d8dce2" />
              </mesh>
              <mesh position={[side * -1.4, 1.52, 1.3]}>
                <boxGeometry args={[0.16, 0.08, 0.12]} />
                <meshStandardMaterial color="#f0c84b" emissive="#f0b52d" emissiveIntensity={0.35} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

function Track({ running, onSpeed, onDistance, onCrash, controls }: DriverProps) {
  const lines = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!running || !lines.current) return;
    lines.current.children.forEach((child) => {
      child.position.z += delta * 13;
      if (child.position.z > 10) child.position.z -= 48;
    });
  });

  return (
    <>
      <color attach="background" args={["#a9c5d5"]} />
      <fog attach="fog" args={["#a9c5d5", 35, 100]} />
      <hemisphereLight args={["#dceeff", "#52604a", 1.8]} />
      <directionalLight position={[-8, 14, 7]} intensity={3} castShadow shadow-mapSize={[1024, 1024]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -22]} receiveShadow>
        <planeGeometry args={[200, 150]} />
        <meshStandardMaterial color="#345b43" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, -22]} receiveShadow>
        <planeGeometry args={[12.5, 100]} />
        <meshStandardMaterial color="#3d4146" roughness={0.94} />
      </mesh>
      {[-6.15, 6.15].map((x) => (
        <mesh key={x} position={[x, 0.015, -22]}>
          <boxGeometry args={[0.22, 0.055, 100]} />
          <meshStandardMaterial color="#e8e7df" roughness={0.7} />
        </mesh>
      ))}
      <group ref={lines}>
        {Array.from({ length: 12 }, (_, index) => (
          <group key={index} position={[0, 0, -42 + index * 4]}>
            {[-1.55, 1.55].map((x) => (
              <mesh key={x} position={[x, 0.025, 0]}>
                <boxGeometry args={[0.095, 0.035, 1.85]} />
                <meshStandardMaterial color="#f3f1e9" roughness={0.7} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <Roadside running={running} />
      <PlayerCar onSpeed={onSpeed} onDistance={onDistance} onCrash={onCrash} running={running} controls={controls} />
    </>
  );
}

export default function RacingScene() {
  const [speed, setSpeed] = useState(0);
  const [distance, setDistance] = useState(0);
  const [status, setStatus] = useState<"ready" | "running" | "crashed">("ready");
  const [raceKey, setRaceKey] = useState(0);
  const controls = useRef<Record<string, boolean>>({});

  const setControl = (key: string, pressed: boolean) => {
    controls.current[key] = pressed;
  };

  const start = () => {
    controls.current = {};
    setSpeed(0);
    setDistance(0);
    setRaceKey((current) => current + 1);
    setStatus("running");
  };

  return (
    <section className="relative h-[min(72svh,720px)] min-h-[420px] overflow-hidden rounded-xl border border-white/10 bg-slate-950 sm:rounded-2xl md:h-[min(75vh,720px)] md:min-h-[480px]">
      <Canvas shadows dpr={[1, 1.5]}>
        <PerspectiveCamera makeDefault position={[0, 3.2, 14]} fov={62} />
        <Track
          key={raceKey}
          running={status === "running"}
          onSpeed={setSpeed}
          onDistance={setDistance}
          onCrash={() => setStatus("crashed")}
          controls={controls}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between gap-2 p-3 sm:p-5">
        <div className="rounded-lg border border-white/10 bg-black/60 px-3 py-2 backdrop-blur sm:rounded-xl sm:px-4 sm:py-3">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 sm:text-xs">Speed</p>
          <p className="text-2xl font-black tabular-nums sm:text-3xl">{speed}<span className="ml-1 text-xs text-slate-400 sm:text-sm">km/h</span></p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-right backdrop-blur sm:rounded-xl sm:px-4 sm:py-3">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 sm:text-xs">Distance</p>
          <p className="text-2xl font-black tabular-nums sm:text-3xl">{distance}<span className="ml-1 text-xs text-slate-400 sm:text-sm">m</span></p>
        </div>
      </div>

      {status === "running" && (
        <div className="touch-controls pointer-events-none absolute inset-x-0 bottom-0 items-end justify-between p-3 sm:p-5">
          <div className="pointer-events-auto flex gap-2">
            {([
              ["arrowleft", "←", "Steer left"],
              ["arrowright", "→", "Steer right"],
            ] as const).map(([key, label, description]) => (
              <button
                key={key}
                type="button"
                aria-label={description}
                className="h-14 w-14 rounded-2xl border border-white/20 bg-black/65 text-2xl font-bold text-white shadow-lg backdrop-blur active:scale-95 active:bg-red-500/80"
                onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); setControl(key, true); }}
                onPointerUp={() => setControl(key, false)}
                onLostPointerCapture={() => setControl(key, false)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="pointer-events-auto flex flex-col gap-2">
            {([
              ["w", "ACCELERATE"],
              ["s", "BRAKE"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-label={label.toLowerCase()}
                className={`min-h-12 min-w-24 rounded-xl border border-white/20 px-3 text-xs font-black tracking-wider text-white shadow-lg backdrop-blur active:scale-95 ${key === "w" ? "bg-red-600/85 active:bg-red-400" : "bg-black/65 active:bg-slate-600"}`}
                onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); setControl(key, true); }}
                onPointerUp={() => setControl(key, false)}
                onLostPointerCapture={() => setControl(key, false)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {status !== "running" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-slate-900/95 p-7 text-center shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-400">SpeedX Racing</p>
            <h2 className="mt-3 text-3xl font-black">
              {status === "crashed" ? "CRASHED!" : "READY TO RACE?"}
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              {status === "crashed" ? `You travelled ${distance} metres. Try again!` : "Avoid the traffic and see how far you can drive."}
            </p>
            <button onClick={start} className="mt-7 w-full rounded-xl bg-red-500 px-6 py-4 font-bold transition hover:bg-red-400">
              {status === "crashed" ? "Race again" : "Start race"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
