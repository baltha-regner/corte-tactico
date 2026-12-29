import React, { useEffect } from 'react';
import { X, ArrowUpRight, AlertTriangle, CheckCircle2, Compass } from 'lucide-react';
import type { BreakdownItem } from '../types/tactics';
import { TacticalDiagram } from './TacticalDiagram';

interface BreakdownModalProps {
  item: BreakdownItem | null;
  onClose: () => void;
}

const ACCENT_STYLES: Record<BreakdownItem['accent'], { badge: string; border: string; dot: string }> = {
  pass: {
    badge: 'bg-[#38BDF8]/12 text-[#0369A1] border-[#38BDF8]/35',
    border: 'border-[#38BDF8]/35',
    dot: 'bg-[#38BDF8]',
  },
  space: {
    badge: 'bg-[#22C55E]/12 text-[#15803D] border-[#22C55E]/35',
    border: 'border-[#22C55E]/35',
    dot: 'bg-[#22C55E]',
  },
  press: {
    badge: 'bg-[#EF4444]/10 text-[#B91C1C] border-[#EF4444]/30',
    border: 'border-[#EF4444]/30',
    dot: 'bg-[#EF4444]',
  },
};

export const BreakdownModal: React.FC<BreakdownModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const accent = ACCENT_STYLES[item.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0A192F]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-breakdown-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Sticky Technical Topbar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F4F6F8]/95 dark:bg-[#091526]/95 backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#0A192F] dark:text-slate-100">{item.code}</span>
            <span className="text-[#0A192F]/30 dark:text-slate-600">/</span>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${accent.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
              {item.category}
            </span>
            <span className="font-mono text-[11px] text-[#0A192F]/60 dark:text-slate-400">
              {item.format} · {item.durationOrSlides}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar desglose táctico"
            className="p-1.5 rounded-lg border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#11223B] text-[#0A192F] dark:text-slate-100 hover:bg-[#0A192F] dark:hover:bg-[#38BDF8] hover:text-[#F8FAFC] dark:hover:text-[#07111F] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6">
          <div>
            <h3
              id="modal-breakdown-title"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC] leading-snug"
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
              {item.summary}
            </p>
          </div>

          {/* Enlarged Blueprint Pitch Diagram */}
          <div className="rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-pitch-grid p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 font-mono text-[11px] text-[#0A192F]/60 dark:text-slate-400">
              <span>ESQUEMA TÁCTICO // VISTA AMPLIADA</span>
              <span className="font-semibold text-[#0A192F] dark:text-slate-100">
                {item.keyMetricLabel}: {item.keyMetricValue}
              </span>
            </div>
            <div className="aspect-[5/3] w-full">
              <TacticalDiagram diagramId={item.diagramId} detailed />
            </div>
            <div className="mt-2 pt-2 border-t border-[#0A192F]/10 dark:border-slate-400/15 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#0A192F]/70 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-[#38BDF8] inline-block" /> Línea de pase / trayectoria
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#22C55E]/25 border border-[#22C55E] inline-block" /> Ventaja / espacio libre
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEF2F2] dark:bg-[#2A1216] border border-[#EF4444] inline-block" /> Presión / alerta rival
              </span>
            </div>
          </div>

          {/* Step-by-step tactical sequence */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-[#0A192F] dark:text-[#38BDF8]" />
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A192F] dark:text-slate-200">
                Secuencia táctica paso a paso
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {item.steps.map((step) => (
                <div
                  key={step.code}
                  className="rounded-xl border border-[#0A192F]/12 dark:border-slate-400/18 bg-[#F4F6F8]/80 dark:bg-[#091526] p-3.5"
                >
                  <div className="font-mono text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    FASE {step.code}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0A192F] dark:text-slate-100">{step.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]/80 dark:text-slate-300">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Player takeaway & Common mistake */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/[0.06] dark:bg-[#22C55E]/[0.08] p-4">
              <div className="flex items-center gap-2 text-[#15803D] dark:text-[#4ADE80] font-mono text-[11px] font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Para aplicar en cancha
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0F172A]/85 dark:text-slate-200">
                {item.playerTakeaway}
              </p>
            </div>
            <div className="rounded-xl border border-[#EF4444]/25 bg-[#EF4444]/[0.05] dark:bg-[#EF4444]/[0.08] p-4">
              <div className="flex items-center gap-2 text-[#B91C1C] dark:text-[#F87171] font-mono text-[11px] font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Error frecuente a evitar
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0F172A]/85 dark:text-slate-200">
                {item.commonMistake}
              </p>
            </div>
          </div>

          {/* Tags & Footer CTA */}
          <div className="pt-4 border-t border-[#0A192F]/12 dark:border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md border border-[#0A192F]/12 dark:border-slate-400/18 bg-[#F4F6F8] dark:bg-[#11223B] font-mono text-[11px] text-[#0A192F]/75 dark:text-slate-300"
                >
                  #{tag.toLowerCase().replace(/\s+/g, '_')}
                </span>
              ))}
            </div>
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-xs font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-colors shrink-0"
            >
              Ver contenido en @corte.tactico
              <ArrowUpRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
