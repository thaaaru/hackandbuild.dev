import React from 'react';
import { CATEGORY_COLORS, ConceptWorkflow } from '@/data/concepts';

interface OrbitalDialProps {
  concepts: ConceptWorkflow[];
  activeId: string;
  onSelect: (id: string) => void;
}

export const OrbitalDial: React.FC<OrbitalDialProps> = ({
  concepts,
  activeId,
  onSelect,
}) => {
  const activeIndex = Math.max(
    0,
    concepts.findIndex((c) => c.id === activeId)
  );
  const active = concepts[activeIndex] ?? concepts[0];
  const catColor = CATEGORY_COLORS[active.category];
  const total = concepts.length;
  const arcRotDeg = -(activeIndex / total) * 360;

  return (
    <aside
      className="hidden lg:block sticky top-28 self-start select-none"
      aria-label="Concept workflow navigator"
    >
      <div className="relative flex items-center justify-center w-[420px] h-[420px] mx-auto">
        {/* Horizontal dashed connector wire pointing left toward the SVG card */}
        <svg
          className="pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2 w-24 h-6 overflow-visible"
          viewBox="0 0 96 24"
          fill="none"
        >
          <line
            x1="0"
            y1="12"
            x2="86"
            y2="12"
            stroke="#00ff88"
            strokeWidth="1.4"
            strokeDasharray="3 4"
            className="amb-dash"
          />
          <circle cx="0" cy="12" r="2.5" fill="#00ff88" />
          <circle cx="86" cy="12" r="3.5" fill="#00ff88" stroke="#060606" strokeWidth="1.2" />
        </svg>

        {/* Radiating concentric background rings + thick inner dial ring */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox="0 0 420 420"
          fill="none"
        >
          <circle cx="210" cy="210" r="340" stroke="rgba(30, 41, 59, 0.42)" strokeWidth="1" />
          <circle cx="210" cy="210" r="285" stroke="rgba(30, 41, 59, 0.52)" strokeWidth="1" />
          <circle cx="210" cy="210" r="230" stroke="rgba(30, 41, 59, 0.65)" strokeWidth="1" />
          <circle cx="210" cy="210" r="168" stroke="#1e293b" strokeWidth="1.1" />

          {/* Thick inner progress track */}
          <circle cx="210" cy="210" r="88" stroke="#1e293b" strokeWidth="8" />

          {/* Rotating #00ff88 active arc */}
          <g
            style={{
              transform: `rotate(${arcRotDeg}deg)`,
              transformOrigin: '210px 210px',
              transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle
              cx="210"
              cy="210"
              r="88"
              stroke="#00ff88"
              strokeWidth="8"
              strokeLinecap="butt"
              pathLength={1}
              strokeDasharray="0.22 0.78"
              strokeDashoffset="0.11"
            />
          </g>
        </svg>

        {/* Radially positioned concept pills (active pill always glides to 9 o'clock / 180deg) */}
        <div className="absolute inset-0">
          {concepts.map((concept, idx) => {
            const angleDeg = 180 + ((idx - activeIndex) / total) * 360;
            const isSelected = concept.id === active.id;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => onSelect(concept.id)}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) rotate(${angleDeg}deg) translateX(168px) rotate(${-angleDeg}deg)`,
                  transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease, border-color 0.25s ease',
                }}
                className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-tight border whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#00ff88] border-[#00ff88] text-[#060606] font-semibold'
                    : 'bg-[#0a0a0a] border-[#1e293b] text-[#94a3b8] hover:text-[#e2e8f0] hover:border-slate-600'
                }`}
              >
                {concept.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Center readout */}
        <div className="relative z-10 w-36 text-center px-2">
          <div
            className="text-[9.5px] font-mono uppercase tracking-wider mb-1"
            style={{ color: catColor.hex }}
          >
            {active.handoffLabel}
          </div>
          <p className="text-[10.5px] leading-snug text-[#94a3b8]">
            {active.handoffNote}
          </p>
        </div>
      </div>
    </aside>
  );
};
