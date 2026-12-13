import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Compass,
  FileDown,
  Heart,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  LogIn,
  Maximize2,
  MessageSquare,
  Play,
  RotateCcw,
  ScrollText,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Sunrise,
  Volume2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_SCREENS } from '../data/content';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

function HisnBottomDock({
  active,
}: {
  active: 'home' | 'azkar' | 'dua' | 'chapters' | 'tasbih' | 'more';
}) {
  const items = [
    { id: 'home', label: 'Главная', Icon: Home },
    { id: 'azkar', label: 'Азкары', Icon: BookOpen },
    { id: 'dua', label: 'Дуа', Icon: ScrollText },
    { id: 'chapters', label: 'Главы', Icon: BookMarked },
    { id: 'tasbih', label: 'Тасбих', Icon: CircleDot },
    { id: 'more', label: 'Ещё', Icon: LayoutGrid },
  ] as const;

  return (
    <div className="px-1 py-1 rounded-full bg-[#FCF9F2]/96 dark:bg-[#221D18]/96 border border-[#7C5426]/14 dark:border-[#C89456]/20 shadow-xs grid grid-cols-6 items-center">
      {items.map(({ id, label, Icon }) => (
        <div
          key={id}
          className={`py-0.5 rounded-full flex flex-col items-center justify-center gap-0.5 ${
            active === id
              ? 'bg-[#EFE3CE]/90 dark:bg-[#33291F] text-[#7C4D1E] dark:text-[#D4A36A]'
              : 'text-[#665B50] dark:text-[#988D80]'
          }`}
        >
          <Icon className="w-2.5 h-2.5" />
          <span className="text-[6.5px] font-medium leading-none tracking-tight">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function HisnStatusBar() {
  return (
    <div className="px-4 pt-2 pb-1 flex items-center justify-between text-[8.5px] font-bold opacity-65 shrink-0">
      <span>9:41</span>
      <div className="w-14 h-3 rounded-full bg-[#1F1914]/12 dark:bg-[#F3EDE2]/12" />
      <span>100%</span>
    </div>
  );
}

function HisnMiniScreen({ id }: { id: string }) {
  if (id === 'home') {
    return (
      <div className="h-full flex flex-col justify-between bg-[radial-gradient(circle_at_50%_35%,#FBF8F1_0%,#F3EDE1_68%,#EBE1CF_100%)] dark:bg-[radial-gradient(circle_at_50%_35%,#211C17_0%,#181512_68%,#12100D_100%)] text-[#1E1813] dark:text-[#F3EDE2] select-none">
        <HisnStatusBar />

        <div className="px-3 py-1.5 bg-[#FAF7F0]/90 dark:bg-[#1D1915]/90 border-y border-[#7C5426]/12 dark:border-[#C89456]/16 flex items-center justify-between gap-2">
          <span className="font-display text-[13px] font-semibold tracking-tight">
            Хисн аль-Муслим
          </span>
          <div className="flex items-center gap-1">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#FAF6EE] dark:bg-[#26201A] border border-[#7C5426]/14 text-[8.5px] font-medium">
              <LogIn className="w-2.5 h-2.5 text-[#7C5426] dark:text-[#D4A36A]" />
              Войти
            </span>
            <span className="w-5 h-5 rounded-lg bg-[#FAF6EE] dark:bg-[#26201A] border border-[#7C5426]/14 flex items-center justify-center">
              <SlidersHorizontal className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

        <div className="flex-1 px-2.5 py-2 space-y-2 overflow-hidden">
          <div className="rounded-2xl p-2 bg-gradient-to-br from-[#EFE2CA] to-[#DEC49B] dark:from-[#30251A] dark:to-[#201911] border border-[#8E6434]/30 flex items-start gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#7C4D1E] dark:bg-[#9E6A32] text-white flex items-center justify-center shrink-0">
              <Bell className="w-3 h-3" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[9.5px] font-semibold leading-tight">
                Вечерние азкары
              </p>
              <p className="text-[7.5px] opacity-80 leading-tight mt-0.5">
                Время вечерних поминаний и защиты на ночь.
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#7C4D1E] dark:bg-[#9E6A32] text-white text-[8px] font-medium">
                  Открыть вечерние
                </span>
                <span className="text-[8px] opacity-70">Скрыть</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-2.5 bg-[#FCF9F2] dark:bg-[#211D18] border border-[#7C5426]/14 space-y-2 shadow-2xs">
            <div>
              <p className="flex items-center gap-1 text-[8px] font-medium text-[#8C6232] dark:text-[#D4A36A]">
                <Sunrise className="w-2.5 h-2.5" />
                <span>Ас-саляму алейкум · Вечер</span>
              </p>
              <p className="font-display text-[15px] font-semibold leading-tight mt-0.5">
                Крепость мусульманина
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#7C4D1E] dark:bg-[#9E6A32] text-white text-[8.5px] font-medium">
                <Play className="w-2.5 h-2.5" /> Вечерние
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F5F0E6] dark:bg-[#2B241D] border border-[#7C5426]/12 text-[8.5px] font-medium">
                <BookOpen className="w-2.5 h-2.5 text-[#7C5426] dark:text-[#D4A36A]" />{' '}
                Азкары
              </span>
            </div>

            <div className="rounded-xl p-2 bg-[#F6F1E7] dark:bg-[#181511] border border-[#7C5426]/10 flex items-center gap-2">
              <div className="w-7 h-7 rounded-full border-2 border-[#7C4D1E] dark:border-[#D4A36A] flex items-center justify-center text-[8px] font-bold shrink-0">
                46%
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex justify-between text-[8.5px] font-semibold">
                  <span>Азкары дня</span>
                  <span className="text-[#8C6232] dark:text-[#D4A36A]">
                    12 / 26
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  <span className="h-1 rounded-full bg-[#7C4D1E] dark:bg-[#D4A36A]" />
                  <span className="h-1 rounded-full bg-[#7C4D1E] dark:bg-[#D4A36A]" />
                  <span className="h-1 rounded-full bg-[#7C4D1E]/35" />
                  <span className="h-1 rounded-full bg-[#7C4D1E]/15" />
                  <span className="h-1 rounded-full bg-[#7C4D1E]/15" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-2 bg-[#FAF3E6] dark:bg-[#251E16] border border-[#8E6434]/25 flex items-center justify-between text-[8px]">
            <div>
              <p className="font-bold text-[#8C6232] dark:text-[#D4A36A]">
                Зикр дня
              </p>
              <p className="font-semibold truncate">04. Сура «ан-Нас» (3 раза)</p>
            </div>
            <span className="px-2 py-1 rounded-full bg-[#7C4D1E] text-white text-[7.5px] font-semibold shrink-0">
              ИИ-Помощник
            </span>
          </div>
        </div>

        <div className="px-2 pb-2 shrink-0">
          <HisnBottomDock active="home" />
        </div>
      </div>
    );
  }

  if (id === 'azkar') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#FBF7EE] dark:bg-[#161310] text-[#1E1813] dark:text-[#F3EDE2] select-none">
        <HisnStatusBar />

        <div className="px-3 space-y-1.5">
          <div className="grid grid-cols-3 gap-1 p-0.5 rounded-xl bg-[#EFE4CF] dark:bg-[#241E17] text-[8px] font-bold">
            <span className="py-1 rounded-lg text-center opacity-70">Утро</span>
            <span className="py-1 rounded-lg bg-[#FFFFFF] dark:bg-[#322920] text-center shadow-2xs text-[#7C4D1E] dark:text-[#D4A36A]">
              Вечер
            </span>
            <span className="py-1 rounded-lg text-center opacity-70">
              Перед сном
            </span>
          </div>

          <div className="flex items-center justify-between text-[7.5px] font-semibold">
            <span className="px-2 py-0.5 rounded-md bg-[#EFE2CA] dark:bg-[#251E16] text-[#7C4D1E] dark:text-[#D4A36A]">
              Полный набор · 4 / 26
            </span>
            <span className="opacity-70">Короткий режим</span>
          </div>
        </div>

        <div className="flex-1 px-3 py-2 flex flex-col justify-between gap-2">
          <div className="rounded-2xl p-2.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/16 space-y-1.5 shadow-2xs">
            <div className="flex items-center justify-between text-[7.5px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]">
              <span>Гл. 27 · Вечерняя защита</span>
              <span className="inline-flex items-center gap-0.5">
                <Volume2 className="w-2.5 h-2.5" /> Аудио
              </span>
            </div>

            <p
              lang="ar"
              dir="rtl"
              className="text-right font-arabic text-[12.5px] leading-[1.75] text-[#1E1813] dark:text-[#F7EFE2]"
            >
              أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ
            </p>

            <p className="text-[7.5px] italic text-[#6B573D] dark:text-[#C8B594] leading-snug">
              А‘у́зу би-кялимя́ти-Лля́хи-т-та́мма́ти мин шарри ма́ халяк.
            </p>

            <p className="text-[8px] leading-snug opacity-85">
              «Прибегаю к совершенным словам Аллаха от зла того, что Он
              сотворил» (Муслим № 2709).
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-xl py-2 px-3 bg-[#7C4D1E] dark:bg-[#9D682D] text-[#FFFBF5] text-center shadow-xs">
              <p className="text-[10px] font-extrabold">Нажать · 2 / 3 раза</p>
              <p className="text-[7px] opacity-85">
                Нажмите, чтобы засчитать чтение
              </p>
            </div>
            <div className="rounded-xl py-1 px-2 bg-[#EFE2CA] dark:bg-[#251E16] text-center text-[8px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]">
              Следующий зикр →
            </div>
          </div>
        </div>

        <div className="px-2 pb-2 shrink-0">
          <HisnBottomDock active="azkar" />
        </div>
      </div>
    );
  }

  if (id === 'ayat-al-kursi') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#FBF7EE] dark:bg-[#161310] text-[#1E1813] dark:text-[#F3EDE2] select-none">
        <HisnStatusBar />

        <div className="px-3 flex items-center justify-between text-[8px]">
          <span className="px-2 py-0.5 rounded-lg bg-[#EFE2CA] dark:bg-[#251E16] text-[#7C4D1E] dark:text-[#D4A36A] font-bold">
            Фокус-режим
          </span>
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded bg-[#FFFFFF] dark:bg-[#221D18] border border-[#7C5426]/14 font-bold">
              А− / А+
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#EFE2CA] dark:bg-[#251E16] text-[#7C4D1E] dark:text-[#D4A36A] font-semibold">
              <Volume2 className="w-2.5 h-2.5" /> Озвучка
            </span>
          </div>
        </div>

        <div className="flex-1 px-3 py-2 flex flex-col justify-between gap-2">
          <div className="rounded-2xl p-2.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/16 space-y-1.5 text-center shadow-2xs">
            <div className="flex items-center justify-between text-[7.5px] font-bold uppercase text-[#7C4D1E] dark:text-[#D4A36A]">
              <span>Глава 27 · Аят аль-Курси</span>
              <Heart className="w-3 h-3 fill-current" />
            </div>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-[13px] leading-[1.8] text-[#1E1813] dark:text-[#F7EFE2]"
            >
              ٱللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ ۚ لَا
              تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ
            </p>
            <p className="text-[7.5px] italic text-[#6B573D] dark:text-[#C8B594]">
              Алла́ху ля́ иля́ха илля́ Хува-ль-Хайю-ль-Кайю́м…
            </p>
            <p className="text-[8px] leading-snug opacity-80">
              «Аллах — нет божества, кроме Него, Живого, Вседержителя…»
            </p>
            <p className="text-[7px] font-semibold text-[#7C4D1E] dark:text-[#D4A36A]">
              Источник: Коран 2:255 · аль-Бухари № 2311
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[8px] font-bold">
            <div className="rounded-xl py-1.5 bg-[#7C4D1E] dark:bg-[#9D682D] text-[#FFFBF5] text-center">
              1 / 1
            </div>
            <div className="rounded-xl py-1.5 bg-[#EFE2CA] dark:bg-[#251E16] text-[#7C4D1E] dark:text-[#D4A36A] flex items-center justify-center gap-1">
              <FileDown className="w-2.5 h-2.5" /> PDF
            </div>
            <div className="rounded-xl py-1.5 bg-[#EFE2CA] dark:bg-[#251E16] text-[#7C4D1E] dark:text-[#D4A36A] flex items-center justify-center gap-1">
              <ImageIcon className="w-2.5 h-2.5" /> Обои
            </div>
          </div>
        </div>

        <div className="px-2 pb-2 shrink-0">
          <HisnBottomDock active="dua" />
        </div>
      </div>
    );
  }

  if (id === 'collection') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#FBF7EE] dark:bg-[#161310] text-[#1E1813] dark:text-[#F3EDE2] select-none">
        <HisnStatusBar />

        <div className="px-3 space-y-1.5">
          <div className="flex items-center justify-between text-[8px] font-bold uppercase text-[#7C4D1E] dark:text-[#D4A36A]">
            <span>Крепость мусульманина</span>
            <span>146 дуа · 125 глав</span>
          </div>
          <div className="rounded-xl px-2.5 py-1.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/16 flex items-center gap-1.5 text-[8.5px] opacity-80">
            <Search className="w-3 h-3 text-[#7C4D1E] dark:text-[#D4A36A]" />
            <span>Поиск по ситуациям и главам...</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {['#защита', '#в пути', '#тревога', '#сон', '#намаз'].map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded-md bg-[#EFE2CA] dark:bg-[#262018] text-[7px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 px-3 py-2 space-y-1.5 overflow-hidden">
          {[
            ['01. При пробуждении ото сна', '5 дуа'],
            ['25. После завершения намаза', '7 дуа'],
            ['27. Утренние азкары защиты', '26 дуа'],
            ['28. Вечерние азкары защиты', '26 дуа'],
            ['35. При тревоге и печали', '4 дуа'],
            ['95. Дуа путника в дороге', '6 дуа'],
          ].map(([title, count]) => (
            <div
              key={title}
              className="rounded-xl px-2.5 py-1.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/14 flex items-center justify-between gap-1.5"
            >
              <span className="text-[8px] font-semibold truncate">{title}</span>
              <span className="text-[7px] font-bold text-[#7C4D1E] dark:text-[#D4A36A] shrink-0">
                {count}
              </span>
            </div>
          ))}
        </div>

        <div className="px-2 pb-2 shrink-0">
          <HisnBottomDock active="chapters" />
        </div>
      </div>
    );
  }

  if (id === 'tasbih') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#FBF7EE] dark:bg-[#161310] text-[#1E1813] dark:text-[#F3EDE2] select-none">
        <HisnStatusBar />

        <div className="px-3 flex items-center justify-between">
          <div>
            <p className="text-[7.5px] font-bold uppercase text-[#7C4D1E] dark:text-[#D4A36A]">
              Электронный счётчик
            </p>
            <p className="font-display text-sm font-bold leading-tight">
              Тасбих
            </p>
          </div>
          <span className="px-2 py-0.5 rounded-lg bg-[#EFE2CA] dark:bg-[#251E16] text-[8px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]">
            Круг 3 · 33·33·33+1
          </span>
        </div>

        <div className="px-3 flex flex-wrap gap-1 justify-center">
          {['Субханаллах', 'Альхамдулиллях', 'Аллаху акбар'].map(
            (preset, idx) => (
              <span
                key={preset}
                className={`px-2 py-0.5 rounded-lg text-[7px] font-bold ${
                  idx === 0
                    ? 'bg-[#7C4D1E] dark:bg-[#9D682D] text-[#FFFBF5]'
                    : 'bg-[#EFE2CA] dark:bg-[#251E16] text-[#6B5A48] dark:text-[#B8AB9C]'
                }`}
              >
                {preset}
              </span>
            )
          )}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-2 px-3">
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#EFE2CA] to-[#DFCCA9] dark:from-[#292118] dark:to-[#1C1611] border-4 border-[#7C4D1E]/80 dark:border-[#D4A36A]/80 shadow-md flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold tabular-nums text-[#1E1813] dark:text-[#F7EFE2]">
              33
            </span>
            <span className="text-[8px] font-semibold text-[#7C4D1E] dark:text-[#D4A36A]">
              из 33 · Нажмите
            </span>
          </div>

          <div className="w-full flex items-center justify-between text-[8px] font-semibold px-1">
            <span className="inline-flex items-center gap-1 opacity-75">
              <Compass className="w-3 h-3 text-[#7C4D1E] dark:text-[#D4A36A]" />
              <span>Всего сегодня: 297</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#7C4D1E] dark:text-[#D4A36A]">
              <RotateCcw className="w-3 h-3" />
              <span>Сброс</span>
            </span>
          </div>
        </div>

        <div className="px-2 pb-2 shrink-0">
          <HisnBottomDock active="tasbih" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col justify-between bg-[#FBF7EE] dark:bg-[#161310] text-[#1E1813] dark:text-[#F3EDE2] select-none">
      <HisnStatusBar />

      <div className="px-3 py-1.5 border-b border-[#7C5426]/12 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-lg bg-[#7C4D1E] dark:bg-[#9D682D] text-white flex items-center justify-center">
            <Sparkles className="w-3 h-3" />
          </div>
          <div>
            <p className="text-[9.5px] font-bold leading-none">
              ИИ-Помощник Хисн
            </p>
            <p className="text-[7px] opacity-70 mt-0.5">
              Подбор дуа по вашей ситуации
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-3 py-2 space-y-2 overflow-hidden">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-2.5 py-1.5 bg-[#7C4D1E] dark:bg-[#9D682D] text-white text-[8px] leading-snug">
          Подскажи достоверное дуа, когда на сердце тревога и волнение
        </div>

        <div className="rounded-2xl rounded-tl-sm p-2.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/16 space-y-1.5 shadow-2xs">
          <p className="text-[7.5px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]">
            Рекомендация · Глава 35
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="text-right font-arabic text-[11px] leading-relaxed"
          >
            اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ
          </p>
          <p className="text-[7.5px] leading-snug opacity-85">
            «О Аллах, поистине, я прибегаю к Тебе от беспокойства и грусти…»
            (аль-Бухари № 2893).
          </p>
          <span className="inline-block px-2 py-0.5 rounded-md bg-[#EFE2CA] dark:bg-[#251E16] text-[7px] font-bold text-[#7C4D1E] dark:text-[#D4A36A]">
            Открыть в главе 35 →
          </span>
        </div>

        <div className="rounded-xl px-2.5 py-1.5 bg-[#FFFFFF] dark:bg-[#1E1A15] border border-[#7C5426]/16 flex items-center justify-between text-[8px] opacity-75">
          <span>Опишите вашу ситуацию...</span>
          <Send className="w-3 h-3 text-[#7C4D1E] dark:text-[#D4A36A]" />
        </div>
      </div>

      <div className="px-2 pb-2 shrink-0">
        <HisnBottomDock active="more" />
      </div>
    </div>
  );
}

export function InterfaceGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const selectedScreen =
    selectedIndex !== null ? GALLERY_SCREENS[selectedIndex] : null;

  const openScreen = (index: number) => {
    setDirection(1);
    setSelectedIndex(index);
  };

  const goToNext = () => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_SCREENS.length
    );
  };

  const goToPrev = () => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_SCREENS.length) % GALLERY_SCREENS.length
    );
  };

  const jumpToIndex = (index: number) => {
    setSelectedIndex((prev) => {
      if (prev !== null) {
        setDirection(index >= prev ? 1 : -1);
      }
      return index;
    });
  };

  const scrollByCard = (dir: 'prev' | 'next') => {
    if (!scrollRef.current) return;
    const distance = dir === 'next' ? 300 : -300;
    scrollRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setDirection(1);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_SCREENS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setDirection(-1);
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_SCREENS.length) % GALLERY_SCREENS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="screens"
      className="relative py-16 sm:py-24 overflow-hidden bg-transparent"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#6B573D] dark:text-[#C6B698]">
              Подробный обзор экранов · Хисн аль-Муслим
            </p>
            <h2
              className="font-display text-3xl sm:text-[42px] font-semibold text-[#090807] dark:text-[#EDE4D3] leading-[1.14]"
              style={{ textWrap: 'balance' }}
            >
              Интерфейс, в котором легко дышится
            </h2>
            <p className="text-sm sm:text-base text-[#473E33] dark:text-[#B4A999] leading-relaxed">
              Шесть подробных экранов приложения: главный экран, утренние и
              вечерние азкары, фокус-чтение с PDF, полная коллекция дуа, тасбих и
              ИИ-Помощник. Нажмите на любой экран, чтобы рассмотреть крупнее.
            </p>
          </div>

          <div className="flex lg:hidden items-center gap-2 self-start sm:self-end">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={() => scrollByCard('prev')}
              aria-label="Предыдущий экран"
              className="theme-surface w-10 h-10 rounded-xl border border-[#3B3022]/18 dark:border-[#C6B698]/22 bg-[#EFE7D8] dark:bg-[#12110E] text-[#090807] dark:text-[#EDE4D3] flex items-center justify-center hover:bg-[#D4C6AD] dark:hover:bg-[#1D1B16] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={() => scrollByCard('next')}
              aria-label="Следующий экран"
              className="theme-surface w-10 h-10 rounded-xl border border-[#3B3022]/18 dark:border-[#C6B698]/22 bg-[#EFE7D8] dark:bg-[#12110E] text-[#090807] dark:text-[#EDE4D3] flex items-center justify-center hover:bg-[#D4C6AD] dark:hover:bg-[#1D1B16] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          className="no-scrollbar flex lg:grid lg:grid-cols-3 gap-6 sm:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pt-4 pb-8 lg:py-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {GALLERY_SCREENS.map((screen, index) => (
            <Reveal
              key={screen.id}
              delay={(index % 3) * 0.08}
              className="w-[78vw] max-w-[295px] lg:w-full lg:max-w-none shrink-0 snap-center flex flex-col items-center text-center"
            >
              <Tilt3D
                maxTilt={8}
                scaleOnHover={1.02}
                glareRounded="rounded-[36px]"
                className="w-full"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openScreen(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openScreen(index);
                    }
                  }}
                  aria-label={`Открыть экран: ${screen.title}`}
                  className="theme-surface group relative mx-auto w-full max-w-[285px] rounded-[36px] p-[9px] bg-[#D8CBB3] dark:bg-[#1E1A15] border border-[#3B3022]/18 dark:border-[#C6B698]/22 shadow-[0_2px_6px_rgba(32,25,17,0.08),0_18px_38px_-14px_rgba(0,0,0,0.22),0_30px_60px_-20px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,252,246,0.72)] dark:shadow-[0_4px_10px_rgba(0,0,0,0.6),0_24px_54px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.12)] cursor-pointer transition-transform duration-300"
                >
                  <div className="relative rounded-[28px] overflow-hidden border border-[#7C5426]/14 dark:border-[#C89456]/18 h-[370px]">
                    <HisnMiniScreen id={screen.id} />

                    <div className="pointer-events-none opacity-80 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-x-0 bottom-3 flex justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0A09]/88 dark:bg-[#F3EDE2]/92 text-[#FFFBF5] dark:text-[#0B0A09] text-[11px] font-medium shadow-md backdrop-blur-xs">
                        <Maximize2 className="w-3 h-3" />
                        <span>Увеличить</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Tilt3D>

              <div className="mt-5 space-y-1.5 px-2">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#090807] dark:text-[#EDE4D3]">
                  {screen.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#473E33] dark:text-[#A89D90] leading-relaxed max-w-[32ch] mx-auto">
                  {screen.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedScreen.title}
            className="fixed inset-0 z-50 bg-[#050504]/82 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="theme-surface relative w-full max-w-[420px] rounded-[32px] p-5 sm:p-6 bg-[#EFE7D8] dark:bg-[#12110E] border border-[#3B3022]/22 dark:border-[#C6B698]/24 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,252,246,0.65)] dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,244,224,0.1)]"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold text-[#090807] dark:text-[#EDE4D3] truncate">
                    {selectedScreen.title}
                  </h3>
                  <p className="text-xs text-[#5D5142] dark:text-[#A89D90] tabular-nums">
                    {selectedIndex !== null
                      ? `Экран ${selectedIndex + 1} из ${GALLERY_SCREENS.length}`
                      : ''}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Закрыть просмотр"
                  className="w-9 h-9 rounded-xl border border-[#3B3022]/18 dark:border-[#C6B698]/22 bg-[#DDD2BE] dark:bg-[#0B0A09] text-[#090807] dark:text-[#EDE4D3] flex items-center justify-center hover:bg-[#D1C2A6] dark:hover:bg-[#1D1B16] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="mx-auto w-full max-w-[300px] rounded-[36px] p-[8px] bg-[#D8CBB3] dark:bg-[#1E1A15] border border-[#3B3022]/18 dark:border-[#C6B698]/22 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,252,246,0.7)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.1)]">
                <div className="h-[420px] rounded-[28px] overflow-hidden border border-[#7C5426]/14 dark:border-[#C89456]/18">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={selectedScreen.id}
                      custom={direction}
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, x: direction * 22, filter: 'blur(4px)' }
                      }
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, x: direction * -22, filter: 'blur(4px)' }
                      }
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                    >
                      <HisnMiniScreen id={selectedScreen.id} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Quick screen dots */}
              <div
                role="tablist"
                aria-label="Выбор экрана"
                className="mt-4 flex items-center justify-center gap-1.5"
              >
                {GALLERY_SCREENS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedIndex}
                    aria-label={item.title}
                    onClick={() => jumpToIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === selectedIndex
                        ? 'w-6 bg-[#0B0A09] dark:bg-[#C6B698]'
                        : 'w-2 bg-[#3B3022]/22 dark:bg-[#C6B698]/26 hover:bg-[#3B3022]/45 dark:hover:bg-[#C6B698]/50'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={goToPrev}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#DDD2BE] dark:bg-[#1D1B16] text-[#090807] dark:text-[#EDE4D3] border border-[#3B3022]/16 dark:border-[#C6B698]/20 hover:bg-[#D1C2A6] dark:hover:bg-[#27231D] transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Назад</span>
                </motion.button>
                <p className="text-xs text-[#5D5142] dark:text-[#A89D90] text-center line-clamp-2">
                  {selectedScreen.caption}
                </p>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={goToNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#DDD2BE] dark:bg-[#1D1B16] text-[#090807] dark:text-[#EDE4D3] border border-[#3B3022]/16 dark:border-[#C6B698]/20 hover:bg-[#D1C2A6] dark:hover:bg-[#27231D] transition-colors cursor-pointer shrink-0"
                >
                  <span>Вперёд</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
