import React from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Film,
  FolderGit2,
  Layers,
  Radio,
  Wifi,
} from 'lucide-react';
import { SHOW_BREAKDOWNS } from '../config/features';
import rawProjects from '../data/proyectos.json';
import type { OwnProjectItem } from '../types/tactics';

const OWN_PROJECTS = rawProjects as OwnProjectItem[];

const PIPELINE_STEPS = [
  {
    code: '01',
    label: 'Captura',
    desc: 'Toma táctica elevada + señal en tiempo real',
  },
  {
    code: '02',
    label: 'Etiquetado',
    desc: 'Panel de botones por fase, zona y córner corto',
  },
  {
    code: '03',
    label: 'Edición & En Vivo',
    desc: 'Cortes al entretiempo o telestración post-partido',
  },
  {
    code: '04',
    label: 'Devolución',
    desc: 'Video concreto + métricas claras para el plantel',
  },
];

const TOOLS = [
  {
    code: 'TOOL-01',
    name: 'LongoMatch',
    role: 'Etiquetado & Matrices',
    icon: Layers,
    accent: 'pass' as const,
    description:
      'Codificación en vivo y diferido con botoneras a medida para hockey: salidas, presiones, ingresos al área, córner corto y transiciones.',
    tags: ['Tagging en vivo', 'Listas de clips', 'Estadística de partido'],
  },
  {
    code: 'TOOL-02',
    name: 'DaVinci Resolve',
    role: 'Edición & Telestración',
    icon: Film,
    accent: 'pass' as const,
    description:
      'Armado de desgloses tácticos con congelados limpios, flechas de pase, seguimiento de espacios y entregas listas para cuerpo técnico o redes.',
    tags: ['Congelados tácticos', 'Gráficos limpios', 'Exportación rápida'],
  },
  {
    code: 'TOOL-03',
    name: 'OBS Studio',
    role: 'Captura & Señal',
    icon: Radio,
    accent: 'press' as const,
    description:
      'Gestión de fuentes de cámara, grabación segura sin cortes y armado de escenas para monitoreo técnico durante torneos y amistosos.',
    tags: ['Captura estable', 'Escenas técnicas', 'Streaming'],
  },
  {
    code: 'TOOL-04',
    name: 'Video en vivo & Intranet',
    role: 'Operación en Cancha',
    icon: Wifi,
    accent: 'space' as const,
    description:
      'Flujo de análisis en tiempo real con streaming local por intranet: permite revisar jugadas clave en banco y entretiempo sin depender de internet móvil.',
    tags: ['Cero latencia', 'Sin internet en cancha', 'Revisión en entretiempo'],
  },
];

export const WorkflowSection: React.FC = () => {
  return (
    <section
      id="flujo"
      className="py-16 sm:py-24 border-t border-[#0A192F]/12 dark:border-slate-400/15 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
            <span>{SHOW_BREAKDOWNS ? 'SEC. 03' : 'SEC. 02'}</span>
            <span className="text-[#0A192F]/30 dark:text-slate-600">//</span>
            <span className="text-[#0A192F]/70 dark:text-slate-300">HERRAMIENTAS & FLUJO DE TRABAJO</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
            Stack real, de la cámara al vestuario
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#0F172A]/75 dark:text-slate-300 leading-relaxed">
            La tecnología sirve si ahorra tiempo y clarifica decisiones. Este es el flujo que uso
            en cancha, en torneos y en los desgloses de{' '}
            <span className="font-mono font-semibold text-[#0A192F] dark:text-[#38BDF8]">@corte.tactico</span>.
          </p>
        </div>

        {/* 4-Step Pipeline Blueprint Bar */}
        <div className="mb-8 rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/65 dark:text-slate-400">
            <Activity className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>PIPELINE DE VIDEOANÁLISIS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PIPELINE_STEPS.map((step, idx) => (
              <div
                key={step.code}
                className="relative rounded-lg border border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F4F6F8]/80 dark:bg-[#091526] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    PASO {step.code}
                  </span>
                  {idx < PIPELINE_STEPS.length - 1 && (
                    <span className="hidden lg:inline font-mono text-xs text-[#0A192F]/35 dark:text-slate-600">
                      →
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm font-extrabold text-[#0A192F] dark:text-slate-100">
                  {step.label}
                </div>
                <p className="mt-1 text-xs text-[#0F172A]/75 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Operational Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const iconColor =
              tool.accent === 'pass'
                ? 'text-[#0284C7] dark:text-[#38BDF8] bg-[#38BDF8]/12 border-[#38BDF8]/30'
                : tool.accent === 'space'
                  ? 'text-[#15803D] dark:text-[#4ADE80] bg-[#22C55E]/12 border-[#22C55E]/30'
                  : 'text-[#B91C1C] dark:text-[#F87171] bg-[#EF4444]/10 border-[#EF4444]/25';

            return (
              <div
                key={tool.code}
                className="flex flex-col justify-between rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-5 shadow-2xs hover:border-[#0A192F]/35 dark:hover:border-[#38BDF8]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#0A192F]/50 dark:text-slate-400 uppercase text-right">
                      {tool.code}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                    {tool.name}
                  </h3>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#0284C7] dark:text-[#38BDF8] mt-0.5">
                    {tool.role}
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#0F172A]/75 dark:text-slate-300 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#0A192F]/10 dark:border-slate-400/15 flex flex-wrap gap-1.5">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#F4F6F8] dark:bg-[#11223B] text-[#0A192F]/70 dark:text-slate-300 border border-[#0A192F]/10 dark:border-slate-400/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Own Tools / Projects Block */}
        <div className="rounded-2xl border border-[#0A192F]/18 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-5 sm:p-6 shadow-[0_12px_32px_-18px_rgba(10,25,47,0.16)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]">
          {/* Block Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#0A192F]/12 dark:border-slate-400/15">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/12 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A192F]/55 dark:text-slate-400">
                  TOOL-05 · DESARROLLO WEB A MEDIDA
                </div>
                <h3 className="text-xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                  Herramientas Propias
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#0F172A]/75 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Desarrollo utilidades web a medida para transformar planillas, videos y conceptos
                  de hockey en herramientas prácticas para cancha y redes.
                </p>
              </div>
            </div>

            <a
              href="https://github.com/baltha-regner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-[#F4F6F8] dark:bg-[#091526] text-xs font-mono font-semibold text-[#0A192F] dark:text-slate-200 hover:border-[#38BDF8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors shrink-0"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>github.com/baltha-regner</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OWN_PROJECTS.map((project) => {
              const isLive = project.status === 'live';
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-[#0A192F]/14 dark:border-slate-400/18 bg-[#F4F6F8]/80 dark:bg-[#091526] p-5 hover:border-[#0A192F]/35 dark:hover:border-[#38BDF8]/45 transition-colors"
                >
                  <div>
                    {/* Card Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-bold text-[#0A192F]/75 dark:text-slate-300">
                        {project.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold tracking-wide ${
                          isLive
                            ? 'border-[#22C55E]/35 bg-[#22C55E]/12 text-[#15803D] dark:text-[#4ADE80]'
                            : 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#0369A1] dark:text-[#38BDF8]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isLive ? 'bg-[#22C55E]' : 'bg-[#38BDF8]'
                          }`}
                        />
                        {project.statusLabel}
                      </span>
                    </div>

                    <h4 className="text-lg font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                      {project.name}
                    </h4>
                    <div className="font-mono text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mt-0.5">
                      {project.subtitle}
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-3.5 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#0F172A]/80 dark:text-slate-300"
                        >
                          <span
                            className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                              isLive ? 'bg-[#22C55E]' : 'bg-[#38BDF8]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags & Actions */}
                  <div className="mt-5 pt-4 border-t border-[#0A192F]/10 dark:border-slate-400/15 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#11223B] text-[#0A192F]/75 dark:text-slate-300 border border-[#0A192F]/10 dark:border-slate-400/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl ? (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-xs font-bold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-colors"
                          >
                            <span>Abrir herramienta</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8] dark:text-[#07111F]" />
                          </a>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-200 text-xs font-semibold hover:border-[#38BDF8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
                          >
                            <FolderGit2 className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        </>
                      ) : (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-100 text-xs font-semibold hover:border-[#38BDF8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>Ver en GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
