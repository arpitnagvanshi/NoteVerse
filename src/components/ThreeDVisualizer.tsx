import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Box, Play, Pause, RefreshCw, Zap, Eye, Sliders, Layers } from 'lucide-react';

interface ThreeDVisualizerProps {
  initialType?: string;
}

export const ThreeDVisualizer: React.FC<ThreeDVisualizerProps> = ({ initialType = 'circuit' }) => {
  const [modelType, setModelType] = useState<string>(initialType);
  const mountRef = useRef<HTMLDivElement>(null);

  // Circuit simulator states
  const [voltage, setVoltage] = useState<number>(12);
  const [resistance, setResistance] = useState<number>(4);
  const [switchOn, setSwitchOn] = useState<boolean>(true);

  // Optics simulator states
  const [lensType, setLensType] = useState<'convex' | 'concave'>('convex');
  const [focalLength, setFocalLength] = useState<number>(15);
  const [objectDistance, setObjectDistance] = useState<number>(30);

  // Computed values
  const currentAmp = switchOn ? (voltage / resistance).toFixed(2) : '0.00';
  const powerWatt = switchOn ? ((voltage * voltage) / resistance).toFixed(2) : '0.00';

  // Optics calculation: 1/f = 1/v - 1/u => 1/v = 1/f + 1/u = (u + f)/(u*f) => v = (u*f)/(u+f)
  // Note: in standard Cartesian sign convention u is negative (-u_val)
  const uSign = -Math.abs(objectDistance);
  const fSign = lensType === 'convex' ? Math.abs(focalLength) : -Math.abs(focalLength);
  const vComputed = (uSign * fSign) / (uSign + fSign);
  const magnification = (vComputed / uSign).toFixed(2);

  // 3D Three.js Molecule Renderer
  useEffect(() => {
    if (modelType !== 'molecule' || !mountRef.current) return;

    const container = mountRef.current;
    container.innerHTML = '';

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 350;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a); // dark blue slate

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    // Create Molecule Group (H2O water molecule)
    const moleculeGroup = new THREE.Group();

    // Oxygen atom (Red)
    const oGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const oMat = new THREE.MeshPhongMaterial({ color: 0xef4444, shininess: 100 });
    const oxygen = new THREE.Mesh(oGeo, oMat);
    moleculeGroup.add(oxygen);

    // Hydrogen atom 1 (White)
    const hGeo = new THREE.SphereGeometry(0.5, 32, 32);
    const hMat = new THREE.MeshPhongMaterial({ color: 0xf8fafc, shininess: 80 });
    const h1 = new THREE.Mesh(hGeo, hMat);
    h1.position.set(-1.4, -0.8, 0);
    moleculeGroup.add(h1);

    // Hydrogen atom 2 (White)
    const h2 = new THREE.Mesh(hGeo, hMat);
    h2.position.set(1.4, -0.8, 0);
    moleculeGroup.add(h2);

    // Bonds (Cylinders)
    const bondMat = new THREE.MeshPhongMaterial({ color: 0x94a3b8 });
    
    // Bond 1
    const b1Geo = new THREE.CylinderGeometry(0.15, 0.15, 1.6, 16);
    const bond1 = new THREE.Mesh(b1Geo, bondMat);
    bond1.position.set(-0.7, -0.4, 0);
    bond1.rotation.z = Math.PI / 3.2;
    moleculeGroup.add(bond1);

    // Bond 2
    const bond2 = new THREE.Mesh(b1Geo, bondMat);
    bond2.position.set(0.7, -0.4, 0);
    bond2.rotation.z = -Math.PI / 3.2;
    moleculeGroup.add(bond2);

    scene.add(moleculeGroup);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      moleculeGroup.rotation.y += 0.01;
      moleculeGroup.rotation.x += 0.005;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [modelType]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      {/* Header & Type Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Interactive 3D Science Models</h2>
            <p className="text-xs text-slate-400">
              Explore molecules, electric circuits, human anatomy & optics in real-time
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          {[
            { id: 'circuit', label: '⚡ Circuit Simulator' },
            { id: 'molecule', label: '🧪 3D Molecule (H2O)' },
            { id: 'organ', label: '🫀 Human Heart' },
            { id: 'optics', label: '🔭 Ray Optics' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setModelType(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                modelType === item.id
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. MODEL: Interactive Electric Circuit Simulator */}
      {modelType === 'circuit' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
              <Sliders className="w-4 h-4" /> Circuit Parameters
            </h3>

            {/* Switch Toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-700">
              <span className="font-semibold text-slate-300">Circuit Switch:</span>
              <button
                onClick={() => setSwitchOn(!switchOn)}
                className={`px-4 py-1.5 rounded-lg font-bold transition ${
                  switchOn
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                    : 'bg-rose-600/30 text-rose-300 border border-rose-500/40'
                }`}
              >
                {switchOn ? 'SWITCH CLOSED (ON)' : 'SWITCH OPEN (OFF)'}
              </button>
            </div>

            {/* Voltage Slider */}
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-300">DC Voltage (V):</span>
                <span className="text-amber-400 font-bold font-mono">{voltage} Volts</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* Resistance Slider */}
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-300">Resistor (R):</span>
                <span className="text-indigo-400 font-bold font-mono">{resistance} Ohms (Ω)</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* Meter Readings */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <span className="font-bold text-slate-400 block border-b border-slate-800 pb-1">
                Ammeter & Power Readings
              </span>
              <div className="flex justify-between font-mono font-bold text-sm">
                <span className="text-slate-300">Current (I = V/R):</span>
                <span className="text-emerald-400">{currentAmp} Amperes (A)</span>
              </div>
              <div className="flex justify-between font-mono font-bold text-sm">
                <span className="text-slate-300">Power Dispersed (P = V²/R):</span>
                <span className="text-amber-400">{powerWatt} Watts (W)</span>
              </div>
            </div>
          </div>

          {/* Interactive Circuit Canvas */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center relative min-h-[300px]">
            <svg className="w-full h-64" viewBox="0 0 500 280">
              {/* Main Wires */}
              <rect
                x="60"
                y="40"
                width="380"
                height="200"
                rx="20"
                fill="none"
                stroke={switchOn ? '#3b82f6' : '#475569'}
                strokeWidth="4"
              />

              {/* DC Battery (Top Center) */}
              <g transform="translate(210, 20)">
                <rect x="0" y="10" width="80" height="40" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" rx="6" />
                <text x="15" y="35" fill="#f59e0b" fontSize="14" fontWeight="bold">
                  {voltage}V DC
                </text>
                <line x1="-20" y1="30" x2="0" y2="30" stroke="#f59e0b" strokeWidth="4" />
                <line x1="80" y1="30" x2="100" y2="30" stroke="#f59e0b" strokeWidth="4" />
              </g>

              {/* Resistor Zig-zag (Bottom Center) */}
              <g transform="translate(190, 230)">
                <path
                  d="M 0 10 L 20 10 L 25 -5 L 35 25 L 45 -5 L 55 25 L 65 -5 L 75 25 L 80 10 L 100 10"
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="3"
                />
                <text x="30" y="45" fill="#818cf8" fontSize="13" fontWeight="bold">
                  R = {resistance} Ω
                </text>
              </g>

              {/* Ammeter (Right Wire) */}
              <g transform="translate(420, 120)">
                <circle cx="20" cy="20" r="22" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
                <text x="15" y="25" fill="#10b981" fontSize="14" fontWeight="bold">
                  A
                </text>
              </g>

              {/* Switch (Left Wire) */}
              <g transform="translate(40, 120)">
                <circle cx="20" cy="10" r="4" fill="#cbd5e1" />
                <circle cx="20" cy="35" r="4" fill="#cbd5e1" />
                <line
                  x1="20"
                  y1="10"
                  x2={switchOn ? '20' : '5'}
                  y2={switchOn ? '35' : '15'}
                  stroke={switchOn ? '#10b981' : '#ef4444'}
                  strokeWidth="4"
                />
              </g>

              {/* Animated Electrons Flowing when Switch ON */}
              {switchOn && (
                <g>
                  <circle cx="150" cy="40" r="4" fill="#60a5fa">
                    <animate attributeName="cx" values="60;440" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="440" cy="100" r="4" fill="#60a5fa">
                    <animate attributeName="cy" values="40;240" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="300" cy="240" r="4" fill="#60a5fa">
                    <animate attributeName="cx" values="440;60" dur="2s" repeatCount="indefinite" />
                  </circle>
                </g>
              )}
            </svg>

            <span className="text-xs text-slate-400 mt-2 font-mono">
              Status: {switchOn ? '⚡ Electrons flowing in closed loop' : '❌ Open circuit (No current)'}
            </span>
          </div>
        </div>
      )}

      {/* 2. MODEL: 3D Molecule Renderer */}
      {modelType === 'molecule' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Drag / rotate 3D Water Molecule (H₂O)</span>
            <span className="text-indigo-400 font-semibold">Bond Angle: 104.5° • Polar Covalent</span>
          </div>
          <div ref={mountRef} className="w-full h-80 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden" />
        </div>
      )}

      {/* 3. MODEL: Human Heart & Circulation */}
      {modelType === 'organ' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[280px]">
            {/* Heart SVG illustration */}
            <svg className="w-56 h-56 animate-pulse" viewBox="0 0 200 200">
              <path
                d="M 100 170 C 20 110 20 40 70 30 C 90 25 100 45 100 45 C 100 45 110 25 130 30 C 180 40 180 110 100 170 Z"
                fill="#ef4444"
                stroke="#b91c1c"
                strokeWidth="4"
              />
              <path
                d="M 100 45 L 100 170"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeDasharray="4,4"
              />
              <text x="45" y="75" fill="#ffffff" fontSize="11" fontWeight="bold">Right Atrium</text>
              <text x="110" y="75" fill="#ffffff" fontSize="11" fontWeight="bold">Left Atrium</text>
              <text x="40" y="125" fill="#ffffff" fontSize="11" fontWeight="bold">Right Ventricle</text>
              <text x="110" y="125" fill="#ffffff" fontSize="11" fontWeight="bold">Left Ventricle</text>
            </svg>
          </div>

          <div className="space-y-3 text-xs">
            <h3 className="font-bold text-base text-rose-400">4-Chambered Human Heart Mechanics</h3>
            <p className="text-slate-300 leading-relaxed">
              1. **Deoxygenated Blood:** Enters Right Atrium via Vena Cava -&gt; Right Ventricle -&gt; Pulmonary Artery -&gt; Lungs for oxygenation.
            </p>
            <p className="text-slate-300 leading-relaxed">
              2. **Oxygenated Blood:** Enters Left Atrium via Pulmonary Vein -&gt; Left Ventricle -&gt; Aorta -&gt; Entire Body.
            </p>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-amber-300 font-semibold">
              Double Circulation ensures non-mixing of oxygenated and deoxygenated blood for high metabolic rate.
            </div>
          </div>
        </div>
      )}

      {/* 4. MODEL: Ray Optics Lens Simulator */}
      {modelType === 'optics' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-indigo-300">Lens Parameters</h3>

            <div className="flex gap-2">
              <button
                onClick={() => setLensType('convex')}
                className={`flex-1 py-1.5 rounded-lg font-bold ${
                  lensType === 'convex' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                }`}
              >
                Convex (Converging)
              </button>
              <button
                onClick={() => setLensType('concave')}
                className={`flex-1 py-1.5 rounded-lg font-bold ${
                  lensType === 'concave' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                }`}
              >
                Concave (Diverging)
              </button>
            </div>

            <div>
              <span className="text-slate-300 block mb-1 font-semibold">Focal Length (f): {focalLength} cm</span>
              <input
                type="range"
                min="5"
                max="30"
                value={focalLength}
                onChange={(e) => setFocalLength(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-900"
              />
            </div>

            <div>
              <span className="text-slate-300 block mb-1 font-semibold">Object Distance (u): {objectDistance} cm</span>
              <input
                type="range"
                min="10"
                max="60"
                value={objectDistance}
                onChange={(e) => setObjectDistance(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-900"
              />
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 font-mono space-y-1">
              <div>Calculated v: <span className="text-emerald-400 font-bold">{vComputed.toFixed(1)} cm</span></div>
              <div>Magnification m: <span className="text-purple-400 font-bold">{magnification}</span></div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center">
            <svg className="w-full h-56" viewBox="0 0 500 200">
              {/* Principal Axis */}
              <line x1="10" y1="100" x2="490" y2="100" stroke="#475569" strokeWidth="2" strokeDasharray="4,4" />

              {/* Lens (Center) */}
              {lensType === 'convex' ? (
                <path d="M 250 20 C 270 60 270 140 250 180 C 230 140 230 60 250 20 Z" fill="#38bdf8" opacity="0.6" stroke="#0284c7" strokeWidth="2" />
              ) : (
                <path d="M 240 20 L 260 20 C 250 60 250 140 260 180 L 240 180 C 250 140 250 60 240 20 Z" fill="#38bdf8" opacity="0.6" stroke="#0284c7" strokeWidth="2" />
              )}

              {/* Focus F1 and F2 */}
              <circle cx={250 - focalLength * 3} cy="100" r="4" fill="#f59e0b" />
              <text x={250 - focalLength * 3 - 8} y="120" fill="#f59e0b" fontSize="10">F1</text>

              <circle cx={250 + focalLength * 3} cy="100" r="4" fill="#f59e0b" />
              <text x={250 + focalLength * 3 - 8} y="120" fill="#f59e0b" fontSize="10">F2</text>

              {/* Object Arrow */}
              <line x1={250 - objectDistance * 3} y1="100" x2={250 - objectDistance * 3} y2="40" stroke="#ef4444" strokeWidth="4" />
              <polygon points={`${250 - objectDistance * 3 - 4},40 ${250 - objectDistance * 3 + 4},40 ${250 - objectDistance * 3},30`} fill="#ef4444" />

              {/* Rays */}
              <line x1={250 - objectDistance * 3} y1="40" x2="250" y2="40" stroke="#facc15" strokeWidth="2" />
              <line x1="250" y1="40" x2={250 + vComputed * 3} y2="100" stroke="#facc15" strokeWidth="2" />
            </svg>
            <span className="text-xs text-slate-400">Ray optics simulation according to Lens Formula 1/f = 1/v - 1/u</span>
          </div>
        </div>
      )}
    </div>
  );
};
