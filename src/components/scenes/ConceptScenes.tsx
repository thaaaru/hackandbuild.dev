import React from 'react';

interface SceneProps {
  activeStep: number;
}

const Pill: React.FC<{
  x: number;
  y: number;
  w: number;
  text: string;
  variant?: 'neutral' | 'accent' | 'rose' | 'amber' | 'ai' | 'linux';
  delay?: string;
}> = ({ x, y, w, text, variant = 'neutral', delay = '0.25s' }) => {
  const palette = {
    neutral: { bg: '#0f1218', fg: '#e2e8f0', border: '#334155' },
    accent: { bg: '#00ff88', fg: '#060606', border: '#00ff88' },
    rose: { bg: '#2d0a16', fg: '#fda4af', border: '#ff3366' },
    amber: { bg: '#261a04', fg: '#fde68a', border: '#fbbf24' },
    ai: { bg: '#18183a', fg: '#c7d2fe', border: '#504fed' },
    linux: { bg: '#042620', fg: '#5eead4', border: '#00d4aa' },
  }[variant];

  return (
    <g
      className="go-pop"
      style={{
        ['--t' as string]: delay,
        transformOrigin: `${x + w / 2}px ${y + 11}px`,
      }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height="22"
        rx="11"
        fill={palette.bg}
        stroke={palette.border}
        strokeWidth="1.2"
      />
      <text
        x={x + w / 2}
        y={y + 14.5}
        textAnchor="middle"
        fill={palette.fg}
        fontSize="9.5"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
      >
        {text}
      </text>
    </g>
  );
};

const TrackGrid: React.FC = () => (
  <g stroke="#141821" strokeWidth="10" strokeLinecap="round">
    <line x1="60" y1="74" x2="460" y2="74" />
    <line x1="60" y1="138" x2="460" y2="138" />
    <line x1="60" y1="202" x2="460" y2="202" />
    <line x1="120" y1="36" x2="120" y2="232" />
    <line x1="260" y1="36" x2="260" y2="232" />
    <line x1="400" y1="36" x2="400" y2="232" />
  </g>
);

export const FirewallBypassScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="Firewall bypass workflow diagram">
    <TrackGrid />

    {/* Client Node */}
    <ellipse cx="78" cy="158" rx="34" ry="12" fill="#0f131b" stroke="#1e293b" strokeWidth="1" />
    <rect x="52" y="114" width="52" height="36" rx="7" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <rect x="58" y="120" width="40" height="18" rx="3" fill="#052e1c" stroke="#00ff88" strokeWidth="1" />
    <text x="78" y="182" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">PROBE</text>

    {/* Perimeter Firewall */}
    <rect x="224" y="64" width="72" height="148" rx="12" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="260" y="86" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">ACL</text>
    <line x1="236" y1="96" x2="284" y2="96" stroke="#1e293b" strokeWidth="1.2" />
    <text x="260" y="116" textAnchor="middle" fill="#ff3366" fontSize="9" fontFamily="JetBrains Mono">22  DENY</text>
    <text x="260" y="134" textAnchor="middle" fill="#ff3366" fontSize="9" fontFamily="JetBrains Mono">3389 DENY</text>
    <text x="260" y="156" textAnchor="middle" fill="#00ff88" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono">443 ALLOW</text>
    <text x="260" y="174" textAnchor="middle" fill="#00ff88" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono">53  ALLOW</text>

    {/* Internal Host */}
    <ellipse cx="440" cy="158" rx="34" ry="12" fill="#0f131b" stroke="#1e293b" strokeWidth="1" />
    <rect x="414" y="114" width="52" height="36" rx="7" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <line x1="424" y1="126" x2="456" y2="126" stroke="#e2e8f0" strokeWidth="1.3" />
    <line x1="424" y1="134" x2="446" y2="134" stroke="#64748b" strokeWidth="1.3" />
    <text x="440" y="182" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">INTERNAL</text>

    <circle cx="78" cy="114" r="3" fill="#00ff88" className="amb-pulse" />

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <path d="M 106 122 L 220 122" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <g className="go-pop" style={{ ['--t' as string]: '0.65s' }}>
        <circle cx="222" cy="122" r="9" fill="#2d0a16" stroke="#ff3366" strokeWidth="1.5" />
        <path d="M 218 118 L 226 126 M 226 118 L 218 126" stroke="#ff3366" strokeWidth="1.8" />
      </g>
      <Pill x={110} y={42} w={118} text="SYN :22 DROPPED" variant="rose" delay="0.75s" />
    </g>

    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 106 152 L 224 152 L 296 152 L 412 152" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" style={{ ['--dur' as string]: '1.05s' }} />
      <g className="go-run" style={{ ['--dx' as string]: '290px', ['--dy' as string]: '0px', ['--t' as string]: '0.2s', ['--dur' as string]: '1.3s' }}>
        <rect x="108" y="143" width="24" height="17" rx="4" fill="#00ff88" />
        <text x="120" y="155" textAnchor="middle" fill="#060606" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">443</text>
      </g>
      <Pill x={188} y={32} w={144} text="TUNNELED :443" variant="accent" delay="0.85s" />
    </g>

    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 414 148 C 350 226, 170 226, 106 148" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" style={{ ['--dur' as string]: '1.05s' }} />
      <g className="go-run" style={{ ['--dx' as string]: '-295px', ['--dy' as string]: '0px', ['--t' as string]: '0.25s', ['--dur' as string]: '1.35s' }}>
        <circle cx="408" cy="148" r="6" fill="#00ff88" />
      </g>
      <Pill x={186} y={214} w={148} text="EGRESS ESTABLISHED" variant="accent" delay="0.9s" />
    </g>
  </svg>
);

export const BotnetsScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="Botnet C2 and propagation diagram">
    <TrackGrid />

    <rect x="42" y="102" width="84" height="56" rx="10" fill="#0d1117" stroke="#ff3366" strokeWidth="1.4" />
    <text x="84" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">C2</text>
    <text x="84" y="144" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">DGA / P2P</text>
    <circle cx="84" cy="102" r="5" stroke="#ff3366" strokeWidth="1.4" className="amb-beacon" />

    {[
      { y: 50, label: 'NODE-01' },
      { y: 112, label: 'NODE-02' },
      { y: 174, label: 'NODE-03' },
    ].map((b) => (
      <g key={b.label}>
        <rect x="224" y={b.y} width="78" height="36" rx="8" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.3" />
        <text x="263" y={b.y + 22} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">{b.label}</text>
      </g>
    ))}

    <rect x="400" y="102" width="84" height="56" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="442" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">TARGET</text>
    <text x="442" y="144" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">EDGE API</text>

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <path d="M 126 130 L 222 68" stroke="#fbbf24" strokeWidth="2.2" pathLength={1} className="go-draw" />
      <path d="M 126 130 L 222 130" stroke="#fbbf24" strokeWidth="2.2" pathLength={1} className="go-draw" style={{ ['--t' as string]: '0.2s' }} />
      <path d="M 126 130 L 222 192" stroke="#fbbf24" strokeWidth="2.2" pathLength={1} className="go-draw" style={{ ['--t' as string]: '0.35s' }} />
      <Pill x={110} y={16} w={132} text="3 HOSTS ENROLLED" variant="amber" delay="0.65s" />
    </g>

    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 222 68 L 126 124" stroke="#00ff88" strokeWidth="2" strokeDasharray="4 4" className="go-fade" />
      <path d="M 222 130 L 126 130" stroke="#00ff88" strokeWidth="2" strokeDasharray="4 4" className="go-fade" />
      <path d="M 222 192 L 126 136" stroke="#00ff88" strokeWidth="2" strokeDasharray="4 4" className="go-fade" />
      <Pill x={196} y={12} w={140} text="MANIFEST PULLED" variant="accent" delay="0.35s" />
    </g>

    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 302 68 L 398 120" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <path d="M 302 130 L 398 130" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" style={{ ['--t' as string]: '0.15s' }} />
      <path d="M 302 192 L 398 140" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" style={{ ['--t' as string]: '0.3s' }} />
      <Pill x={352} y={44} w={134} text="SWARM FLOOD" variant="rose" delay="0.7s" />
    </g>
  </svg>
);

export const DfirScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="DFIR lifecycle workflow diagram">
    <TrackGrid />
    {[
      { x: 34, t: '1. VOLATILE', s: 'RAM + Sockets' },
      { x: 202, t: '2. TIMELINE', s: 'MFT + EVTX' },
      { x: 370, t: '3. CONTAIN', s: 'Isolate Host' },
    ].map((n) => (
      <g key={n.t}>
        <rect x={n.x} y="96" width="116" height="68" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
        <text x={n.x + 58} y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">{n.t}</text>
        <text x={n.x + 58} y="142" textAnchor="middle" fill="#64748b" fontSize="9.5">{n.s}</text>
      </g>
    ))}
    <line x1="150" y1="130" x2="202" y2="130" stroke="#1e293b" strokeWidth="2" className="amb-dash" />
    <line x1="318" y1="130" x2="370" y2="130" stroke="#1e293b" strokeWidth="2" className="amb-dash" />

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <rect x="34" y="96" width="116" height="68" rx="10" stroke="#ff3366" strokeWidth="2.4" className="go-fade" />
      <Pill x={32} y={56} w={120} text="RAM SNAPSHOT" variant="rose" delay="0.3s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 150 130 L 202 130" stroke="#fbbf24" strokeWidth="2.8" pathLength={1} className="go-draw" />
      <rect x="202" y="96" width="116" height="68" rx="10" stroke="#fbbf24" strokeWidth="2.4" className="go-fade" style={{ ['--t' as string]: '0.45s' }} />
      <Pill x={196} y={56} w={128} text="UTC CORRELATED" variant="amber" delay="0.6s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 318 130 L 370 130" stroke="#00ff88" strokeWidth="2.8" pathLength={1} className="go-draw" />
      <rect x="370" y="96" width="116" height="68" rx="10" stroke="#00ff88" strokeWidth="2.4" className="go-fade" style={{ ['--t' as string]: '0.45s' }} />
      <Pill x={364} y={56} w={128} text="HOST ISOLATED" variant="accent" delay="0.6s" />
    </g>
  </svg>
);

export const SocMaturityScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="SOC Maturity Model progression diagram">
    <TrackGrid />
    {[
      { x: 26, y: 170, h: 46, t: 'L1-L2', s: 'Ad-Hoc -> SIEM' },
      { x: 198, y: 122, h: 94, t: 'L3-L4', s: 'SOAR + MTTD' },
      { x: 370, y: 74, h: 142, t: 'L5', s: 'Optimizing' },
    ].map((bar, idx) => {
      const lit = activeStep === idx;
      return (
        <g key={bar.t}>
          <rect
            x={bar.x}
            y={bar.y}
            width="124"
            height={bar.h}
            rx="10"
            fill="#0d1117"
            stroke={lit ? (idx === 2 ? '#00ff88' : idx === 1 ? '#fbbf24' : '#ff3366') : '#334155'}
            strokeWidth={lit ? '2.2' : '1.4'}
          />
          <text
            x={bar.x + 62}
            y={bar.y + 24}
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="JetBrains Mono"
          >
            {bar.t}
          </text>
          <text
            x={bar.x + 62}
            y={bar.y + 40}
            textAnchor="middle"
            fill="#64748b"
            fontSize="9"
          >
            {bar.s}
          </text>
        </g>
      );
    })}

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <Pill x={24} y={134} w={128} text="RUNBOOKS ACTIVE" variant="rose" delay="0.25s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 150 184 L 196 160" stroke="#fbbf24" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={194} y={84} w={132} text="MTTR MEASURED" variant="amber" delay="0.5s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 322 150 L 368 122" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={362} y={36} w={140} text="PURPLE TEAM LOOP" variant="accent" delay="0.5s" />
    </g>
  </svg>
);

export const StuxnetScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="ICS Stuxnet kill chain diagram">
    <TrackGrid />
    <rect x="30" y="102" width="88" height="56" rx="9" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="74" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">USB</text>
    <text x="74" y="144" textAnchor="middle" fill="#64748b" fontSize="9">Air-Gap</text>

    <rect x="176" y="102" width="104" height="56" rx="9" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="228" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">STEP7 / PLC</text>
    <text x="228" y="144" textAnchor="middle" fill="#64748b" fontSize="9">DLL Hook</text>

    <rect x="344" y="56" width="142" height="50" rx="9" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="415" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">CENTRIFUGES</text>
    <text x="415" y="96" textAnchor="middle" fill="#64748b" fontSize="9">Rotor Speed</text>

    <rect x="344" y="152" width="142" height="50" rx="9" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="415" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">OPERATOR HMI</text>
    <text x="415" y="192" textAnchor="middle" fill="#64748b" fontSize="9">Telemetry</text>

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <path d="M 118 130 L 174 130" stroke="#fbbf24" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={66} y={56} w={128} text="SIGNED LNK EXEC" variant="amber" delay="0.55s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 280 120 L 342 82" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={346} y={20} w={138} text="1410 Hz OVERDRIVE" variant="rose" delay="0.55s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 280 140 L 342 178" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={346} y={214} w={138} text="SPOOFED: NOMINAL" variant="accent" delay="0.55s" />
    </g>
  </svg>
);

export const OwaspLlmScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="OWASP Top 10 for LLMs guardrail diagram">
    <TrackGrid />
    <rect x="30" y="98" width="104" height="62" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="82" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">RAG DOC</text>
    <text x="82" y="142" textAnchor="middle" fill="#64748b" fontSize="9">Untrusted</text>

    <rect x="198" y="90" width="124" height="78" rx="10" fill="#11122b" stroke="#504fed" strokeWidth="1.5" />
    <text x="260" y="124" textAnchor="middle" fill="#c7d2fe" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">GUARDRAIL</text>
    <text x="260" y="142" textAnchor="middle" fill="#818cf8" fontSize="9">Policy + Schema</text>

    <rect x="386" y="98" width="104" height="62" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="438" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">TOOL SINK</text>
    <text x="438" y="142" textAnchor="middle" fill="#64748b" fontSize="9">DB / API</text>

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <path d="M 134 129 L 196 129" stroke="#ff3366" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={74} y={52} w={152} text="INDIRECT INJECTION" variant="rose" delay="0.55s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <rect x="198" y="90" width="124" height="78" rx="10" stroke="#504fed" strokeWidth="2.6" className="go-fade" />
      <Pill x={190} y={48} w={140} text="INTENT FLAGGED" variant="ai" delay="0.35s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 322 129 L 384 129" stroke="#00ff88" strokeWidth="2.4" strokeDasharray="4 4" className="go-fade" />
      <Pill x={360} y={52} w={132} text="EXFIL BLOCKED" variant="accent" delay="0.45s" />
    </g>
  </svg>
);

export const MlPipelineScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="Machine learning pipeline diagram">
    <TrackGrid />
    {[
      { x: 32, t: 'RAW DATA', s: 'Clean + Split' },
      { x: 202, t: 'TRAINING', s: 'Loss Descent' },
      { x: 372, t: 'INFERENCE', s: 'Live Endpoint' },
    ].map((n) => (
      <g key={n.t}>
        <rect x={n.x} y="96" width="116" height="66" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
        <text x={n.x + 58} y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">{n.t}</text>
        <text x={n.x + 58} y="142" textAnchor="middle" fill="#64748b" fontSize="9.5">{n.s}</text>
      </g>
    ))}
    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <rect x="32" y="96" width="116" height="66" rx="10" stroke="#504fed" strokeWidth="2.4" className="go-fade" />
      <Pill x={30} y={54} w={120} text="VECTORS SCALED" variant="ai" delay="0.3s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <path d="M 148 129 L 200 129" stroke="#504fed" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={196} y={54} w={128} text="VAL LOSS: 0.04" variant="ai" delay="0.55s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 318 129 L 370 129" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={372} y={54} w={118} text="P95: 14ms" variant="accent" delay="0.55s" />
    </g>
  </svg>
);

export const LinuxSecScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="Linux syscall and kernel isolation diagram">
    <TrackGrid />
    <rect x="30" y="96" width="110" height="66" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="85" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">USER SPACE</text>
    <text x="85" y="142" textAnchor="middle" fill="#64748b" fontSize="9">Ring 3 · glibc</text>

    <rect x="198" y="88" width="124" height="82" rx="10" fill="#041f1b" stroke="#00d4aa" strokeWidth="1.5" />
    <text x="260" y="120" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">VFS + LSM</text>
    <text x="260" y="138" textAnchor="middle" fill="#2dd4bf" fontSize="9">UID / Capabilities</text>
    <text x="260" y="153" textAnchor="middle" fill="#2dd4bf" fontSize="9">AppArmor / SELinux</text>

    <rect x="380" y="96" width="110" height="66" rx="10" fill="#0d1117" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="435" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">NAMESPACES</text>
    <text x="435" y="142" textAnchor="middle" fill="#64748b" fontSize="9">PID · Net · Mount</text>

    <g className={`b ${activeStep === 0 ? 'on' : ''}`}>
      <path d="M 140 129 L 196 129" stroke="#00d4aa" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={84} y={50} w={122} text="SYSCALL openat()" variant="linux" delay="0.55s" />
    </g>
    <g className={`b ${activeStep === 1 ? 'on' : ''}`}>
      <rect x="198" y="88" width="124" height="82" rx="10" stroke="#00d4aa" strokeWidth="2.6" className="go-fade" />
      <Pill x={196} y={46} w={128} text="CAP CHECK PASS" variant="linux" delay="0.35s" />
    </g>
    <g className={`b ${activeStep === 2 ? 'on' : ''}`}>
      <path d="M 322 129 L 378 129" stroke="#00ff88" strokeWidth="2.4" pathLength={1} className="go-draw" />
      <Pill x={370} y={50} w={128} text="CGROUP SCOPED" variant="accent" delay="0.55s" />
    </g>
  </svg>
);

export const DikwScene: React.FC<SceneProps> = ({ activeStep }) => (
  <svg viewBox="0 0 520 260" fill="none" role="img" aria-label="DIKW knowledge hierarchy diagram">
    <TrackGrid />
    {[
      { y: 184, w: 320, label: 'DATA · Raw Logs & Packets' },
      { y: 136, w: 250, label: 'INFORMATION · Enriched Events' },
      { y: 88, w: 180, label: 'KNOWLEDGE · Attack Patterns' },
      { y: 40, w: 118, label: 'WISDOM · Policy' },
    ].map((tier, idx) => {
      const x = (520 - tier.w) / 2;
      const lit =
        (activeStep === 0 && idx === 0) ||
        (activeStep === 1 && (idx === 1 || idx === 2)) ||
        (activeStep === 2 && idx === 3);
      return (
        <g key={tier.label}>
          <rect
            x={x}
            y={tier.y}
            width={tier.w}
            height="36"
            rx="8"
            fill={lit ? '#261a04' : '#0d1117'}
            stroke={lit ? '#fbbf24' : '#334155'}
            strokeWidth={lit ? '2' : '1.3'}
          />
          <text
            x="260"
            y={tier.y + 22}
            textAnchor="middle"
            fill={lit ? '#fde68a' : '#94a3b8'}
            fontSize="10"
            fontWeight="600"
            fontFamily="JetBrains Mono"
          >
            {tier.label}
          </text>
        </g>
      );
    })}
  </svg>
);

export function renderConceptScene(id: string, activeStep: number): React.ReactNode {
  switch (id) {
    case 'firewall-bypass':
      return <FirewallBypassScene activeStep={activeStep} />;
    case 'botnets':
      return <BotnetsScene activeStep={activeStep} />;
    case 'dfir':
      return <DfirScene activeStep={activeStep} />;
    case 'soc-maturity':
      return <SocMaturityScene activeStep={activeStep} />;
    case 'stuxnet':
      return <StuxnetScene activeStep={activeStep} />;
    case 'owasp-llm':
      return <OwaspLlmScene activeStep={activeStep} />;
    case 'ml-pipeline':
      return <MlPipelineScene activeStep={activeStep} />;
    case 'linux-sec':
      return <LinuxSecScene activeStep={activeStep} />;
    case 'dikw':
    default:
      return <DikwScene activeStep={activeStep} />;
  }
}
