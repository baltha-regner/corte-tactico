import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHOW_BREAKDOWNS } from '../config/features';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#0A192F]/15 dark:border-slate-400/15 bg-[#F4F6F8] dark:bg-[#07111F] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-sm font-bold text-[#0A192F] dark:text-[#F1F5F9]">
                @corte.tactico
              </span>
              <span className="text-[#0A192F]/30 dark:text-slate-600">|</span>
              <span className="text-sm font-semibold text-[#0F172A]/85 dark:text-slate-300">
                Balthazar Regner
              </span>
            </div>
            <p className="mt-1 text-xs text-[#0F172A]/65 dark:text-slate-400">
              Videoanálisis & Táctica de Hockey sobre Césped · Paraná, Entre Ríos, Argentina.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#0A192F]/75 dark:text-slate-300">
            {SHOW_BREAKDOWNS && (
              <a href="#desgloses" className="hover:text-[#0A192F] dark:hover:text-white transition-colors">
                Desgloses
              </a>
            )}
            <a href="#sobre-mi" className="hover:text-[#0A192F] dark:hover:text-white transition-colors">
              Sobre mí
            </a>
            <a href="#flujo" className="hover:text-[#0A192F] dark:hover:text-white transition-colors">
              Stack
            </a>
            <a href="#servicios" className="hover:text-[#0A192F] dark:hover:text-white transition-colors">
              Servicios
            </a>
            <a
              href="https://baltha-regner.github.io/CorteStats/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[#0284C7] dark:text-[#38BDF8] hover:underline"
            >
              CorteStats
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://github.com/baltha-regner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0A192F] dark:hover:text-white transition-colors"
            >
              GitHub
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://instagram.com/corte.tactico"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-bold text-[#0A192F] dark:text-[#38BDF8] hover:text-[#0284C7] dark:hover:text-[#7DD3FC]"
            >
              Instagram
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#0A192F]/10 dark:border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[#0A192F]/50 dark:text-slate-500">
          <span>31°43&apos;S 60°31&apos;W // PLANO TÁCTICO FIELD HOCKEY</span>
          <span>© {new Date().getFullYear()} Balthazar Regner · @corte.tactico</span>
        </div>
      </div>
    </footer>
  );
};
