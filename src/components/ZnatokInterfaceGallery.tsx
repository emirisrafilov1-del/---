import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Gift,
  Layers,
  Maximize2,
  NotebookPen,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

interface ZnatokScreenItem {
  id: string;
  title: string;
  caption: string;
}

const ZNATOK_SCREENS: ZnatokScreenItem[] = [
  {
    id: 'path',
    title: 'Тропа как в Duolingo',
    caption:
      '30 тематических разделов с пошаговыми уроками, сундуком знаний (+30 XP), повторением и итогом.',
  },
  {
    id: 'lesson',
    title: 'Интерактивный урок',
    caption:
      'Прогресс-бар сверху, варианты ответа с моментальной проверкой, начислением XP и пояснением.',
  },
  {
    id: 'quiz',
    title: 'Викторина (13 тем)',
    caption:
      'Открытые темы о Пророке ﷺ, сподвижниках, столпах веры, «Правда или ложь» и случайный микс.',
  },
  {
    id: 'sources',
    title: 'Коран и хадисы с разбором',
    caption:
      'Арабский текст с огласовками, перевод смысла, пояснение, источник, заметки и сохранение в избранное.',
  },
  {
    id: 'cards',
    title: '3D-карточки и работа над ошибками',
    caption:
      'Переворачиваемые 3D-карточки для запоминания текстов и отдельный тренажёр для исправления ошибок.',
  },
  {
    id: 'profile',
    title: 'Лиги знаний и достижения',
    caption:
      'Ежедневная цель (5–30 вопросов), серия дней, защитные щиты, 7 уровней Лиги знаний и награды.',
  },
];

function ZnatokStatusBar() {
  return (
    <div className="px-3.5 pt-2 pb-1 flex items-center justify-between text-[8px] font-bold opacity-60 shrink-0">
      <span>9:41</span>
      <div className="w-12 h-2.5 rounded-full bg-[#1D1712]/12 dark:bg-[#F4ECDD]/12" />
      <span>100%</span>
    </div>
  );
}

function ZnatokBottomDock({
  active,
}: {
  active: 'learn' | 'practice' | 'review' | 'quests' | 'profile';
}) {
  const items = [
    { id: 'learn', label: 'Обуч.', Icon: Sparkles },
    { id: 'practice', label: 'Тренир.', Icon: Compass },
    { id: 'review', label: 'Повтор', Icon: RotateCcw },
    { id: 'quests', label: 'Задан.', Icon: Award },
    { id: 'profile', label: 'Профиль', Icon: UserRound },
  ] as const;

  return (
    <div className="rounded-xl py-1 px-1 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/15 grid grid-cols-5 text-center text-[6.5px] font-bold shrink-0">
      {items.map(({ id, label, Icon }) => (
        <span
          key={id}
          className={`flex flex-col items-center gap-0.5 py-0.5 rounded-lg ${
            active === id
              ? 'bg-[#EAE0CC] dark:bg-[#31261B] text-[#8A6024] dark:text-[#D4A359]'
              : 'opacity-65'
          }`}
        >
          <Icon className="w-2.5 h-2.5" />
          <span>{label}</span>
        </span>
      ))}
    </div>
  );
}

function MiniScreenContent({ id }: { id: string }) {
  if (id === 'path') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
        <ZnatokStatusBar />
        <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1">
          {/* Top stats bar */}
          <div className="flex items-center justify-between gap-1 text-[8.5px] font-extrabold">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#F7F1E4] dark:bg-[#241D15] text-[#C86B28]">
              <Flame className="w-2.5 h-2.5" /> 7
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#F7F1E4] dark:bg-[#241D15] text-[#8A6024] dark:text-[#DFB46C]">
              <Zap className="w-2.5 h-2.5" /> 180 XP
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#F7F1E4] dark:bg-[#241D15] text-[#4F7840]">
              <Shield className="w-2.5 h-2.5" /> 2
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#8A6024]/15 text-[#7A531C] dark:text-[#DFB46C]">
              <Trophy className="w-2.5 h-2.5" /> 2/7
            </span>
          </div>

          {/* Unit Card */}
          <div className="rounded-2xl p-2.5 bg-gradient-to-br from-[#8F6426] to-[#6E4A18] dark:from-[#9F702D] dark:to-[#76501B] text-[#FFFBF2] shadow-sm">
            <div className="flex items-start justify-between gap-1">
              <div>
                <p className="text-[7.5px] uppercase opacity-80 font-bold">
                  Раздел 1 из 30
                </p>
                <p className="font-display text-sm font-bold leading-tight">
                  Вера и единобожие
                </p>
              </div>
              <span lang="ar" dir="rtl" className="font-arabic text-[10px] opacity-90">
                التوحيد
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="flex-1 h-1 rounded-full bg-black/25 overflow-hidden">
                <div className="h-full w-2/5 rounded-full bg-[#FFF4DC]" />
              </div>
              <span className="text-[7.5px] font-bold">2 / 5</span>
            </div>
          </div>

          {/* Winding lesson path */}
          <div className="relative flex-1 flex flex-col items-center justify-center gap-1.5 py-1">
            <div className="-translate-x-7 flex flex-col items-center">
              <div className="w-8 h-7.5 rounded-full bg-[#5A8746] text-white flex items-center justify-center shadow-[0_3px_0_#3B5E2C]">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-[7px] font-bold mt-0.5 opacity-80">
                Урок 1 · Пройден
              </span>
            </div>

            <div className="translate-x-7 flex flex-col items-center">
              <span className="mb-0.5 px-2 py-0.5 rounded-md bg-[#FFFBF2] dark:bg-[#2B2218] text-[6.5px] font-black text-[#8A6024] dark:text-[#DFB46C] border border-[#8A6024]/30">
                НАЧАТЬ
              </span>
              <div className="w-9 h-8.5 rounded-full bg-[#A87428] dark:bg-[#D19D4C] text-[#FFFBF2] dark:text-[#16110C] flex items-center justify-center shadow-[0_4px_0_#654312]">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-[7px] font-extrabold mt-0.5">
                Столпы имана
              </span>
            </div>

            <div className="-translate-x-6 flex flex-col items-center">
              <div className="w-8 h-7.5 rounded-xl bg-[#F7F1E4] dark:bg-[#261E15] border border-[#8A6024]/25 text-[#8A6024] dark:text-[#DFB46C] flex items-center justify-center shadow-[0_3px_0_#CBB997] dark:shadow-[0_3px_0_#0E0B07]">
                <Gift className="w-3.5 h-3.5" />
              </div>
              <span className="text-[7px] font-bold mt-0.5 opacity-75">
                Сундук · +30 XP
              </span>
            </div>
          </div>

          {/* 5-Tab Bottom Dock */}
          <ZnatokBottomDock active="learn" />
        </div>
      </div>
    );
  }

  if (id === 'lesson') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
        <ZnatokStatusBar />
        <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1 overflow-hidden">
          <div className="flex items-center gap-2">
            <X className="w-3.5 h-3.5 opacity-60 shrink-0" />
            <div className="flex-1 h-2 rounded-full bg-[#DFD0B3] dark:bg-[#2A2219] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-[#5A8746] dark:bg-[#72A75A]" />
            </div>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#E3F0DC] dark:bg-[#1F2E1A] text-[7.5px] font-extrabold text-[#5A8746] dark:text-[#8BC46F] tabular-nums shrink-0">
              <Zap className="w-2.5 h-2.5" />
              +15 XP
            </span>
          </div>

          <div className="space-y-1 my-0.5">
            <div className="flex items-center justify-between text-[7.5px] font-bold uppercase text-[#8A6024] dark:text-[#DFB46C]">
              <span>Вопрос 4 из 5</span>
              <span className="inline-flex items-center gap-1">
                <Shield className="w-2.5 h-2.5 text-[#4F7840]" />
                Акыда
              </span>
            </div>
            <p className="font-display text-[13px] font-bold leading-snug">
              Сколько столпов веры (имана) существует в исламе?
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-xl p-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/16 text-[8.5px] opacity-80 flex items-center gap-2">
              <span className="w-4 h-4 rounded-md bg-[#E7D8BD] dark:bg-[#2F251B] text-[7.5px] font-bold flex items-center justify-center shrink-0">
                A
              </span>
              <span>Четыре столпа</span>
            </div>
            <div className="rounded-xl p-1.5 bg-[#E3F0DC] dark:bg-[#1F2E1A] border-2 border-[#5A8746] text-[8.5px] font-bold text-[#2D4D1F] dark:text-[#A9DB90] flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-4 h-4 rounded-md bg-[#5A8746] text-white text-[7.5px] font-bold flex items-center justify-center shrink-0">
                  B
                </span>
                <span className="truncate">Шесть столпов (вера в Аллаха…)</span>
              </div>
              <Check className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div className="rounded-xl p-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/16 text-[8.5px] opacity-80 flex items-center gap-2">
              <span className="w-4 h-4 rounded-md bg-[#E7D8BD] dark:bg-[#2F251B] text-[7.5px] font-bold flex items-center justify-center shrink-0">
                C
              </span>
              <span>Пять обязательных действий</span>
            </div>
          </div>

          {/* Feedback Drawer */}
          <div className="rounded-xl p-2 bg-[#DCEBD4] dark:bg-[#1D2B19] border border-[#5A8746]/30 space-y-1.5">
            <p className="text-[7.5px] font-bold text-[#2D4D1F] dark:text-[#A9DB90] leading-tight">
              Верно! Шесть столпов: вера в Аллаха, ангелов, Книги, посланников,
              Судный день и предопределение.
            </p>
            <div className="rounded-lg py-1 bg-[#5A8746] shadow-[0_2px_0_#3B5E2C] text-white text-center text-[8px] font-extrabold uppercase tracking-wide">
              Продолжить
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'quiz') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
        <ZnatokStatusBar />
        <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1 overflow-hidden">
          <div>
            <div className="flex items-center justify-between text-[7.5px] font-bold uppercase text-[#8A6024] dark:text-[#DFB46C]">
              <span>Открыто для всех</span>
              <span>13 тем · Без замков</span>
            </div>
            <p className="font-display text-[13.5px] font-bold leading-tight mt-0.5">
              Викторина по Исляму
            </p>
            <div className="mt-1.5 flex gap-1 text-[7px] font-bold">
              <span className="px-2 py-0.5 rounded-md bg-[#8A6024] text-[#FFFBF2]">
                Все темы
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#F7F1E4] dark:bg-[#241D15]">
                Правда / Ложь
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#F7F1E4] dark:bg-[#241D15]">
                Словарь
              </span>
            </div>
          </div>

          <div className="space-y-1 my-1">
            {[
              ['О Пророке Мухаммаде ﷺ', 'Сира'],
              ['О сподвижниках (сахабах)', 'История'],
              ['Правда или ложь', 'Блиц'],
              ['Основы веры и столпы', 'Акыда'],
              ['Намаз, пост и закят', 'Поклонение'],
            ].map(([t, tag]) => (
              <div
                key={t}
                className="rounded-xl px-2 py-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/16 flex items-center justify-between gap-1.5"
              >
                <span className="text-[8.5px] font-bold truncate">{t}</span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#E7D8BD] dark:bg-[#2F251B] text-[7px] font-bold text-[#8A6024] dark:text-[#DFB46C] shrink-0">
                  {tag}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="rounded-xl py-1.5 bg-[#8A6024] dark:bg-[#C6934B] text-[#FFFBF2] dark:text-[#16110C] text-center text-[8px] font-extrabold flex items-center justify-center gap-1 shadow-[0_2px_0_#5C3E15]">
              <Compass className="w-3 h-3" />
              <span>Запустить случайный микс</span>
            </div>
            <ZnatokBottomDock active="practice" />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'sources') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
        <ZnatokStatusBar />
        <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[7px] font-bold uppercase text-[#8A6024] dark:text-[#DFB46C]">
                Текст урока · Коран и Сунна
              </p>
              <p className="font-display text-[13px] font-bold leading-tight truncate">
                Искренность намерения
              </p>
            </div>
            <span className="w-6 h-6 rounded-lg bg-[#F7F1E4] dark:bg-[#241D15] border border-[#8A6024]/20 flex items-center justify-center text-[#8A6024] dark:text-[#DFB46C] shrink-0">
              <Bookmark className="w-3 h-3 fill-current" />
            </span>
          </div>

          <div className="rounded-2xl p-2 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/18 space-y-1.5">
            <p
              lang="ar"
              dir="rtl"
              className="text-right font-arabic text-[12px] leading-[1.65] text-[#1D1712] dark:text-[#F7EFE2]"
            >
              «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»
            </p>
            <p className="text-[8px] leading-snug font-medium">
              «Поистине, дела оцениваются только по намерениям, и каждому
              человеку достанется лишь то, что он намеревался обрести».
            </p>
            <div className="flex items-center justify-between text-[6.5px] font-bold text-[#8A6024] dark:text-[#DFB46C]">
              <span>Сахих аль-Бухари · № 1</span>
              <span className="px-1.5 py-0.5 rounded bg-[#E7D8BD] dark:bg-[#2F251B]">
                Урок 1
              </span>
            </div>
          </div>

          <div className="rounded-xl p-2 bg-[#E5D7BC]/75 dark:bg-[#241D15] border border-[#8A6024]/15 space-y-0.5">
            <p className="text-[7.5px] font-bold text-[#8A6024] dark:text-[#DFB46C]">
              Пояснение к тексту
            </p>
            <p className="text-[7.5px] leading-snug opacity-85">
              Искренность (ихлас) превращает обычные благие поступки в
              поклонение ради Всевышнего Аллаха.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[7.5px] font-bold">
            <div className="rounded-lg py-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/15 flex items-center justify-center gap-1">
              <NotebookPen className="w-2.5 h-2.5 text-[#8A6024]" />
              <span>Заметка</span>
            </div>
            <div className="rounded-lg py-1.5 bg-[#8A6024] dark:bg-[#C6934B] text-[#FFFBF2] dark:text-[#16110C] flex items-center justify-center gap-1 shadow-[0_2px_0_#5C3E15]">
              <Layers className="w-2.5 h-2.5" />
              <span>В карточки</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'cards') {
    return (
      <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
        <ZnatokStatusBar />
        <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1 overflow-hidden">
          <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-[#E1D2B6] dark:bg-[#221B14] text-[7.5px] font-bold">
            <span className="py-1 rounded-lg bg-[#F7F1E4] dark:bg-[#31271D] text-center shadow-2xs">
              3D-карточки
            </span>
            <span className="py-1 rounded-lg text-center opacity-70">
              Ошибки (3)
            </span>
          </div>

          {/* 3D Flashcard mock */}
          <div className="flex-1 my-1.5 rounded-2xl p-2.5 bg-gradient-to-br from-[#FBF7EE] to-[#EDE0C6] dark:from-[#261E16] dark:to-[#1C1610] border-2 border-[#8A6024]/28 dark:border-[#C6934B]/32 shadow-md flex flex-col items-center justify-between text-center">
            <div className="w-full flex items-center justify-between text-[7.5px] font-bold text-[#8A6024] dark:text-[#DFB46C]">
              <span>Карточка 4 / 12</span>
              <Layers className="w-3 h-3" />
            </div>

            <div className="space-y-1">
              <p lang="ar" dir="rtl" className="font-arabic text-[16px] font-bold">
                التَّوَكُّلُ
              </p>
              <p className="font-display text-sm font-bold leading-snug">
                Упование на Аллаха (Таваккуль)
              </p>
              <p className="text-[7.5px] opacity-75 leading-snug">
                Совершать причины и полностью полагаться сердцем на Всевышнего
              </p>
            </div>

            <span className="text-[7px] font-semibold opacity-60">
              Нажмите, чтобы перевернуть карточку
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5 text-[7.5px] font-extrabold">
              <div className="rounded-xl py-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/20 text-center">
                Повторить позже
              </div>
              <div className="rounded-xl py-1.5 bg-[#5A8746] shadow-[0_2px_0_#3B5E2C] text-white text-center flex items-center justify-center gap-1">
                <Check className="w-3 h-3" />
                <span>Знаю (+10 XP)</span>
              </div>
            </div>
            <ZnatokBottomDock active="review" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col justify-between bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] select-none">
      <ZnatokStatusBar />
      <div className="flex-1 flex flex-col justify-between px-3 pb-2.5 pt-1 overflow-hidden">
        {/* User header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#8A6024] dark:bg-[#C6934B] text-[#FFFBF2] dark:text-[#16110C] flex items-center justify-center font-display font-bold text-sm shadow-xs">
              З
            </div>
            <div>
              <p className="font-display text-xs font-bold leading-none">
                Студент знаний
              </p>
              <p className="text-[7.5px] text-[#8A6024] dark:text-[#DFB46C] font-bold mt-0.5">
                1 240 XP · 7 дней подряд
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-[#E3F0DC] dark:bg-[#1F2E1A] text-[#4F7840] text-[7.5px] font-bold">
            <Shield className="w-3 h-3" />
            <span>2</span>
          </span>
        </div>

        {/* League card */}
        <div className="rounded-2xl p-2 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/18 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[7px] font-bold uppercase text-[#8A6024] dark:text-[#DFB46C]">
              Лига знаний · 3 из 7
            </span>
            <Trophy className="w-3.5 h-3.5 text-[#8A6024] dark:text-[#DFB46C]" />
          </div>
          <p className="text-[9.5px] font-extrabold">Искатель знаний</p>
          <div className="h-1.5 rounded-full bg-[#E2D3B7] dark:bg-[#2D241B] overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-[#8A6024] dark:bg-[#C6934B]" />
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-1">
          <p className="text-[7px] font-bold uppercase opacity-75">
            Достижения
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              ['Знаток текстов', '30 уроков'],
              ['Хранитель рукописей', '7 дн. стрик'],
              ['Мастер викторины', '100% точность'],
              ['Ежедневная цель', '10 / 10 вопр.'],
            ].map(([name, sub]) => (
              <div
                key={name}
                className="rounded-xl p-1.5 bg-[#F7F1E4] dark:bg-[#221B14] border border-[#8A6024]/14"
              >
                <p className="text-[7px] font-bold truncate">{name}</p>
                <p className="text-[6.5px] text-[#8A6024] dark:text-[#DFB46C] font-semibold">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="rounded-xl px-2 py-1.5 bg-[#E3F0DC] dark:bg-[#1F2E1A] text-[#2D4D1F] dark:text-[#A9DB90] flex items-center justify-between text-[7.5px] font-bold">
            <span>Ежедневная цель выполнена</span>
            <Check className="w-3 h-3" />
          </div>
          <ZnatokBottomDock active="profile" />
        </div>
      </div>
    </div>
  );
}

export function ZnatokInterfaceGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const selectedScreen =
    selectedIndex !== null ? ZNATOK_SCREENS[selectedIndex] : null;

  const openScreen = (index: number) => {
    setDirection(1);
    setSelectedIndex(index);
  };

  const goToNext = () => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % ZNATOK_SCREENS.length
    );
  };

  const goToPrev = () => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + ZNATOK_SCREENS.length) % ZNATOK_SCREENS.length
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
    scrollRef.current.scrollBy({
      left: dir === 'next' ? 300 : -300,
      behavior: 'smooth',
    });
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
          prev === null ? null : (prev + 1) % ZNATOK_SCREENS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setDirection(-1);
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ZNATOK_SCREENS.length) % ZNATOK_SCREENS.length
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
    <section className="relative py-12 sm:py-20 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#6B573D] dark:text-[#C6B698]">
              Подробный обзор экранов · Знаток Исляма
            </p>
            <h2
              className="font-display text-3xl sm:text-[40px] font-semibold text-[#090807] dark:text-[#EDE4D3] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Обучение как в Duolingo в деталях
            </h2>
            <p className="text-sm sm:text-base text-[#473E33] dark:text-[#B4A999] leading-relaxed">
              Шесть подробных экранов: карта уроков, задания с разбором,
              викторина по 13 темам, тексты Корана и хадисов, 3D-карточки и
              профиль Лиг знаний. Нажмите на любой экран для увеличения.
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
          {ZNATOK_SCREENS.map((screen, index) => (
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
                    <MiniScreenContent id={screen.id} />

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
                      ? `Экран ${selectedIndex + 1} из ${ZNATOK_SCREENS.length}`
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
                      <MiniScreenContent id={selectedScreen.id} />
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
                {ZNATOK_SCREENS.map((item, idx) => (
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
