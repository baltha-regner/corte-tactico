import React from 'react';
import type { DiagramId } from '../types/tactics';

interface TacticalDiagramProps {
  diagramId: DiagramId;
  className?: string;
  detailed?: boolean;
}

/**
 * Shared SVG arrow markers for tactical blueprint lines:
 * - #38BDF8 (pass / ball trajectory)
 * - #22C55E (space / player lead / advantage)
 * - #EF4444 (press / defensive trigger / alert)
 * - #0A192F (structural reference)
 */
function TacticalDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow-pass`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5.5"
        markerHeight="5.5"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38BDF8" />
      </marker>
      <marker
        id={`${prefix}-arrow-space`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5.5"
        markerHeight="5.5"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#22C55E" />
      </marker>
      <marker
        id={`${prefix}-arrow-press`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5.5"
        markerHeight="5.5"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#EF4444" />
      </marker>
      <marker
        id={`${prefix}-arrow-ink`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#0A192F" />
      </marker>
      <pattern
        id={`${prefix}-hatch-green`}
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="#22C55E" strokeWidth="1.2" strokeOpacity="0.35" />
      </pattern>
      <pattern
        id={`${prefix}-hatch-red`}
        width="6"
        height="6"
        patternTransform="rotate(-45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="#EF4444" strokeWidth="1.2" strokeOpacity="0.35" />
      </pattern>
    </defs>
  );
}

/** Attacking player node (dark navy fill, crisp white ring, optional label) */
function Attacker({
  x,
  y,
  label,
  hasBall = false,
}: {
  x: number;
  y: number;
  label?: string;
  hasBall?: boolean;
}) {
  return (
    <g>
      {hasBall && (
        <circle cx={x} cy={y} r="13" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.6" className="animate-pulse-node" />
      )}
      <circle cx={x} cy={y} r="8.5" fill="var(--svg-attacker-fill)" stroke="var(--svg-attacker-stroke)" strokeWidth="2" />
      {label && (
        <text
          x={x}
          y={y + 3}
          textAnchor="middle"
          fontSize="8"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          fill="var(--svg-attacker-text)"
        >
          {label}
        </text>
      )}
      {hasBall && <circle cx={x + 9} cy={y - 7} r="3" fill="#38BDF8" stroke="var(--svg-attacker-stroke)" strokeWidth="1" />}
    </g>
  );
}

/** Defender node (red outline or red fill) */
function Defender({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="8" fill="var(--svg-defender-fill)" stroke="#EF4444" strokeWidth="2" />
      {label ? (
        <text
          x={x}
          y={y + 2.8}
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          fill="var(--svg-defender-text)"
        >
          {label}
        </text>
      ) : (
        <path d={`M ${x - 3} ${y - 3} L ${x + 3} ${y + 3} M ${x + 3} ${y - 3} L ${x - 3} ${y + 3}`} stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </g>
  );
}

/** Blueprint attacking circle (top-down view, backline at top y=24) */
function TopCirclePitch() {
  return (
    <g stroke="var(--svg-line)" strokeOpacity="0.28" fill="none">
      {/* Outer sideline & backline */}
      <rect x="20" y="24" width="320" height="176" strokeWidth="1.2" />
      {/* Goal */}
      <rect x="162" y="14" width="36" height="10" stroke="var(--svg-line)" strokeOpacity="0.7" strokeWidth="1.5" fill="var(--svg-line)" fillOpacity="0.06" />
      {/* Shooting Circle (D) - 14.63m */}
      <path d="M 92 24 A 70 70 0 0 0 162 94 L 198 94 A 70 70 0 0 0 268 24" stroke="var(--svg-line)" strokeOpacity="0.65" strokeWidth="1.6" />
      {/* 5m dotted circle */}
      <path
        d="M 64 24 A 98 98 0 0 0 162 122 L 198 122 A 98 98 0 0 0 296 24"
        stroke="var(--svg-line)"
        strokeOpacity="0.35"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />
      {/* Penalty spot */}
      <circle cx="180" cy="56" r="2.2" fill="var(--svg-line)" fillOpacity="0.65" stroke="none" />
      {/* 23m line */}
      <line x1="20" y1="168" x2="340" y2="168" stroke="var(--svg-line)" strokeOpacity="0.4" strokeWidth="1.2" />
      {/* PC 10m hash marks */}
      <line x1="118" y1="20" x2="118" y2="28" stroke="var(--svg-line)" strokeOpacity="0.55" strokeWidth="1.3" />
      <line x1="242" y1="20" x2="242" y2="28" stroke="var(--svg-line)" strokeOpacity="0.55" strokeWidth="1.3" />
      {/* Coordinate annotations */}
      <text x="26" y="163" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="var(--svg-line)" fillOpacity="0.45" stroke="none">
        23M
      </text>
      <text x="272" y="34" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="var(--svg-line)" fillOpacity="0.45" stroke="none">
        14.63M
      </text>
    </g>
  );
}

/** Horizontal full/three-quarter pitch blueprint (left = own goal, right = attacking) */
function HorizontalPitch() {
  return (
    <g stroke="var(--svg-line)" strokeOpacity="0.28" fill="none">
      {/* Pitch perimeter */}
      <rect x="20" y="20" width="320" height="176" strokeWidth="1.2" />
      {/* Halfway line */}
      <line x1="180" y1="20" x2="180" y2="196" strokeWidth="1.2" />
      {/* 23m lines */}
      <line x1="100" y1="20" x2="100" y2="196" strokeWidth="1.1" strokeOpacity="0.38" />
      <line x1="260" y1="20" x2="260" y2="196" strokeWidth="1.1" strokeOpacity="0.38" />
      {/* Left D */}
      <path d="M 20 58 A 42 42 0 0 1 62 100 L 62 116 A 42 42 0 0 1 20 158" stroke="var(--svg-line)" strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M 20 44 A 56 56 0 0 1 76 100 L 76 116 A 56 56 0 0 1 20 172" strokeDasharray="3 3" strokeWidth="1" />
      {/* Right D */}
      <path d="M 340 58 A 42 42 0 0 0 298 100 L 298 116 A 42 42 0 0 0 340 158" stroke="var(--svg-line)" strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M 340 44 A 56 56 0 0 0 284 100 L 284 116 A 56 56 0 0 0 340 172" strokeDasharray="3 3" strokeWidth="1" />
      {/* Goals */}
      <rect x="13" y="96" width="7" height="24" stroke="var(--svg-line)" strokeOpacity="0.6" strokeWidth="1.3" />
      <rect x="340" y="96" width="7" height="24" stroke="var(--svg-line)" strokeOpacity="0.6" strokeWidth="1.3" />
      {/* Pitch labels */}
      <text x="104" y="31" fontSize="6.5" fontFamily="JetBrains Mono, monospace" fill="var(--svg-line)" fillOpacity="0.45" stroke="none">
        23M
      </text>
      <text x="184" y="31" fontSize="6.5" fontFamily="JetBrains Mono, monospace" fill="var(--svg-line)" fillOpacity="0.45" stroke="none">
        50M
      </text>
      <text x="264" y="31" fontSize="6.5" fontFamily="JetBrains Mono, monospace" fill="var(--svg-line)" fillOpacity="0.45" stroke="none">
        23M
      </text>
    </g>
  );
}

export const TacticalDiagram: React.FC<TacticalDiagramProps> = ({
  diagramId,
  className = '',
  detailed = false,
}) => {
  const prefix = `td-${diagramId}-${detailed ? 'lg' : 'sm'}`;

  return (
    <svg
      viewBox="0 0 360 216"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`Diagrama táctico de hockey: ${diagramId}`}
    >
      <TacticalDefs prefix={prefix} />

      {/* Subtle corner registration ticks */}
      <g stroke="#0A192F" strokeOpacity="0.22" strokeWidth="1">
        <path d="M 8 14 L 8 8 L 14 8" fill="none" />
        <path d="M 346 8 L 352 8 L 352 14" fill="none" />
        <path d="M 8 202 L 8 208 L 14 208" fill="none" />
        <path d="M 346 208 L 352 208 L 352 202" fill="none" />
      </g>

      {diagramId === 'pc-drag-flick' && (
        <>
          <TopCirclePitch />
          {/* Green advantage shooting lane */}
          <polygon
            points="214,96 196,24 176,24"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          {/* Red 1st runner pressure path toward decoy battery */}
          <path
            d="M 162 28 Q 154 64 148 92"
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-press)`}
          />
          {/* Injection pass to Battery 2 */}
          <path
            d="M 118 27 L 210 100"
            stroke="#38BDF8"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Drag flick release into corner */}
          <path
            d="M 212 96 L 191 27"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="6 3"
            fill="none"
            className="animate-tactical-dash"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Decoy run */}
          <path
            d="M 146 118 L 144 96"
            stroke="#22C55E"
            strokeWidth="1.6"
            strokeDasharray="3 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          {/* Players */}
          <Attacker x={118} y={24} label="IN" hasBall />
          <Attacker x={146} y={118} label="B1" />
          <Attacker x={214} y={104} label="B2" />
          <Attacker x={238} y={118} label="R" />
          <Defender x={162} y={28} label="1°" />
          <Defender x={198} y={32} label="2°" />
          <Defender x={180} y={24} label="GK" />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <rect x="234" y="50" width="96" height="16" rx="3" fill="#F8FAFC" stroke="#22C55E" strokeWidth="1" />
              <text x="240" y="61" fill="#15803D">CORREDOR LIBRE B2</text>
              <rect x="30" y="76" width="84" height="16" rx="3" fill="#F8FAFC" stroke="#EF4444" strokeWidth="1" />
              <text x="36" y="87" fill="#B91C1C">FIJA 1° SALIDOR</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'outlet-transfer' && (
        <>
          <HorizontalPitch />
          {/* Red press trap zone on top-left */}
          <ellipse
            cx="102"
            cy="52"
            rx="44"
            ry="24"
            fill={`url(#${prefix}-hatch-red)`}
            stroke="#EF4444"
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
          {/* Green open weak-side corridor */}
          <rect
            x="108"
            y="142"
            width="136"
            height="42"
            rx="6"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.2"
          />
          {/* Transfer sequence: RB -> CB -> LB -> Line break */}
          <path
            d="M 86 58 L 56 106"
            stroke="#38BDF8"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          <path
            d="M 62 114 L 116 158"
            stroke="#38BDF8"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          <path
            d="M 132 162 L 222 154"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="6 3"
            className="animate-tactical-dash"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Weak-side player lead */}
          <path
            d="M 206 174 L 228 156"
            stroke="#22C55E"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          {/* Press movement */}
          <path
            d="M 132 62 L 106 54"
            stroke="#EF4444"
            strokeWidth="1.8"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-press)`}
          />
          {/* Nodes */}
          <Attacker x={90} y={54} label="4" hasBall />
          <Attacker x={52} y={110} label="2" />
          <Attacker x={124} y={162} label="3" />
          <Attacker x={202} y={176} label="7" />
          <Defender x={136} y={64} />
          <Defender x={122} y={96} />
          <Defender x={164} y={118} />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="114" y="138" fill="#15803D">LADO DÉBIL LIBERADO</text>
              <text x="58" y="34" fill="#B91C1C">TRAMPA ALTA</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'press-halfcourt' && (
        <>
          <HorizontalPitch />
          {/* Red pressing funnel on right sideline */}
          <polygon
            points="182,108 260,188 182,188"
            fill={`url(#${prefix}-hatch-red)`}
            stroke="#EF4444"
            strokeWidth="1.2"
          />
          {/* Green turnover counter zone */}
          <rect
            x="252"
            y="84"
            width="62"
            height="48"
            rx="6"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.1"
          />
          {/* Blocked central pass */}
          <line x1="158" y1="138" x2="206" y2="112" stroke="#EF4444" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M 180 120 L 188 128 M 188 120 L 180 128" stroke="#EF4444" strokeWidth="2.2" />
          {/* Forced wide pass */}
          <path
            d="M 160 144 L 210 172"
            stroke="#38BDF8"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Defender curved approach closing center */}
          <path
            d="M 192 104 Q 186 128 172 136"
            stroke="#EF4444"
            strokeWidth="2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-press)`}
          />
          {/* Interception jump */}
          <path
            d="M 228 148 L 216 168"
            stroke="#22C55E"
            strokeWidth="2.2"
            strokeDasharray="5 3"
            className="animate-tactical-dash"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          <Attacker x={154} y={142} label="C" hasBall />
          <Attacker x={216} y={176} label="W" />
          <Defender x={194} y={102} label="9" />
          <Defender x={230} y={144} label="5" />
          <Defender x={248} y={108} label="6" />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="190" y="182" fill="#B91C1C">ZONA DE ROBO</text>
              <text x="255" y="79" fill="#15803D">TRANSICIÓN</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'circle-entry-leads' && (
        <>
          <TopCirclePitch />
          {/* Vision / scanning cone in green */}
          <path
            d="M 190 148 L 138 92 A 76 76 0 0 1 244 94 Z"
            fill="#22C55E"
            fillOpacity="0.12"
            stroke="#22C55E"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Red defender stick reach */}
          <circle cx="176" cy="116" r="18" fill={`url(#${prefix}-hatch-red)`} stroke="#EF4444" strokeWidth="1" strokeDasharray="3 3" />
          {/* Incoming pass */}
          <path
            d="M 134 182 L 182 154"
            stroke="#38BDF8"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* First-touch turn & slip pass into D */}
          <path
            d="M 196 144 Q 214 134 220 116 L 204 72"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="6 3"
            className="animate-tactical-dash"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Striker diagonal lead */}
          <path
            d="M 244 98 L 208 70"
            stroke="#22C55E"
            strokeWidth="2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          <Attacker x={128} y={186} label="5" hasBall />
          <Attacker x={190} y={148} label="10" />
          <Attacker x={248} y={100} label="9" />
          <Defender x={176} y={116} label="CB" />
          <Defender x={224} y={66} />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="206" y="156" fill="#15803D">ESCANEO PREVIO 180°</text>
              <text x="90" y="114" fill="#B91C1C">ZONA DE QUITE</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'tactic-overload' && (
        <>
          <TopCirclePitch />
          {/* Green penalty spot danger zone */}
          <ellipse
            cx="180"
            cy="58"
            rx="32"
            ry="18"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.2"
          />
          {/* Overlapping wide run */}
          <path
            d="M 304 156 Q 324 108 308 58"
            stroke="#22C55E"
            strokeWidth="1.8"
            strokeDasharray="4 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          {/* Carry inside along baseline */}
          <path
            d="M 278 118 Q 282 70 250 44"
            stroke="#38BDF8"
            strokeWidth="2.3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Cut-back pass to penalty spot */}
          <path
            d="M 244 44 L 194 56"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="5 3"
            className="animate-tactical-dash"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Pinned red defender */}
          <path
            d="M 274 72 L 296 64"
            stroke="#EF4444"
            strokeWidth="1.8"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-press)`}
          />
          <Attacker x={278} y={124} label="11" hasBall />
          <Attacker x={304} y={160} label="4" />
          <Attacker x={182} y={62} label="9" />
          <Defender x={272} y={76} />
          <Defender x={198} y={42} />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="148" y="88" fill="#15803D">DESCARGA AL PUNTO PENAL</text>
              <text x="276" y="182" fill="#0A192F">2v1 BANDA</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'pc-defense-structure' && (
        <>
          <TopCirclePitch />
          {/* 1st runner shadow cone blocking direct flick */}
          <polygon
            points="178,76 164,24 196,24"
            fill={`url(#${prefix}-hatch-red)`}
            stroke="#EF4444"
            strokeWidth="1.1"
          />
          {/* Trail runner covering deflection lane */}
          <ellipse
            cx="216"
            cy="56"
            rx="22"
            ry="14"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.1"
          />
          {/* 1st runner sprint line */}
          <path
            d="M 166 28 L 178 76"
            stroke="#EF4444"
            strokeWidth="2.2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-press)`}
          />
          {/* Trail runner diagonal shift */}
          <path
            d="M 196 28 L 212 52"
            stroke="#22C55E"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          {/* Rival injection & option */}
          <path
            d="M 118 27 L 180 100"
            stroke="#38BDF8"
            strokeWidth="2"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          <path
            d="M 186 98 L 230 78"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="3 3"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          <Attacker x={118} y={24} label="IN" />
          <Attacker x={182} y={104} label="F" hasBall />
          <Attacker x={236} y={76} label="D" />
          <Defender x={166} y={28} label="1°" />
          <Defender x={196} y={28} label="T" />
          <Defender x={144} y={32} label="P" />
          <Defender x={180} y={20} label="GK" />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="126" y="138" fill="#B91C1C">BLOQUEO PALO DIRECTO</text>
              <text x="234" y="48" fill="#15803D">COBERTURA DESVÍO</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'defensive-rest-defense' && (
        <>
          <HorizontalPitch />
          {/* Attacking zone */}
          <rect
            x="260"
            y="24"
            width="76"
            height="168"
            fill="#38BDF8"
            fillOpacity="0.06"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          {/* Green central rest-defense shield */}
          <polygon
            points="158,64 214,72 214,144 158,152"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.2"
          />
          {/* Red rival counter outlets locked */}
          <line x1="176" y1="86" x2="152" y2="86" stroke="#EF4444" strokeWidth="1.8" markerEnd={`url(#${prefix}-arrow-press)`} />
          <line x1="176" y1="130" x2="152" y2="130" stroke="#EF4444" strokeWidth="1.8" markerEnd={`url(#${prefix}-arrow-press)`} />
          {/* Triangle support links */}
          <path d="M 184 86 L 210 108 L 184 130 Z" stroke="#0A192F" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
          {/* Ball in final 23m */}
          <Attacker x={294} y={72} label="9" hasBall />
          <Attacker x={282} y={134} label="11" />
          <Attacker x={210} y={108} label="5" />
          <Attacker x={184} y={86} label="2" />
          <Attacker x={184} y={130} label="6" />
          <Defender x={144} y={86} />
          <Defender x={144} y={130} />
          <Defender x={274} y={92} />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="150" y="54" fill="#15803D">ESTRUCTURA 2+1 VIGILANCIA</text>
              <text x="266" y="186" fill="#0284C7">ATAQUE 23M</text>
            </g>
          )}
        </>
      )}

      {diagramId === 'outlet-aerial-space' && (
        <>
          <HorizontalPitch />
          {/* Compressed red high block on bottom half */}
          <rect
            x="114"
            y="108"
            width="92"
            height="80"
            rx="8"
            fill={`url(#${prefix}-hatch-red)`}
            stroke="#EF4444"
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
          {/* Isolated green landing zone on top weak wing */}
          <ellipse
            cx="248"
            cy="52"
            rx="34"
            ry="20"
            fill={`url(#${prefix}-hatch-green)`}
            stroke="#22C55E"
            strokeWidth="1.3"
          />
          {/* High aerial arc jumping the press */}
          <path
            d="M 86 146 Q 154 24 242 52"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="animate-tactical-dash"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-pass)`}
          />
          {/* Receiver movement into landing zone */}
          <path
            d="M 214 70 L 240 56"
            stroke="#22C55E"
            strokeWidth="1.8"
            fill="none"
            markerEnd={`url(#${prefix}-arrow-space)`}
          />
          <Attacker x={82} y={150} label="2" hasBall />
          <Attacker x={210} y={72} label="11" />
          <Defender x={136} y={136} />
          <Defender x={162} y={154} />
          <Defender x={182} y={124} />
          <Defender x={188} y={168} />
          {detailed && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
              <text x="118" y="102" fill="#B91C1C">BLOQUE VOLCADO</text>
              <text x="206" y="28" fill="#15803D">RECEPCIÓN 1v1</text>
            </g>
          )}
        </>
      )}
    </svg>
  );
};
