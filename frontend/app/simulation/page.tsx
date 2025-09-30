'use client';

import { useEffect, useRef, useState } from 'react';
import { FiRepeat } from 'react-icons/fi';
import trainImage from '@/public/train.png';

type WeatherType = 'Clear' | 'Rain' | 'Fog';
type PriorityType = 'High' | 'Medium' | 'Low';

const stationCodes: Record<string, string> = {
  'Station A': 'DEL',
  'Junction X': 'NDLS',
  'Station B': 'CNB',
  'Branch Y': 'LKO',
  'Freight Depot': 'FD1',
};

interface TrainProps {
  id: string;
  pathId: string;
  color: string;
  duration: number;
  delay?: number;
  type: string;
  speed: number;
  from: string;
  to: string;
  priority: PriorityType;
  globalSpeedModifier: number;
  isPaused: boolean;
}

function Train({
  id,
  pathId,
  duration,
  delay = 0,
  type,
  speed,
  from,
  to,
  priority,
  globalSpeedModifier,
  isPaused,
}: TrainProps) {
  const [offset, setOffset] = useState(0);
  const [hover, setHover] = useState(false);
  const requestRef = useRef<number>();
  const startTimeRef = useRef<number>();

  useEffect(() => {
    const path = document.getElementById(pathId) as SVGPathElement;
    if (!path) return;
    const pathLength = path.getTotalLength();

    const animate = (time: number) => {
      if (hover || isPaused) {
        requestRef.current = requestAnimationFrame(animate);
        return;
      }
      if (!startTimeRef.current) startTimeRef.current = time;

      const elapsed = (time - startTimeRef.current) / 1000 - delay;
      const adjustedDuration = duration / globalSpeedModifier;
      const progress =
        ((elapsed % adjustedDuration) + adjustedDuration) % adjustedDuration;

      setOffset((progress / adjustedDuration) * pathLength);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [pathId, duration, delay, hover, globalSpeedModifier, isPaused]);

  const path = document.getElementById(pathId) as SVGPathElement | null;
  if (!path) return null;
  const point = path.getPointAtLength(offset);

  return (
    <>
      <g
        transform={`translate(${point.x}, ${point.y})`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <image href={trainImage.src} x={-56} y={-50} width="120" height="80" />
      </g>

      {hover && (
        <foreignObject x={point.x + 12} y={point.y - 40} width="160" height="100">
          <div className="bg-white text-black text-xs p-2 rounded shadow-lg border">
            <strong>{id}</strong> ({type})<br />
            Speed: {speed} km/h<br />
            Delay: {delay || 0} min<br />
            Route: {stationCodes[from]} → {stationCodes[to]}<br />
            Priority: {priority}
          </div>
        </foreignObject>
      )}
    </>
  );
}

export default function Page() {
  const [weather, setWeather] = useState<WeatherType>('Clear');
  const [speedModifier, setSpeedModifier] = useState(1);
  const [priority, setPriority] = useState<PriorityType>('Medium');
  const [resetKey, setResetKey] = useState(0);
  const [reroute, setReroute] = useState(false);
  const [maintenance, setMaintenance] = useState(false);

  useEffect(() => {
    switch (weather) {
      case 'Rain':
        setSpeedModifier(0.6);
        break;
      case 'Fog':
        setSpeedModifier(0.75);
        break;
      default:
        setSpeedModifier(1);
    }
  }, [weather]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-white via-white to-blue-50 text-black">
      {/* SIDEBAR */}
      <div className="w-80 bg-white/70 backdrop-blur-md px-6 py-18 space-y-6 border-r border-blue-200 shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-[#223D77]">🚉 Control Panel</h2>

        <div>
          <label className="block mb-1 font-medium">🌦 Weather</label>
          <select
            className="w-full p-2 bg-white border rounded"
            value={weather}
            onChange={(e) => setWeather(e.target.value as WeatherType)}
          >
            <option>Clear</option>
            <option>Rain</option>
            <option>Fog</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">⚡ Speed Modifier</label>
          <input
            type="range"
            min="0.3"
            max="1.5"
            step="0.1"
            value={speedModifier}
            onChange={(e) => setSpeedModifier(parseFloat(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-gray-600 mt-1">{speedModifier.toFixed(2)}x</p>
        </div>

        <div>
          <label className="block mb-1 font-medium">🚦 Priority</label>
          <select
            className="w-full p-2 bg-white border rounded"
            value={priority}
            onChange={(e) => setPriority(e.target.value as PriorityType)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" checked={reroute} onChange={(e) => setReroute(e.target.checked)} />
          <label className="text-sm font-medium">🔁 Rerouting Enabled</label>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" checked={maintenance} onChange={(e) => setMaintenance(e.target.checked)} />
          <label className="text-sm font-medium">🛠 Maintenance Block</label>
        </div>

        <button
          onClick={() => setResetKey((k) => k + 1)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 w-full rounded mt-4 flex items-center justify-center gap-2"
        >
          <FiRepeat /> Reset Simulation
        </button>
      </div>

      {/* SIMULATION AREA */}
      <div className="flex-1 flex justify-center items-center relative">
        {/* HUD */}
        <div className="absolute bottom-4 left-4 bg-white/80 text-black px-4 py-2 rounded shadow-lg text-sm space-y-1 border border-blue-100">
          <div>
            Trains Running: <strong>3</strong>
          </div>
          <div>
            Avg Delay: <strong>{weather === 'Clear' ? '1 min' : '5+ min'}</strong>
          </div>
          <div>
            Max Speed: <strong>{(speedModifier * 120).toFixed(0)} km/h</strong>
          </div>
          <div>
            Weather: <strong>{weather}</strong>
          </div>
        </div>

        {/* TRACKS & TRAINS */}
        <svg
          key={resetKey}
          viewBox="0 0 1000 600"
          width="100%"
          height="100%"
          className="max-w-[90%]"
        >
          {/* TRACKS */}
          <path
            id="mainline"
            d={
              maintenance
                ? 'M 50 300 Q 250 200 400 280'
                : 'M 50 300 Q 250 200 500 300 T 950 300'
            }
            stroke="#F97316"
            strokeWidth="6"
            fill="none"
            strokeDasharray={maintenance ? '10 5' : undefined}
          />
          <path
            id="branchline"
            d={
              reroute
                ? 'M 500 300 Q 550 250 700 320'
                : 'M 500 300 Q 600 150 800 200'
            }
            stroke="#3B82F6"
            strokeWidth="5"
            fill="none"
          />
          <path
            id="freightline"
            d="M 200 350 Q 400 500 700 400 T 950 450"
            stroke="#10B981"
            strokeWidth="5"
            fill="none"
          />

          {/* STATIONS */}
          <g>
            {[
              { cx: 50, cy: 300, name: 'Station A' },
              { cx: 500, cy: 300, name: 'Junction X' },
              { cx: 950, cy: 300, name: 'Station B' },
              { cx: 800, cy: 200, name: 'Branch Y' },
              { cx: 950, cy: 450, name: 'Freight Depot' },
            ].map(({ cx, cy, name }) => (
              <g key={name}>
                <circle cx={cx} cy={cy} r="12" fill="#fff" stroke="#3B82F6" strokeWidth="3" />
                <text
                  x={cx}
                  y={cy - 16}
                  fill="#1F2937"
                  fontWeight="bold"
                  fontSize="12"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  {stationCodes[name]}
                </text>
              </g>
            ))}
          </g>

          {/* TRAINS */}
          <Train
            id="Express-101"
            pathId="mainline"
            color="#F97316"
            duration={12}
            type="Express"
            speed={120}
            from="Station A"
            to="Station B"
            priority={priority}
            globalSpeedModifier={speedModifier}
            isPaused={false}
          />

          <Train
            id="Local-77"
            pathId="branchline"
            color="#3B82F6"
            duration={20}
            delay={2}
            type="Local"
            speed={80}
            from="Junction X"
            to="Branch Y"
            priority={priority}
            globalSpeedModifier={speedModifier}
            isPaused={false}
          />

          <Train
            id="Freight-55"
            pathId="freightline"
            color="#10B981"
            duration={25}
            delay={5}
            type="Freight"
            speed={60}
            from="Station A"
            to="Freight Depot"
            priority={priority}
            globalSpeedModifier={speedModifier}
            isPaused={false}
          />
        </svg>
      </div>
    </div>
  );
}
