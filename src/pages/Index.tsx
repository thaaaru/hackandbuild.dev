import React, { useEffect, useMemo, useState } from 'react';
import { CONCEPTS, ConceptCategory } from '@/data/concepts';
import { WorkflowChapter } from '@/components/WorkflowChapter';
import { OrbitalDial } from '@/components/OrbitalDial';
import { renderConceptScene } from '@/components/scenes/ConceptScenes';

type FilterValue = 'all' | ConceptCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Workflows' },
  { value: 'cyber', label: 'Cybersecurity' },
  { value: 'ai', label: 'AI & LLM' },
  { value: 'linux', label: 'Linux' },
  { value: 'foundations', label: 'Foundations' },
];

const Index = () => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const visibleConcepts = useMemo(
    () =>
      filter === 'all'
        ? CONCEPTS
        : CONCEPTS.filter((c) => c.category === filter),
    [filter]
  );

  const [activeId, setActiveId] = useState<string>(CONCEPTS[0].id);

  useEffect(() => {
    if (!visibleConcepts.some((c) => c.id === activeId) && visibleConcepts[0]) {
      setActiveId(visibleConcepts[0].id);
    }
  }, [visibleConcepts, activeId]);

  useEffect(() => {
    const elements = visibleConcepts
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -48% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleConcepts]);

  const scrollToConcept = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] text-[#e2e8f0] overflow-x-clip">
      {/* Minimal Top Nav */}
      <header className="sticky top-0 z-40 border-b border-[#1e293b]/80 bg-[#060606]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-xs font-mono tracking-[0.2em] uppercase font-semibold text-[#e2e8f0] flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#00ff88]" />
            HACK &amp; BUILD
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="Filter concept categories">
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={`text-xs font-mono transition-colors pb-0.5 ${
                    active
                      ? 'text-[#00ff88] font-semibold border-b-2 border-[#00ff88]'
                      : 'text-[#64748b] hover:text-[#e2e8f0]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </nav>

          <a
            href="/legacy-terminal.html"
            className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#00ff88] text-[#060606] hover:bg-[#00e077] transition-colors"
          >
            Terminal View
          </a>
        </div>
      </header>

      {/* Compact Editorial Intro */}
      <section id="top" className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#e2e8f0]">
          Concept Workflows
        </h1>
        <p className="font-serif-editorial italic text-2xl text-[#94a3b8] mt-1">
          Security, AI, and Linux systems—illustrated step by step.
        </p>

        {/* Mobile quick-jump pills */}
        <div className="lg:hidden mt-5 flex gap-2 overflow-x-auto pb-2">
          {visibleConcepts.map((c) => {
            const selected = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToConcept(c.id)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono border transition-colors ${
                  selected
                    ? 'bg-[#00ff88] border-[#00ff88] text-[#060606] font-semibold'
                    : 'bg-[#0a0a0a] border-[#1e293b] text-[#94a3b8]'
                }`}
              >
                {c.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Stage */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-12 items-start">
          <div className="relative z-10 space-y-16">
            {visibleConcepts.map((concept, idx) => (
              <WorkflowChapter
                key={concept.id}
                concept={concept}
                index={idx}
                total={visibleConcepts.length}
                isActive={concept.id === activeId}
                renderScene={(step) => renderConceptScene(concept.id, step)}
              />
            ))}
          </div>

          <OrbitalDial
            concepts={visibleConcepts}
            activeId={activeId}
            onSelect={scrollToConcept}
          />
        </div>
      </main>
    </div>
  );
};

export default Index;
