import { HISN_CHAPTER_TOPICS, HISN_TAGS_AND_TOOLS } from '../data/content';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function HisnCatalogSection() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Chapters showcase (matching Знаток Исляма's course topics box) */}
        <Reveal>
          <div className="theme-surface h-full rounded-[28px] p-6 sm:p-8 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)]">
            <div className="mb-6 space-y-2">
              <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                Коллекция · 125 глав и 146 дуа
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                Основные разделы книги
              </h3>
              <p className="text-sm text-[#554A3D] dark:text-[#B4A999]">
                Каждая мольба включает арабский текст с огласовками, перевод
                смысла и ссылку на достоверный источник.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HISN_CHAPTER_TOPICS.map((item) => (
                <Tilt3D
                  key={item.title}
                  maxTilt={4.5}
                  scaleOnHover={1.015}
                  glareRounded="rounded-2xl"
                >
                  <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[11px] font-semibold text-[#7A6142] dark:text-[#CBB694] tabular-nums shrink-0">
                        {item.order}
                      </span>
                      <span className="text-xs font-medium text-[#191613] dark:text-[#F2ECE1] truncate">
                        {item.title}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] text-[10px] font-medium text-[#52473A] dark:text-[#CBB694] shrink-0">
                      {item.count}
                    </span>
                  </div>
                </Tilt3D>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: Tags & built-in tools showcase */}
        <Reveal delay={0.08}>
          <div className="theme-surface h-full rounded-[28px] p-6 sm:p-8 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)]">
            <div className="mb-6 space-y-2">
              <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                Поиск и инструменты
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                Теги и функции внутри
              </h3>
              <p className="text-sm text-[#554A3D] dark:text-[#B4A999]">
                Находите нужное дуа за секунды по жизненной ситуации или
                пользуйтесь встроенными инструментами.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HISN_TAGS_AND_TOOLS.map((item) => (
                <Tilt3D
                  key={item.title}
                  maxTilt={4.5}
                  scaleOnHover={1.015}
                  glareRounded="rounded-2xl"
                >
                  <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#191613] dark:text-[#F2ECE1] truncate">
                      {item.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] text-[10px] font-medium text-[#52473A] dark:text-[#CBB694] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                </Tilt3D>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
