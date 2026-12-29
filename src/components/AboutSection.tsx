import React from 'react';
import { Award, GraduationCap, MapPin, ShieldCheck, Trophy, Radio } from 'lucide-react';
import { SHOW_BREAKDOWNS } from '../config/features';

interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  badge?: string;
  badgeType?: 'space' | 'pass';
  description: string;
  highlights: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2026',
    role: 'Videoanalista de Seleccionados',
    org: 'Federación Entrerriana de Hockey (FEH)',
    badge: 'ASCENSO MAYOR',
    badgeType: 'space',
    description:
      'Cobertura táctica y videoanálisis para los seleccionados provinciales de Caballeros durante la temporada de torneos argentinos.',
    highlights: [
      'Sub-19 Caballeros',
      'Mayores Caballeros — campaña y ascenso con el seleccionado mayor',
      'Scouting de rivales, cortes por fase y seguimiento de córner corto',
    ],
  },
  {
    period: 'ACTUALIDAD',
    role: 'Videoanalista de Planteles Superiores & Asistente Línea B',
    org: 'Club Atlético Talleres · Paraná',
    badge: 'CANCHA + CABINA',
    badgeType: 'pass',
    description:
      'Doble rol que conecta el análisis de video de Primera con la formación técnica y táctica en divisiones formativas.',
    highlights: [
      'Videoanálisis de planteles superiores (partido, entrenamientos y métricas propias)',
      'Asistente técnico en línea B: categorías Sub-12, Sub-14 y Sub-16',
      'Devoluciones visuales simples orientadas a la toma de decisiones del jugador',
    ],
  },
  {
    period: 'REMOTO',
    role: 'Análisis Táctico y de Córner Corto para Equipos Externos',
    org: 'Colaboraciones remotas (incl. CAID)',
    description:
      'Servicio de análisis a distancia para clubes y cuerpos técnicos que buscan lectura externa de su funcionamiento o preparación específica de pelota parada.',
    highlights: [
      'Desglose de córner corto ofensivo y defensivo (tendencias y roles)',
      'Cortes editados por fase listos para compartir en charlas de video',
      'Informes concretos y accionables entre semana o durante torneos',
    ],
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre-mi"
      className="py-16 sm:py-24 border-t border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F8FAFC]/70 dark:bg-[#091526]/70 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Profile Blueprint Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                <span>{SHOW_BREAKDOWNS ? 'SEC. 02' : 'SEC. 01'}</span>
                <span className="text-[#0A192F]/30 dark:text-slate-600">//</span>
                <span className="text-[#0A192F]/70 dark:text-slate-300">SOBRE MÍ & RECORRIDO</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                Balthazar Regner
              </h2>
              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#0A192F]/70 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Paraná, Entre Ríos, Argentina</span>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
              <p>
                Nací y me formé en el hockey de Paraná con una obsesión clara: entender por qué pasa
                lo que pasa dentro de la cancha y cómo explicarlo de forma que sirva de verdad el
                sábado siguiente.
              </p>
              <p>
                Con <strong className="font-mono text-[#0A192F] dark:text-[#38BDF8]">@corte.tactico</strong> busco
                acercar el videoanálisis a cualquier jugador o jugadora que disfrute estudiar el
                juego, manteniendo la misma rigurosidad metodológica con la que trabajo junto a
                cuerpos técnicos de clubes y seleccionados.
              </p>
            </div>

            {/* Technical Credentials Card */}
            <div className="rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F4F6F8] dark:bg-[#0C1A2E] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#0A192F]/10 dark:border-slate-400/15 pb-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F] dark:text-slate-200">
                  FICHA TÉCNICA // FORMACIÓN
                </span>
                <span className="font-mono text-[10px] text-[#15803D] dark:text-[#4ADE80] font-semibold">
                  VERIFICADO
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8]/15 dark:border dark:border-[#38BDF8]/35 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0A192F] dark:text-slate-100">
                      Entrenador Nacional CAH · Nivel 1, 2 y 3
                    </div>
                    <p className="text-xs text-[#0F172A]/75 dark:text-slate-300 mt-0.5">
                      Formación completa de la Confederación Argentina de Hockey + certificación
                      específica en <strong className="dark:text-white">Análisis Tecnológico</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-[#11223B] border border-[#0A192F]/15 dark:border-slate-400/20 text-[#0A192F] dark:text-slate-200 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0A192F] dark:text-slate-100">
                      Profesorado de Educación Física (3er año)
                    </div>
                    <p className="text-xs text-[#0F172A]/75 dark:text-slate-300 mt-0.5">
                      Instituto de Educación Superior (IES Paraná) — base pedagógica y didáctica
                      para comunicar conceptos complejos de forma simple.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-[#11223B] border border-[#0A192F]/15 dark:border-slate-400/20 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0A192F] dark:text-slate-100">
                      Doble mirada: campo + videoanálisis
                    </div>
                    <p className="text-xs text-[#0F172A]/75 dark:text-slate-300 mt-0.5">
                      Análisis diseñado desde la realidad del entrenamiento y el ritmo real de
                      partido, no solo desde la planilla.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Experience Timeline */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A192F]/65 dark:text-slate-400">
                EXPERIENCIA EN CANCHA Y CABINA
              </span>
              <span className="font-mono text-[11px] text-[#0A192F]/50 dark:text-slate-500">
                CLUB · SELECCIONADOS · REMOTO
              </span>
            </div>

            <div className="space-y-4">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={exp.org}
                  className="relative rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-5 sm:p-6 shadow-2xs hover:border-[#0A192F]/35 dark:hover:border-[#38BDF8]/45 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#0A192F] dark:bg-[#11223B] dark:border dark:border-slate-400/25 text-[#F8FAFC]">
                        0{idx + 1} · {exp.period}
                      </span>
                      {exp.badge && (
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${
                            exp.badgeType === 'space'
                              ? 'bg-[#22C55E]/12 text-[#15803D] dark:text-[#4ADE80] border-[#22C55E]/35'
                              : 'bg-[#38BDF8]/12 text-[#0369A1] dark:text-[#38BDF8] border-[#38BDF8]/35'
                          }`}
                        >
                          {exp.badgeType === 'space' ? (
                            <Trophy className="w-3 h-3" />
                          ) : (
                            <Radio className="w-3 h-3" />
                          )}
                          {exp.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0A192F] dark:text-[#F8FAFC] leading-snug">
                    {exp.role}
                  </h3>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    {exp.org}
                  </div>
                  <p className="mt-2.5 text-sm text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="mt-4 pt-3.5 border-t border-[#0A192F]/10 dark:border-slate-400/15 space-y-1.5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#0F172A]/85 dark:text-slate-200"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
