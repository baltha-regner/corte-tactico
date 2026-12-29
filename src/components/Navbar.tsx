import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { SHOW_BREAKDOWNS } from '../config/features';
import { useTheme } from '../hooks/useTheme';

const NAV_LINKS = [
  ...(SHOW_BREAKDOWNS ? [{ href: '#desgloses', label: 'Desgloses' }] : []),
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#flujo', label: 'Stack' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#contacto', label: 'Contacto' },
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F4F6F8]/90 dark:bg-[#07111F]/90 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a href="#inicio" className="flex items-center gap-2.5 group" onClick={() => setMenuOpen(false)}>
          <div className="w-9 h-9 rounded-lg border border-[#0A192F]/20 dark:border-slate-400/25 bg-[#F8FAFC] dark:bg-[#0C1A2E] flex items-center justify-center shadow-2xs group-hover:border-[#38BDF8] transition-colors">
            <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
              <path d="M5 24 H27" stroke="var(--svg-line)" strokeWidth="1.2" strokeOpacity="0.35" />
              <path d="M7 24 A9 9 0 0 1 25 24" stroke="var(--svg-line)" strokeWidth="1.6" fill="#22C55E" fillOpacity="0.14" />
              <circle cx="11" cy="20" r="2" fill="var(--svg-line)" />
              <path d="M13 18.5 L21 12" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="22.5" cy="11" r="2" stroke="#38BDF8" strokeWidth="1.6" fill="var(--surface-bg)" />
              <circle cx="16" cy="8.5" r="1.5" fill="#EF4444" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-mono text-sm font-bold tracking-tight text-[#0A192F] dark:text-[#F1F5F9]">
              @corte.tactico
            </div>
            <div className="font-mono text-[10px] tracking-wider text-[#0A192F]/55 dark:text-slate-400 uppercase">
              Hockey · Videoanálisis
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-[#0A192F]/75 dark:text-slate-300 hover:text-[#0A192F] dark:hover:text-white hover:bg-[#0A192F]/5 dark:hover:bg-slate-400/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Theme Toggle + Instagram CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="p-2 rounded-lg border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-200 hover:border-[#38BDF8] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#38BDF8]" />
            ) : (
              <Moon className="w-4 h-4 text-[#0A192F]" />
            )}
          </button>

          <a
            href="https://instagram.com/corte.tactico"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-xs font-semibold hover:bg-[#0F172A]/90 dark:hover:bg-[#7DD3FC] transition-colors"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8] dark:text-[#07111F]" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg border border-[#0A192F]/15 dark:border-slate-400/20 bg-[#F8FAFC] dark:bg-[#0C1A2E] text-[#0A192F] dark:text-slate-200 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#0A192F]/12 dark:border-slate-400/15 bg-[#F8FAFC] dark:bg-[#0C1A2E] px-4 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0A192F] dark:text-slate-100 hover:bg-[#F4F6F8] dark:hover:bg-[#11223B]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-[#0A192F]/10 dark:border-slate-400/15">
            <a
              href="https://instagram.com/corte.tactico"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#0A192F] dark:bg-[#38BDF8] text-[#F8FAFC] dark:text-[#07111F] text-sm font-semibold"
            >
              Seguir en @corte.tactico
              <ArrowUpRight className="w-4 h-4 text-[#38BDF8] dark:text-[#07111F]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
