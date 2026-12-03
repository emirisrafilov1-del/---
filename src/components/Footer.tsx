import { ArrowUpRight } from 'lucide-react';
import { CHANNELS } from '../data/content';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer className="theme-surface relative border-t border-[#7C5426]/12 dark:border-[#C89456]/15 bg-[#F7F3EB] dark:bg-[#161412] py-10 sm:py-12">
      <Reveal className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
            Хисн аль-Муслим
          </p>
          <p className="text-sm text-[#665B50] dark:text-[#A89D90] max-w-md leading-relaxed">
            Пусть Всевышний примет ваши поминания, укрепит сердце и дарует
            благословение в каждом дне.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <nav
            aria-label="Ссылки в подвале"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5C5146] dark:text-[#BDB2A4]"
          >
            {CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[#7C5426] dark:hover:text-[#E2B780] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] rounded-sm"
              >
                <span>{channel.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </nav>

          <span className="hidden sm:inline text-[#7C5426]/25 dark:text-[#C89456]/25" aria-hidden="true">
            |
          </span>

          <p className="text-xs sm:text-sm text-[#665B50] dark:text-[#988D80] tabular-nums whitespace-nowrap">
            © 2026 Хисн аль-Муслим
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
