'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EnneWordmark } from '@/src/brand/assets/wordmark';
import { useMineralTheme } from '@/src/components/mineral/ThemeProvider';

const PUBLIC_NAV = [
  { href: '/proyecto', label: 'Proyecto' },
  { href: '/compute', label: 'Compute' },
  { href: '/comunidad', label: 'Comunidad' },
];

const EXPANDED_PRIMARY = [
  { href: '/proyecto', label: 'Proyecto' },
  { href: '/compute', label: 'Compute' },
  { href: '/exploracion', label: 'Exploración' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/participar', label: 'Participar' },
];

const EXPANDED_SECONDARY = [
  { href: '/forma', label: 'Forma Lab' },
  { href: '/identidad', label: 'Libro de marca' },
  { href: '/cuenta/recursos', label: 'Mis recursos' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useMineralTheme();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[var(--surface-border-subtle)] bg-[var(--surface-bg)]/95 backdrop-blur-[2px]">
        <div className="editorial-frame flex h-[72px] items-center justify-between gap-8">
          {/* Zone 1: Architectural wordmark with greater presence */}
          <Link
            href="/"
            aria-label="enne — Inicio"
            className="inline-flex items-center whitespace-nowrap shrink-0 text-[var(--ink-primary)] hover:opacity-75 transition-opacity"
          >
            <EnneWordmark height={27} variant="mono" className="hidden sm:block" />
            <EnneWordmark height={22} variant="mono" className="block sm:hidden" />
          </Link>

          {/* Zone 2: Restrained public navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-9 text-[15px] font-medium tracking-[-0.01em]"
          >
            {PUBLIC_NAV.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== '/' && pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                    active
                      ? 'text-[var(--ink-primary)] border-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] border-transparent hover:text-[var(--ink-primary)] hover:border-[var(--surface-border)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Editorial participation action + expanded menu trigger */}
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/participar"
              className="hidden md:inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[#A52024] dark:text-[#EC6F73] border-b border-[#BF282D]/60 hover:border-[#BF282D] py-0.5 whitespace-nowrap shrink-0 transition-colors"
            >
              Participar
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="menu-editorial-enne"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--ink-primary)] hover:text-[#A52024] dark:hover:text-[#EC6F73] transition-colors whitespace-nowrap shrink-0 min-h-[40px] px-1 cursor-pointer"
            >
              <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
              {menuOpen ? (
                <X size={18} strokeWidth={1.5} />
              ) : (
                <span className="flex flex-col gap-[5px] w-5" aria-hidden="true">
                  <span className="block h-[1.5px] w-full bg-current" />
                  <span className="block h-[1.5px] w-3.5 bg-current ml-auto" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Menu with monumental typography & curated geometric artwork */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-editorial-enne"
            role="dialog"
            aria-modal="true"
            aria-label="Menú editorial"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-30 bg-[#181818] text-[#F5F1E8] overflow-y-auto"
          >
            <div className="editorial-frame py-12 md:py-16 min-h-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-12">
                <nav className="flex flex-col border-t border-[#F5F1E8]/16">
                  {EXPANDED_PRIMARY.map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group py-5 md:py-6 border-b border-[#F5F1E8]/16 flex items-baseline justify-between gap-6 transition-colors hover:text-[#D4A43A]"
                    >
                      <span className="flex items-baseline gap-6">
                        <span className="font-mono text-xs text-[#85847E] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-none tracking-[-0.03em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={26}
                        strokeWidth={1.25}
                        className="opacity-40 group-hover:opacity-100 transition-opacity shrink-0"
                      />
                    </Link>
                  ))}
                </nav>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-2">
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#B8B5AC]">Herramientas y archivo</p>
                    <div className="flex flex-wrap gap-6 text-sm text-[#D8D4CB]">
                      {EXPANDED_SECONDARY.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="hover:text-[#F5F1E8] underline underline-offset-4 decoration-[#F5F1E8]/30 hover:decoration-[#F5F1E8] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="self-start sm:self-auto text-xs font-medium px-4 py-2 border border-[#F5F1E8]/28 text-[#F5F1E8] hover:bg-[#F5F1E8]/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Superficie: {theme === 'light' ? 'Caliza' : 'Carbón'}
                  </button>
                </div>
              </div>

              {/* Curated editorial geometric plate inside expanded menu */}
              <div className="hidden lg:flex lg:col-span-5 items-center justify-end">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 360 480"
                  className="w-full max-w-[440px] h-auto block"
                  aria-hidden="true"
                >
                  <rect width="360" height="480" fill="#181818" />
                  <path
                    fill="#F5F1E8"
                    fillRule="evenodd"
                    d="M0 0 H240 V240 H0Z M120 36 A84 84 0 1 0 120 204 A84 84 0 1 0 120 36Z"
                  />
                  <circle cx="300" cy="60" r="60" fill="#BF282D" />
                  <path d="M240 120 H360 V240Z" fill="#D4A43A" />
                  <path d="M0 240 H240 V480 H180 V300 A60 60 0 0 0 60 300 V480 H0Z" fill="#BF282D" />
                  <rect x="240" y="240" width="120" height="240" fill="#F5F1E8" fillOpacity="0.1" />
                  <circle cx="300" cy="360" r="44" fill="#F5F1E8" />
                </svg>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
