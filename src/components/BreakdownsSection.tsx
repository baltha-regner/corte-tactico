import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, SlidersHorizontal } from 'lucide-react';
import rawBreakdowns from '../data/desgloses.json';
import type { BreakdownCategory, BreakdownItem } from '../types/tactics';
import { TacticalDiagram } from './TacticalDiagram';
import { BreakdownModal } from './BreakdownModal';

const ALL_CATEGORIES: Array<'Todos' | BreakdownCategory> = [
  'Todos',
  'Táctica',
  'Córner Corto',
  'Salidas',
  'Defensa',
  'Lectura de juego',
];

const BREAKDOWNS = rawBreakdowns as BreakdownItem[];

const ACCENT_META: Record<BreakdownItem['accent'], { dot: string; chip: string; metric: string }> = {
  pass: {
    dot: 'bg-[#38BDF8]',
    chip: 'text-[#0369A1] dark:text-[#38BDF8] bg-[#38BDF8]/12 border-[#38BDF8]/30',
    metric: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  space: {
    dot: 'bg-[#22C55E]',
    chip: 'text-[#15803D] dark:text-[#4ADE80] bg-[#22C55E]/12 border-[#22C55E]/30',
    metric: 'text-[#15803D] dark:text-[#4ADE80]',
  },
  press: {
    dot: 'bg-[#EF4444]',
    chip: 'text-[#B91C1C] dark:text-[#F87171] bg-[#EF4444]/10 border-[#EF4444]/25',
    metric: 'text-[#B91C1C] dark:text-[#F87171]',
  },
};

export const BreakdownsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | BreakdownCategory>('Todos');
  const [activeItem, setActiveItem] = useState<BreakdownItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Todos') return BREAKDOWNS;
    return BREAKDOWNS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { Todos: BREAKDOWNS.length };
    for (const item of BREAKDOWNS) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="desgloses" className="py-16 sm:py-24 border-t border-[#0A192F]/12 dark:border-slate-400/15 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              <span>SEC. 01</span>
              <span className="text-[#0A192F]/30 dark:text-slate-600">//</span>
              <span className="text-[#0A192F]/70 dark:text-slate-300">DESGLOSES & CONTENIDO</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
              Archivo táctico de <span className="font-mono text-[#0284C7] dark:text-[#38BDF8]">@corte.tactico</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#0F172A]/75 dark:text-slate-300 leading-relaxed">
              Situaciones reales de partido pasadas a pizarra blueprint. Filtrá por momento de juego
              y abrí cada tarjeta para ver la secuencia paso a paso y qué mirar en cancha.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#0A192F]/60 dark:text-slate-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>
              Mostrando <strong className="text-[#0A192F] dark:text-white">{filteredItems.length}</strong> de{' '}
              {BREAKDOWNS.length} análisis
            </span>
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-7 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          role="tablist"
          aria-label="Filtrar desgloses por categoría táctica"
        >
          {ALL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] border-[#0A192F] dark:border-[#38BDF8] shadow-xs'
                    : 'bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F]/80 dark:text-slate-300 border-[#0A192F]/15 dark:border-slate-400/20 hover:border-[#0A192F]/40 dark:hover:border-[#38BDF8]/50 hover:bg-white dark:hover:bg-[#11223B]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-[#38BDF8]/20 dark:bg-[#07111F]/15 text-[#38BDF8] dark:text-[#07111F]'
                      : 'bg-[#0A192F]/6 dark:bg-slate-400/15 text-[#0A192F]/60 dark:text-slate-400'
                  }`}
                >
                  {counts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blueprint Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const accent = ACCENT_META[item.accent];
            return (
              <article
                key={item.id}
                onClick={() => setActiveItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Abrir desglose táctico: ${item.title}`}
                className="group flex flex-col rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] overflow-hidden shadow-[0_2px_10px_-6px_rgba(10,25,47,0.12)] hover:border-[#0A192F]/40 dark:hover:border-[#38BDF8]/50 hover:shadow-[0_12px_28px_-14px_rgba(10,25,47,0.22)] hover:-translate-y-0.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {/* Card Top Meta Strip */}
                <div className="px-4 py-2.5 border-b border-[#0A192F]/10 dark:border-slate-400/15 bg-[#F4F6F8]/80 dark:bg-[#091526] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-bold text-[#0A192F] dark:text-slate-100">
                      {item.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-mono text-[10px] font-semibold truncate ${accent.chip}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                      {item.category}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#0A192F]/55 dark:text-slate-400 shrink-0">
                    {item.format} · {item.durationOrSlides}
                  </span>
                </div>

                {/* Blueprint Tactical Preview */}
                <div className="relative bg-pitch-grid px-3 pt-3 pb-2 border-b border-[#0A192F]/10 dark:border-slate-400/15">
                  <div className="aspect-[5/3] w-full transition-transform duration-300 group-hover:scale-[1.015]">
                    <TacticalDiagram diagramId={item.diagramId} />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#0A192F]/50 dark:text-slate-400">{item.keyMetricLabel}</span>
                    <span className={`font-bold ${accent.metric}`}>{item.keyMetricValue}</span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-[#0A192F] dark:text-[#F8FAFC] leading-snug group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#0F172A]/75 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#0A192F]/10 dark:border-slate-400/15 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#F4F6F8] dark:bg-[#11223B] text-[#0A192F]/65 dark:text-slate-300 border border-[#0A192F]/10 dark:border-slate-400/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] dark:text-slate-100 group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] shrink-0">
                      <span>Ver análisis</span>
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Instagram Callout */}
        <div className="mt-10 rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              CONTENIDO SEMANAL EN VIDEO
            </div>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#0A192F] dark:text-[#F8FAFC]">
              Todos los desgloses en video con cortes reales salen primero en Instagram.
            </p>
          </div>
          <a
            href="https://instagram.com/corte.tactico"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-sm font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-colors shrink-0"
          >
            <span>Seguir a @corte.tactico</span>
            <ArrowUpRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
          </a>
        </div>
      </div>

      {/* Expanded Tactical Modal */}
      <BreakdownModal item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
};
