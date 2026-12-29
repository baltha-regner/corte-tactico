import React from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { HeroTacticalBoard } from './HeroTacticalBoard';
import { SHOW_BREAKDOWNS } from '../config/features';

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Identity Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <span className="font-mono text-xs font-bold text-[#0A192F] dark:text-[#F1F5F9]">
                @corte.tactico
              </span>
              <span className="text-[#0A192F]/30 dark:text-slate-600">|</span>
              <span className="text-xs font-medium text-[#0F172A]/80 dark:text-slate-300">
                Balthazar Regner · Hockey sobre Césped
              </span>
            </div>

            {/* Player-first Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC] leading-[1.08] tracking-tight">
                Entender el juego{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">cambia cómo jugás</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-1 h-2.5 bg-[#38BDF8]/30 dark:bg-[#38BDF8]/25 -z-0 rounded-xs"
                  />
                </span>{' '}
                el partido.
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/80 dark:text-slate-300 leading-relaxed max-w-xl">
                Videoanálisis y desgloses tácticos de hockey sobre césped explicados en criollo y con
                rigor de cancha: salidas, presiones, córner corto y lectura de espacios para que
                jugadores y cuerpos técnicos tomen mejores decisiones cada fin de semana.
              </p>
            </div>

            {/* Clear CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              {SHOW_BREAKDOWNS ? (
                <>
                  <a
                    href="#desgloses"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-sm font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-all shadow-sm"
                  >
                    <span>Ver desgloses tácticos</span>
                    <ArrowDownRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
                  </a>

                  <a
                    href="https://instagram.com/corte.tactico"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-100 text-sm font-semibold hover:border-[#38BDF8] hover:bg-white dark:hover:bg-[#11223B] transition-all"
                  >
                    <span>Seguir en @corte.tactico</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  </a>

                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl text-sm font-semibold text-[#0A192F]/80 dark:text-slate-300 hover:text-[#0A192F] dark:hover:text-white hover:bg-[#0A192F]/5 dark:hover:bg-slate-400/10 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contacto</span>
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="https://instagram.com/corte.tactico"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-sm font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-all shadow-sm"
                  >
                    <span>Seguir en @corte.tactico</span>
                    <ArrowUpRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
                  </a>

                  <a
                    href="#servicios"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-100 text-sm font-semibold hover:border-[#38BDF8] hover:bg-white dark:hover:bg-[#11223B] transition-all"
                  >
                    <span>Servicios de videoanálisis</span>
                    <ArrowDownRight className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  </a>

                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl text-sm font-semibold text-[#0A192F]/80 dark:text-slate-300 hover:text-[#0A192F] dark:hover:text-white hover:bg-[#0A192F]/5 dark:hover:bg-slate-400/10 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contacto</span>
                  </a>
                </>
              )}
            </div>

            {/* Technical Credentials Strip */}
            <div className="pt-4 border-t border-[#0A192F]/12 dark:border-slate-400/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-lg border border-[#0A192F]/10 dark:border-slate-400/18 bg-[#F8FAFC]/85 dark:bg-[#0C1A2E]/85 px-3 py-2.5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A192F]/55 dark:text-slate-400">
                  Certificación CAH
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#0A192F] dark:text-slate-100">
                  Nivel 1, 2 y 3 + Análisis Tec.
                </div>
              </div>
              <div className="rounded-lg border border-[#0A192F]/10 dark:border-slate-400/18 bg-[#F8FAFC]/85 dark:bg-[#0C1A2E]/85 px-3 py-2.5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
                  Seleccionados FEH 2026
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#0A192F] dark:text-slate-100">
                  Sub-19 y Ascenso Mayor
                </div>
              </div>
              <div className="rounded-lg border border-[#0A192F]/10 dark:border-slate-400/18 bg-[#F8FAFC]/85 dark:bg-[#0C1A2E]/85 px-3 py-2.5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  Club & Remoto
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#0A192F] dark:text-slate-100">
                  Talleres (Paraná) + Equipos ext.
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Tactical Pitch */}
          <div className="lg:col-span-6">
            <HeroTacticalBoard />
          </div>
        </div>
      </div>
    </section>
  );
};
