import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCopy,
  Crosshair,
  MessageSquare,
  Send,
  Sparkles,
  Video,
} from 'lucide-react';
import { SHOW_BREAKDOWNS } from '../config/features';
import { WEB3FORMS_ENDPOINT, WEB3FORMS_ACCESS_KEY } from '../config/contact';

const SERVICE_OPTIONS = [
  'Análisis remoto (partido completo / córner corto)',
  'Scouting y seguimiento de torneo',
  'Contenido y colaboraciones',
  'Consulta de jugador / comunidad @corte.tactico',
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

const SERVICES = [
  {
    code: 'SRV-01',
    title: 'Análisis remoto',
    subtitle: 'Partido completo / Córner corto',
    optionValue: SERVICE_OPTIONS[0],
    icon: Video,
    accent: 'text-[#0284C7] dark:text-[#38BDF8] bg-[#38BDF8]/12 border-[#38BDF8]/30',
    description:
      'Enviás el video de tu partido o una serie de córners cortos y recibís cortes segmentados por fase, tendencias claras y puntos de mejora aplicables a la semana de entrenamiento.',
    deliverables: [
      'Cortes por salidas, presiones, ingresos al área y transiciones',
      'Paquete específico de córner corto ofensivo y defensivo',
      'Video editado + resumen táctico accionable para el cuerpo técnico',
    ],
  },
  {
    code: 'SRV-02',
    title: 'Scouting y torneos',
    subtitle: 'Seguimiento competitivo',
    optionValue: SERVICE_OPTIONS[1],
    icon: Crosshair,
    accent: 'text-[#15803D] dark:text-[#4ADE80] bg-[#22C55E]/12 border-[#22C55E]/30',
    description:
      'Acompañamiento táctico durante torneos regionales, nacionales o definiciones. Lectura rápida de rivales entre partidos para llegar con ventaja informativa.',
    deliverables: [
      'Informe express del próximo rival (salida preferida, presión y CC)',
      'Corte ágil entre jornadas y soporte remoto al staff',
      'Estadísticas clave para ajustar roles y marcas',
    ],
  },
  {
    code: 'SRV-03',
    title: 'Contenido y charlas',
    subtitle: 'Colaboraciones & Clínicas',
    optionValue: SERVICE_OPTIONS[2],
    icon: Sparkles,
    accent: 'text-[#B91C1C] dark:text-[#F87171] bg-[#EF4444]/10 border-[#EF4444]/25',
    description:
      'Espacios didácticos para clubes, planteles juveniles o superiores que quieran entrenar la lectura de juego, además de proyectos de contenido junto a @corte.tactico.',
    deliverables: [
      'Charlas tácticas virtuales o presenciales para planteles',
      'Material visual sobre lectura de juego y fundamentos tácticos',
      'Colaboraciones con medios, marcas y proyectos de hockey',
    ],
  },
];

export const ServicesContactSection: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [equipo, setEquipo] = useState('');
  const [servicio, setServicio] = useState<ServiceOption>(SERVICE_OPTIONS[0]);
  const [contacto, setContacto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSelectService = (option: ServiceOption) => {
    setServicio(option);
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const buildSummaryText = () =>
    [
      `Hola Balthazar (@corte.tactico), te escribo desde la web:`,
      `• Nombre: ${nombre}`,
      equipo ? `• Club / Rol: ${equipo}` : null,
      `• Motivo: ${servicio}`,
      `• Contacto: ${contacto}`,
      `• Detalle: ${mensaje}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (botcheck) {
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `Nueva consulta @corte.tactico · ${servicio}`);
      formData.append('from_name', '@corte.tactico (Web)');
      formData.append('name', nombre.trim());
      formData.append('club_o_rol', equipo.trim() || 'No especificado');
      formData.append('motivo', servicio);

      const trimmedContact = contacto.trim();
      formData.append('contacto', trimmedContact);
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)) {
        formData.append('replyto', trimmedContact);
      }

      formData.append('message', mensaje.trim());

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success !== true) {
        const detail =
          typeof data?.message === 'string' && data.message.trim() !== ''
            ? data.message.trim()
            : 'No se pudo procesar el envío.';
        throw new Error(detail);
      }

      setSubmitted(true);
    } catch (err) {
      const reason =
        err instanceof Error && err.message ? ` (${err.message})` : '';
      setErrorMsg(
        `No se pudo enviar la consulta en este momento${reason}. Podés reintentar o copiar el resumen y mandarlo por MD a @corte.tactico.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="servicios"
      className="py-16 sm:py-24 border-t border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F8FAFC]/70 dark:bg-[#091526]/70 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Services Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
            <span>{SHOW_BREAKDOWNS ? 'SEC. 04' : 'SEC. 03'}</span>
            <span className="text-[#0A192F]/30 dark:text-slate-600">//</span>
            <span className="text-[#0A192F]/70 dark:text-slate-300">SERVICIOS & CONTACTO</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
            Videoanálisis aplicado a tu equipo
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#0F172A]/75 dark:text-slate-300 leading-relaxed">
            Si sos jugador y querés charlar sobre alguna jugada, escribime por Instagram. Si sos
            entrenador, coordinador o parte de un club y buscás sumar videoanálisis, estas son las
            formas de trabajar juntos.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.code}
                className="flex flex-col justify-between rounded-xl border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] p-6 shadow-2xs hover:border-[#0A192F]/35 dark:hover:border-[#38BDF8]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${srv.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#0A192F]/50 dark:text-slate-400">
                      {srv.code}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                    {srv.title}
                  </h3>
                  <div className="font-mono text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] mt-0.5">
                    {srv.subtitle}
                  </div>

                  <p className="mt-3 text-sm text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
                    {srv.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#0A192F]/10 dark:border-slate-400/15 space-y-2">
                    {srv.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#0F172A]/85 dark:text-slate-200">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectService(srv.optionValue)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F4F6F8] dark:bg-[#11223B] text-xs font-bold text-[#0A192F] dark:text-slate-100 hover:bg-[#0A192F] dark:hover:bg-[#38BDF8] hover:text-[#F8FAFC] dark:hover:text-[#07111F] hover:border-[#0A192F] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
                >
                  <span>Consultar por este servicio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Contact Panel */}
        <div
          id="contacto"
          className="scroll-mt-24 rounded-2xl border border-[#0A192F]/18 dark:border-slate-400/20 bg-[#F4F6F8] dark:bg-[#0C1A2E] p-5 sm:p-8 shadow-[0_12px_36px_-18px_rgba(10,25,47,0.16)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Instagram & Guidance Column */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  CANAL DIRECTO
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                  Hablemos de hockey
                </h3>
                <p className="mt-2 text-sm text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
                  Para consultas rápidas, proponer una jugada para analizar o coordinar un trabajo
                  remoto, el camino más directo es un mensaje en Instagram o completar el formulario.
                </p>
              </div>

              {/* Instagram Direct Card */}
              <a
                href="https://instagram.com/corte.tactico"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[#0A192F] dark:border-[#38BDF8]/40 bg-[#0A192F] dark:bg-[#11223B] p-5 text-[#F8FAFC] hover:bg-[#0F172A] dark:hover:bg-[#152B4A] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#38BDF8] uppercase">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Instagram Oficial
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-2 font-mono text-xl font-bold">@corte.tactico</div>
                <p className="mt-1 text-xs text-[#F8FAFC]/75">
                  Reels tácticos, carruseles de lectura de juego y respuesta directa por MD.
                </p>
              </a>

              {/* Helpful Context Checklist */}
              <div className="rounded-xl border border-[#0A192F]/12 dark:border-slate-400/18 bg-[#F8FAFC] dark:bg-[#091526] p-4 space-y-2.5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/70 dark:text-slate-300">
                  Si escribís por análisis de equipo, suma aclarar:
                </div>
                <ul className="space-y-1.5 text-xs text-[#0F172A]/80 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    Categoría, rama y torneo que están jugando
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    Si buscás partido completo, córner corto o scouting rival
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A192F] dark:bg-slate-400" />
                    Frecuencia estimada (puntual, mensual o por torneo)
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Structured Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#0A192F]/15 dark:border-slate-400/18 bg-[#F8FAFC] dark:bg-[#091526] p-5 sm:p-6">
                {submitted ? (
                  <div className="py-4 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22C55E]/12 border border-[#22C55E]/35 font-mono text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                      <Check className="w-4 h-4" />
                      CONSULTA ENVIADA
                    </div>
                    <h4 className="text-xl font-extrabold text-[#0A192F] dark:text-[#F8FAFC]">
                      ¡Gracias, {nombre || 'crack'}!
                    </h4>
                    <p className="text-sm text-[#0F172A]/80 dark:text-slate-300 leading-relaxed">
                      Tu consulta sobre <strong className="dark:text-white">{servicio}</strong> fue
                      enviada por correo correctamente. Si querés acelerar la respuesta, también
                      podés copiar el resumen y pegarlo directo en un mensaje a{' '}
                      <span className="font-mono font-semibold text-[#0A192F] dark:text-[#38BDF8]">@corte.tactico</span>.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F4F6F8] dark:bg-[#11223B] text-xs font-bold text-[#0A192F] dark:text-slate-100 hover:border-[#0A192F] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" /> : <ClipboardCopy className="w-4 h-4" />}
                        <span>{copied ? 'Resumen copiado' : 'Copiar resumen para Instagram'}</span>
                      </button>

                      <a
                        href="https://instagram.com/corte.tactico"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-xs font-bold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-colors"
                      >
                        <span>Abrir @corte.tactico</span>
                        <ArrowUpRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMensaje('');
                      }}
                      className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Anti-spam botcheck field (Web3Forms) */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={botcheck}
                      onChange={(e) => setBotcheck(e.target.checked)}
                      tabIndex={-1}
                      className="hidden"
                      aria-hidden="true"
                    />

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-lg border border-[#EF4444]/35 bg-[#EF4444]/10 p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start gap-2 text-xs sm:text-sm text-[#B91C1C] dark:text-[#FCA5A5]">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#EF4444]/35 bg-white dark:bg-[#0C1A2E] text-xs font-semibold text-[#0A192F] dark:text-slate-100 hover:border-[#0A192F] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
                          ) : (
                            <ClipboardCopy className="w-3.5 h-3.5" />
                          )}
                          <span>{copied ? 'Resumen copiado' : 'Copiar resumen'}</span>
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/75 dark:text-slate-300 mb-1.5"
                        >
                          Tu nombre *
                        </label>
                        <input
                          id="contact-name"
                          name="nombre"
                          type="text"
                          required
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          placeholder="Ej. Julián Paredes"
                          className="w-full rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-white dark:bg-[#0C1A2E] px-3.5 py-2.5 text-sm text-[#0A192F] dark:text-slate-100 placeholder:text-[#0A192F]/35 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-team"
                          className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/75 dark:text-slate-300 mb-1.5"
                        >
                          Club / Rol (opcional)
                        </label>
                        <input
                          id="contact-team"
                          name="equipo"
                          type="text"
                          value={equipo}
                          onChange={(e) => setEquipo(e.target.value)}
                          placeholder="Ej. DT Primera / Jugadora Sub-19"
                          className="w-full rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-white dark:bg-[#0C1A2E] px-3.5 py-2.5 text-sm text-[#0A192F] dark:text-slate-100 placeholder:text-[#0A192F]/35 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/75 dark:text-slate-300 mb-1.5"
                        >
                          Motivo de consulta *
                        </label>
                        <select
                          id="contact-service"
                          name="servicio"
                          value={servicio}
                          onChange={(e) => setServicio(e.target.value as ServiceOption)}
                          className="w-full rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-white dark:bg-[#0C1A2E] px-3.5 py-2.5 text-sm text-[#0A192F] dark:text-slate-100 focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-reply"
                          className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/75 dark:text-slate-300 mb-1.5"
                        >
                          Email o @Instagram *
                        </label>
                        <input
                          id="contact-reply"
                          name="contacto"
                          type="text"
                          required
                          value={contacto}
                          onChange={(e) => setContacto(e.target.value)}
                          placeholder="tu@email.com o @tuusuario"
                          className="w-full rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-white dark:bg-[#0C1A2E] px-3.5 py-2.5 text-sm text-[#0A192F] dark:text-slate-100 placeholder:text-[#0A192F]/35 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A192F]/75 dark:text-slate-300 mb-1.5"
                      >
                        Contame qué necesitás *
                      </label>
                      <textarea
                        id="contact-message"
                        name="mensaje"
                        rows={4}
                        required
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                        placeholder="Ej. Jugamos regional en mayo y queremos analizar nuestros córners cortos y salidas bajo presión..."
                        className="w-full rounded-lg border border-[#0A192F]/18 dark:border-slate-400/25 bg-white dark:bg-[#0C1A2E] px-3.5 py-2.5 text-sm text-[#0A192F] dark:text-slate-100 placeholder:text-[#0A192F]/35 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25 resize-y"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <span className="font-mono text-[11px] text-[#0A192F]/55 dark:text-slate-400">
                        Paraná, Entre Ríos · Trabajo remoto
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-sm font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        <span>{submitting ? 'Enviando...' : 'Enviar consulta'}</span>
                        <Send className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
