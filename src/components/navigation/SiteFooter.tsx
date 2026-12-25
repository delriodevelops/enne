'use client';

import React from 'react';
import Link from 'next/link';
import { Sun, Moon } from 'lucide-react';
import { useMineralTheme } from '@/src/components/mineral/ThemeProvider';

const DISCORD_URL = process.env.NEXT_PUBLIC_DISCORD_URL || '';

export function SiteFooter() {
  const { theme, toggleTheme } = useMineralTheme();

  return (
    <footer className="w-full bg-[#181818] text-[#F5F1E8] border-t border-[#F5F1E8]/14">
      <div className="editorial-frame py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 text-sm">
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[#D8D4CB]">
          <Link href="/proyecto" className="hover:text-[#F5F1E8] transition-colors">
            Proyecto
          </Link>
          <Link href="/compute" className="hover:text-[#F5F1E8] transition-colors">
            Compute
          </Link>
          <Link href="/exploracion" className="hover:text-[#F5F1E8] transition-colors">
            Exploración
          </Link>
          <Link href="/comunidad" className="hover:text-[#F5F1E8] transition-colors">
            Comunidad
          </Link>
          <Link href="/participar" className="hover:text-[#F5F1E8] transition-colors">
            Participar
          </Link>
          <Link href="/forma" className="text-[#A9A69E] hover:text-[#F5F1E8] transition-colors">
            Forma Lab
          </Link>
          <Link href="/identidad" className="text-[#A9A69E] hover:text-[#F5F1E8] transition-colors">
            Identidad
          </Link>
          {DISCORD_URL && (
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Discord
            </a>
          )}
        </nav>

        <div className="flex items-center gap-6 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Cambiar a superficie Carbón' : 'Cambiar a superficie Caliza'}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D8D4CB] hover:text-[#F5F1E8] transition-colors cursor-pointer whitespace-nowrap"
          >
            {theme === 'light' ? (
              <>
                <Moon size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Carbón</span>
              </>
            ) : (
              <>
                <Sun size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Caliza</span>
              </>
            )}
          </button>
          <p className="text-xs text-[#A9A69E] whitespace-nowrap">
            enne · Inteligencia en común
          </p>
        </div>
      </div>
    </footer>
  );
}
