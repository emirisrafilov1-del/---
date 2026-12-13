import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, CHANNELS } from '../data/content';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer className="theme-surface relative border-t border-[#3B3022]/14 dark:border-[#C6B698]/14 bg-[#D4C6AD]/60 dark:bg-[#050504]/95 py-10 sm:py-12">
      <Reveal className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-2xl font-semibold text-[#090807] dark:text-[#D5C6AA]">
            {BRAND_INFO.name}
          </p>
          <p className="text-sm text-[#554A3D] dark:text-[#A89D90] max-w-md leading-relaxed">
            Создаём полезные и спокойные цифровые приложения. Пусть Всевышний
            дарует благословение в каждом деле и укрепит наши сердца в знаниях.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <nav
            aria-label="Ссылки в подвале"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#52473A] dark:text-[#B4A999]"
          >
            {CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[#7A6142] dark:hover:text-[#D5C3A5] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1915] dark:focus-visible:ring-[#C7B392] rounded-sm"
              >
                <span>{channel.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </nav>

          <span className="hidden sm:inline text-[#3B3022]/25 dark:text-[#C8B594]/25" aria-hidden="true">
            |
          </span>

          <p className="text-xs sm:text-sm text-[#554A3D] dark:text-[#988D80] tabular-nums whitespace-nowrap">
            © 2026 {BRAND_INFO.name}
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
