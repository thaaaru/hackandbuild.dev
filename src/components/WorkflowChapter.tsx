import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { CATEGORY_COLORS, ConceptWorkflow } from '@/data/concepts';

interface WorkflowChapterProps {
  concept: ConceptWorkflow;
  index: number;
  total: number;
  isActive: boolean;
  renderScene: (activeStep: number, replayKey: number) => React.ReactNode;
}

export const WorkflowChapter: React.FC<WorkflowChapterProps> = ({
  concept,
  index,
  total,
  isActive,
  renderScene,
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [replayKey, setReplayKey] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);

  const catColor = CATEGORY_COLORS[concept.category];
  const dialRot = (index / total) * 360;

  useEffect(() => {
    if (!autoPlay || !isActive) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % concept.steps.length);
      setReplayKey((k) => k + 1);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay, isActive, concept.steps.length]);

  const handleSelectStep = (stepIdx: number) => {
    setAutoPlay(false);
    setActiveStep(stepIdx);
    setReplayKey((k) => k + 1);
  };

  return (
    <article
      id={concept.id}
      data-concept-id={concept.id}
      className="scroll-mt-24 pb-12 border-b border-[#1e293b]/70 last:border-b-0"
    >
      {/* 1. Clean SVG Scene Card (#0a0a0a surface, #00ff88 active border) */}
      <div
        className={`ck-scene relative rounded-2xl bg-[#0a0a0a] p-4 sm:p-6 transition-all duration-300 ${
          isActive
            ? 'border-[1.5px] border-[#00ff88]/80 shadow-[0_0_32px_rgba(0,255,136,0.06)]'
            : 'border border-[#1e293b] hover:border-slate-700'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748b]">
            Step {activeStep + 1} of {concept.steps.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border transition-colors ${
                autoPlay
                  ? 'border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88] font-medium'
                  : 'border-[#1e293b] text-[#64748b] hover:text-[#e2e8f0] hover:border-slate-600'
              }`}
            >
              <Play className="w-2.5 h-2.5" />
              {autoPlay ? 'Auto' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border border-[#1e293b] text-[#64748b] hover:text-[#e2e8f0] hover:border-slate-600 transition-colors"
              title="Replay step animation"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              Replay
            </button>
          </div>
        </div>

        <div key={`${concept.id}-${activeStep}-${replayKey}`}>
          {renderScene(activeStep, replayKey)}
        </div>
      </div>

      {/* 2. Borderless Editorial Content Directly on #060606 */}
      <div className="mt-6 px-1">
        {/* Eyebrow */}
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="#1e293b" strokeWidth="2" />
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke={catColor.hex}
                strokeWidth="2.4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="0.28 0.72"
                style={{
                  transform: `rotate(${dialRot}deg)`,
                  transformOrigin: '12px 12px',
                }}
              />
            </svg>
            <span
              className="text-[11px] font-mono uppercase tracking-[0.14em]"
              style={{ color: catColor.hex }}
            >
              {concept.categoryLabel}
            </span>
          </div>

          <a
            href={concept.guideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-[#94a3b8] hover:text-[#00ff88] transition-colors"
          >
            {concept.guideLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Title + Italic Serif Subtitle */}
        <h2 className="text-xl font-semibold tracking-tight text-[#e2e8f0]">
          {concept.title}
        </h2>
        <p className="font-serif-editorial italic text-2xl sm:text-[26px] leading-snug text-[#94a3b8] mt-0.5 mb-6">
          {concept.tagline}
        </p>

        {/* 2-Column Split: "How it works" + "What happens" */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#1e293b]/70">
          {/* Left: Interactive Step List */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#64748b] mb-2.5">
              How it works
            </div>
            <ol className="space-y-1">
              {concept.steps.map((step, sIdx) => {
                const selected = sIdx === activeStep;
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => handleSelectStep(sIdx)}
                      className={`w-full text-left rounded-lg px-3 py-2 text-[13px] leading-snug transition-colors flex items-start gap-2.5 cursor-pointer ${
                        selected
                          ? 'bg-white/[0.06] text-[#e2e8f0] font-medium'
                          : 'text-[#64748b] hover:text-[#cbd5e1] hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 rounded-full shrink-0 border transition-colors ${
                          selected
                            ? 'bg-[#00ff88] border-[#00ff88]'
                            : 'bg-transparent border-[#475569]'
                        }`}
                      />
                      <span>{step.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right: Key Takeaways */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#64748b] mb-2.5">
              What happens
            </div>
            <ul className="space-y-2.5">
              {concept.steps.map((step, sIdx) => {
                const selected = sIdx === activeStep;
                return (
                  <li
                    key={step.detail}
                    className={`flex items-start gap-2.5 text-[13px] leading-relaxed transition-colors ${
                      selected ? 'text-[#e2e8f0]' : 'text-[#64748b]'
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                        selected ? 'bg-[#00ff88]' : 'bg-[#00ff88]/40'
                      }`}
                    />
                    <span>{step.detail}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
};
