import React, { useState } from 'react';

interface PhaseConfig {
  id: number;
  code: string;
  label: string;
  timecode: string;
  caption: string;
}

const PHASES: PhaseConfig[] = [
  {
    id: 0,
    code: 'F-01',
    label: 'Fijar presión',
    timecode: 'Q2 · 08:14',
    caption: 'El central conduce 3 metros para fijar al delantero rival y abrir la línea interior.',
  },
  {
    id: 1,
    code: 'F-02',
    label: 'Romper línea',
    timecode: 'Q2 · 08:17',
    caption: 'Pase tenso al palo derecho del volante perfilado antes de que bascule el medio rival.',
  },
  {
    id: 2,
    code: 'F-03',
    label: 'Atacar el área',
    timecode: 'Q2 · 08:21',
    caption: 'Conducción diagonal a la D y descarga al segundo palo explotando el 2v1 generado.',
  },
];

export const HeroTacticalBoard: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number>(1);
  const current = PHASES[activePhase];

  return (
    <div className="relative rounded-xl border border-[#0A192F]/18 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] shadow-[0_12px_36px_-16px_rgba(10,25,47,0.16)] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)] overflow-hidden transition-colors duration-200">
      {/* Top Blueprint Header Bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F4F6F8]/90 dark:bg-[#091526]">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#22C55E]" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#0A192F] dark:text-slate-100 uppercase">
            PIZARRA // {current.code}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-[#0A192F]/65 dark:text-slate-400">
          <span>{current.timecode}</span>
          <span className="hidden sm:inline text-[#0A192F]/35 dark:text-slate-600">|</span>
          <span className="hidden sm:inline">91.4M × 55M</span>
        </div>
      </div>

      {/* Main Field Hockey Pitch SVG */}
      <div className="relative bg-pitch-grid p-3 sm:p-4">
        <svg
          viewBox="0 0 460 285"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Pizarra táctica interactiva de hockey sobre césped"
        >
          <defs>
            <marker id="hb-pass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38BDF8" />
            </marker>
            <marker id="hb-space" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#22C55E" />
            </marker>
            <marker id="hb-press" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#EF4444" />
            </marker>
            <pattern id="hb-hatch-green" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="7" stroke="#22C55E" strokeWidth="1.3" strokeOpacity="0.38" />
            </pattern>
            <pattern id="hb-hatch-red" width="7" height="7" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="7" stroke="#EF4444" strokeWidth="1.3" strokeOpacity="0.38" />
            </pattern>
          </defs>

          {/* Coordinate frame ticks */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="var(--svg-line)" fillOpacity="0.48">
            <text x="26" y="15">00M</text>
            <text x="126" y="15">23M</text>
            <text x="226" y="15">45.7M</text>
            <text x="328" y="15">23M</text>
            <text x="415" y="15">91.4M</text>
          </g>

          {/* Authentic Field Hockey Pitch Lines */}
          <g stroke="var(--svg-line)" strokeOpacity="0.32" fill="none">
            <rect x="24" y="24" width="412" height="236" strokeWidth="1.4" strokeOpacity="0.55" />
            {/* Halfway line */}
            <line x1="230" y1="24" x2="230" y2="260" strokeWidth="1.2" />
            {/* 23m lines */}
            <line x1="127" y1="24" x2="127" y2="260" strokeWidth="1.15" />
            <line x1="333" y1="24" x2="333" y2="260" strokeWidth="1.15" />
            {/* Left Shooting Circle (D) & 5m dotted */}
            <path d="M 24 72 A 58 58 0 0 1 82 130 L 82 154 A 58 58 0 0 1 24 212" stroke="var(--svg-line)" strokeOpacity="0.6" strokeWidth="1.5" />
            <path d="M 24 54 A 76 76 0 0 1 100 130 L 100 154 A 76 76 0 0 1 24 230" strokeDasharray="4 4" strokeWidth="1" />
            <circle cx="52" cy="142" r="2.2" fill="var(--svg-line)" fillOpacity="0.55" stroke="none" />
            {/* Right Shooting Circle (D) & 5m dotted */}
            <path d="M 436 72 A 58 58 0 0 0 378 130 L 378 154 A 58 58 0 0 0 436 212" stroke="var(--svg-line)" strokeOpacity="0.6" strokeWidth="1.5" />
            <path d="M 436 54 A 76 76 0 0 0 360 130 L 360 154 A 76 76 0 0 0 436 230" strokeDasharray="4 4" strokeWidth="1" />
            <circle cx="408" cy="142" r="2.2" fill="var(--svg-line)" fillOpacity="0.55" stroke="none" />
            {/* Goals */}
            <rect x="14" y="128" width="10" height="28" stroke="var(--svg-line)" strokeOpacity="0.7" strokeWidth="1.5" fill="var(--svg-line)" fillOpacity="0.08" />
            <rect x="436" y="128" width="10" height="28" stroke="var(--svg-line)" strokeOpacity="0.7" strokeWidth="1.5" fill="var(--svg-line)" fillOpacity="0.08" />
            {/* Subtle horizontal lane guides */}
            <line x1="24" y1="88" x2="436" y2="88" stroke="var(--svg-line)" strokeOpacity="0.1" strokeDasharray="2 6" />
            <line x1="24" y1="196" x2="436" y2="196" stroke="var(--svg-line)" strokeOpacity="0.1" strokeDasharray="2 6" />
          </g>

          {/* PHASE 0: FIJAR PRESIÓN */}
          {activePhase === 0 && (
            <g>
              <ellipse cx="144" cy="126" rx="34" ry="26" fill="url(#hb-hatch-red)" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="4 3" />
              <rect x="182" y="156" width="84" height="44" rx="6" fill="url(#hb-hatch-green)" stroke="#22C55E" strokeWidth="1.2" />
              <path d="M 92 146 L 124 140" stroke="#38BDF8" strokeWidth="2.4" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 128 140 L 210 174" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5 4" className="animate-tactical-dash" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 164 114 L 142 130" stroke="#EF4444" strokeWidth="2" fill="none" markerEnd="url(#hb-press)" />
              <path d="M 244 198 L 218 178" stroke="#22C55E" strokeWidth="2" strokeDasharray="4 3" fill="none" markerEnd="url(#hb-space)" />

              <g>
                <circle cx="92" cy="146" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.5" className="animate-pulse-node" />
                <circle cx="92" cy="146" r="9.5" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                <text x="92" y="149.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">2</text>
              </g>
              {[
                { x: 112, y: 66, n: '4' },
                { x: 116, y: 222, n: '3' },
                { x: 248, y: 202, n: '8' },
                { x: 274, y: 110, n: '10' },
                { x: 344, y: 142, n: '9' },
              ].map((p) => (
                <g key={p.n}>
                  <circle cx={p.x} cy={p.y} r="9" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                  <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">{p.n}</text>
                </g>
              ))}
              {[
                { x: 168, y: 112 },
                { x: 176, y: 172 },
                { x: 224, y: 92 },
                { x: 266, y: 164 },
                { x: 332, y: 122 },
              ].map((d, i) => (
                <g key={i}>
                  <circle cx={d.x} cy={d.y} r="8.5" fill="var(--svg-defender-fill)" stroke="#EF4444" strokeWidth="2" />
                  <path d={`M ${d.x - 3} ${d.y - 3} L ${d.x + 3} ${d.y + 3} M ${d.x + 3} ${d.y - 3} L ${d.x - 3} ${d.y + 3}`} stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              ))}
              <text x="190" y="151" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-space)">ESPACIO INTERIOR</text>
              <text x="114" y="96" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-press)">ATRAE MARCA</text>
            </g>
          )}

          {/* PHASE 1: ROMPER LÍNEA */}
          {activePhase === 1 && (
            <g>
              <ellipse cx="268" cy="166" rx="46" ry="28" fill="url(#hb-hatch-green)" stroke="#22C55E" strokeWidth="1.3" />
              <line x1="212" y1="82" x2="226" y2="176" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.65" />
              <path d="M 134 144 L 254 166" stroke="#38BDF8" strokeWidth="2.8" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 272 162 L 352 104" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 3" className="animate-tactical-dash" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 332 136 L 358 104" stroke="#22C55E" strokeWidth="2" fill="none" markerEnd="url(#hb-space)" />
              <path d="M 228 178 L 248 170" stroke="#EF4444" strokeWidth="1.8" fill="none" markerEnd="url(#hb-press)" />

              <g>
                <circle cx="264" cy="166" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.5" className="animate-pulse-node" />
                <circle cx="264" cy="166" r="9.5" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                <text x="264" y="169.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">8</text>
              </g>
              {[
                { x: 126, y: 144, n: '2' },
                { x: 162, y: 66, n: '4' },
                { x: 174, y: 224, n: '3' },
                { x: 328, y: 138, n: '9' },
                { x: 326, y: 206, n: '11' },
              ].map((p) => (
                <g key={p.n}>
                  <circle cx={p.x} cy={p.y} r="9" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                  <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">{p.n}</text>
                </g>
              ))}
              {[
                { x: 160, y: 126 },
                { x: 212, y: 100 },
                { x: 224, y: 180 },
                { x: 312, y: 108 },
                { x: 356, y: 162 },
              ].map((d, i) => (
                <g key={i}>
                  <circle cx={d.x} cy={d.y} r="8.5" fill="var(--svg-defender-fill)" stroke="#EF4444" strokeWidth="2" />
                  <path d={`M ${d.x - 3} ${d.y - 3} L ${d.x + 3} ${d.y + 3} M ${d.x + 3} ${d.y - 3} L ${d.x - 3} ${d.y + 3}`} stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              ))}
              <text x="150" y="138" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-pass)">PASE DE RUPTURA</text>
              <text x="234" y="206" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-space)">RECEPCIÓN PERFILADA</text>
            </g>
          )}

          {/* PHASE 2: ATACAR EL ÁREA */}
          {activePhase === 2 && (
            <g>
              <ellipse cx="404" cy="176" rx="26" ry="20" fill="url(#hb-hatch-green)" stroke="#22C55E" strokeWidth="1.3" />
              <circle cx="364" cy="112" r="24" fill="url(#hb-hatch-red)" stroke="#EF4444" strokeWidth="1.1" strokeDasharray="3 3" />
              <path d="M 332 96 L 372 118" stroke="#38BDF8" strokeWidth="2.4" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 378 126 L 402 168" stroke="#38BDF8" strokeWidth="2.8" strokeDasharray="6 3" className="animate-tactical-dash" fill="none" markerEnd="url(#hb-pass)" />
              <path d="M 342 204 L 396 178" stroke="#22C55E" strokeWidth="2.2" fill="none" markerEnd="url(#hb-space)" />
              <path d="M 392 108 L 376 116" stroke="#EF4444" strokeWidth="1.8" fill="none" markerEnd="url(#hb-press)" />

              <g>
                <circle cx="374" cy="120" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.5" className="animate-pulse-node" />
                <circle cx="374" cy="120" r="9.5" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                <text x="374" y="123.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">9</text>
              </g>
              {[
                { x: 280, y: 148, n: '8' },
                { x: 340, y: 206, n: '11' },
                { x: 318, y: 66, n: '7' },
                { x: 236, y: 112, n: '5' },
                { x: 236, y: 184, n: '2' },
              ].map((p) => (
                <g key={p.n}>
                  <circle cx={p.x} cy={p.y} r="9" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
                  <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--svg-attacker-text)">{p.n}</text>
                </g>
              ))}
              {[
                { x: 394, y: 108 },
                { x: 364, y: 144 },
                { x: 320, y: 150 },
                { x: 426, y: 142 },
              ].map((d, i) => (
                <g key={i}>
                  <circle cx={d.x} cy={d.y} r="8.5" fill="var(--svg-defender-fill)" stroke="#EF4444" strokeWidth="2" />
                  <path d={`M ${d.x - 3} ${d.y - 3} L ${d.x + 3} ${d.y + 3} M ${d.x + 3} ${d.y - 3} L ${d.x - 3} ${d.y + 3}`} stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              ))}
              <text x="322" y="226" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-space)">DESCARGA 2° PALO</text>
              <text x="278" y="88" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="var(--svg-label-press)">ATRAE DOBLE MARCA</text>
            </g>
          )}
        </svg>

        {/* Legend bar */}
        <div className="mt-2 pt-2.5 border-t border-[#0A192F]/10 dark:border-slate-400/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#0A192F]/75 dark:text-slate-300">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-[#38BDF8] inline-block" />
              Pase / vector
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#22C55E]/25 border border-[#22C55E] inline-block" />
              Espacio / ventaja
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEF2F2] dark:bg-[#2A1216] border border-[#EF4444] inline-block" />
              Presión / alerta
            </span>
          </div>
          <span className="text-[#0A192F]/45 dark:text-slate-500">CLICK PARA CAMBIAR FASE</span>
        </div>
      </div>

      {/* Interactive Phase Switcher */}
      <div className="border-t border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F4F6F8] dark:bg-[#091526] p-3">
        <div className="grid grid-cols-3 gap-2">
          {PHASES.map((phase) => {
            const isActive = phase.id === activePhase;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhase(phase.id)}
                className={`text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] border-[#0A192F] dark:border-[#38BDF8] shadow-xs'
                    : 'bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F]/80 dark:text-slate-300 border-[#0A192F]/12 dark:border-slate-400/18 hover:border-[#0A192F]/35 dark:hover:border-[#38BDF8]/50'
                }`}
              >
                <div
                  className={`font-mono text-[10px] ${
                    isActive
                      ? 'text-[#38BDF8] dark:text-[#07111F]/80 font-bold'
                      : 'text-[#0A192F]/50 dark:text-slate-400'
                  }`}
                >
                  {phase.code}
                </div>
                <div className="text-xs font-semibold leading-tight mt-0.5">{phase.label}</div>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 px-1 text-xs leading-relaxed text-[#0F172A]/80 dark:text-slate-300">
          <span className="font-mono font-semibold text-[#0A192F] dark:text-[#38BDF8] mr-1.5">
            [{current.code}]
          </span>
          {current.caption}
        </p>
      </div>
    </div>
  );
};
