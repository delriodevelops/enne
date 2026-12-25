'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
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

const MENU_TRANSLATION_PX = 12;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useMineralTheme();
  const prefersReduced = useReducedMotion();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuWasOpenRef = useRef(false);

  // Focus management + scroll lock while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    // Lock background scrolling.
    document.body.style.overflow = 'hidden';

    // Move focus into the menu.
    menuRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }

      // Keep Tab navigation contained inside the menu.
      if (e.key === 'Tab') {
        const menu = menuRef.current;
        if (!menu) return;

        const focusable = menu.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Restore focus to the menu button when the menu closes.
  useEffect(() => {
    if (menuOpen) {
      menuWasOpenRef.current = true;
      return;
    }

    if (menuWasOpenRef.current) {
      menuButtonRef.current?.focus();
      menuWasOpenRef.current = false;
    }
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

          {/* Zone 3: Editorial participation action + theme toggle + expanded menu trigger */}
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/participar"
              className="hidden md:inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[var(--accent-vermilion-text)] dark:text-[var(--accent-vermilion-text)] border-b border-[var(--accent-vermilion)]/60 hover:border-[var(--accent-vermilion)] py-0.5 whitespace-nowrap shrink-0 transition-colors"
            >
              Participar
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Cambiar a superficie Carbón' : 'Cambiar a superficie Caliza'}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-vermilion-text)] dark:hover:text-[var(--accent-vermilion-text)] transition-colors whitespace-nowrap shrink-0 min-h-[44px] px-1 cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon size={15} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun size={15} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="menu-editorial-enne"
              aria-label={menuOpen ? 'Cerrar menú editorial' : 'Abrir menú editorial'}
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-vermilion-text)] dark:hover:text-[var(--accent-vermilion-text)] transition-colors whitespace-nowrap shrink-0 min-h-[44px] px-1 cursor-pointer"
            >
              <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
              {menuOpen ? (
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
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

      {/* Full-screen Editorial Menu: fully opaque background, animated content only */}
      {menuOpen && (
        <div
          ref={menuRef}
          id="menu-editorial-enne"
          role="dialog"
          aria-modal="true"
          aria-label="Menú editorial"
          tabIndex={-1}
          className="fixed inset-x-0 top-[72px] bottom-0 z-30 bg-[var(--inverse-bg)] text-[var(--inverse-ink)] overflow-y-auto"
        >
          <motion.div
            initial={{ y: prefersReduced ? 0 : -MENU_TRANSLATION_PX }}
            animate={{ y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="editorial-frame py-12 md:py-16 min-h-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch"
          >
            <div className="lg:col-span-7 flex flex-col justify-between gap-12">
              <nav className="flex flex-col border-t border-[var(--inverse-border)]">
                {EXPANDED_PRIMARY.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group py-5 md:py-6 border-b border-[var(--inverse-border)] flex items-baseline justify-between gap-6 transition-colors hover:text-[var(--accent-ochre)]"
                  >
                    <span className="flex items-baseline gap-6">
                      <span className="font-mono text-xs text-[var(--ink-muted-inverse)] tabular-nums">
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
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-2">
                <div className="space-y-2.5">
                  <p className="text-xs text-[var(--ink-muted-inverse)]">Herramientas y archivo</p>
                  <div className="flex flex-wrap gap-6 text-sm text-[var(--ink-secondary-inverse)]">
                    {EXPANDED_SECONDARY.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="hover:text-[var(--inverse-ink)] underline underline-offset-4 decoration-[var(--inverse-ink)]/30 hover:decoration-[var(--inverse-ink)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'light' ? 'Cambiar a superficie Carbón' : 'Cambiar a superficie Caliza'}
                  className="self-start sm:self-auto text-xs font-medium px-4 py-2 border border-[var(--inverse-ink)]/28 text-[var(--inverse-ink)] hover:bg-[var(--inverse-ink)]/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'light' ? (
                      <Moon size={13} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Sun size={13} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    Superficie: {theme === 'light' ? 'Caliza' : 'Carbón'}
                  </span>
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
                <rect width="360" height="480" fill="var(--inverse-bg)" />
                <path
                  fill="var(--inverse-ink)"
                  fillRule="evenodd"
                  d="M0 0 H240 V240 H0Z M120 36 A84 84 0 1 0 120 204 A84 84 0 1 0 120 36Z"
                />
                <circle cx="300" cy="60" r="60" fill="var(--accent-vermilion)" />
                <path d="M240 120 H360 V240Z" fill="var(--accent-ochre)" />
                <path d="M0 240 H240 V480 H180 V300 A60 60 0 0 0 60 300 V480 H0Z" fill="var(--accent-vermilion)" />
                <rect x="240" y="240" width="120" height="240" fill="var(--inverse-ink)" fillOpacity="0.1" />
                <circle cx="300" cy="360" r="44" fill="var(--inverse-ink)" />
              </svg>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
