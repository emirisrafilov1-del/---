import {
  Bell,
  BookMarked,
  BookOpen,
  CircleDot,
  Home,
  LayoutGrid,
  LogIn,
  MessageSquare,
  Play,
  ScrollText,
  Search,
  SlidersHorizontal,
  Sunrise,
} from 'lucide-react';
import { Tilt3D } from './Tilt3D';

const DOCK_ITEMS = [
  { id: 'home', label: 'Главная', Icon: Home, active: true },
  { id: 'azkar', label: 'Азкары', Icon: BookOpen, active: false },
  { id: 'dua', label: 'Дуа', Icon: ScrollText, active: false },
  { id: 'chapters', label: 'Главы', Icon: BookMarked, active: false },
  { id: 'tasbih', label: 'Тасбих', Icon: CircleDot, active: false },
  { id: 'more', label: 'Ещё', Icon: LayoutGrid, active: false },
] as const;

export function InteractivePhonePreview() {
  return (
    <Tilt3D
      maxTilt={9}
      scaleOnHover={1.02}
      glareRounded="rounded-[34px]"
      className="relative block w-full max-w-[260px] sm:max-w-[278px] mx-auto select-none"
    >
      {/* Outer warm metallic/ceramic bezel with exact nested radius math (34px - 9px = 25px) */}
      <div className="theme-surface relative rounded-[34px] p-[9px] bg-[#E8E0D2] dark:bg-[#2A241E] border border-[#7C5426]/24 dark:border-[#C89456]/28 shadow-[0_2px_6px_rgba(74,50,22,0.08),0_18px_38px_-14px_rgba(74,50,22,0.22),0_36px_72px_-20px_rgba(74,50,22,0.26),inset_0_1px_0_rgba(255,252,246,0.75)] dark:shadow-[0_4px_10px_rgba(0,0,0,0.6),0_26px_60px_-14px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,244,224,0.12)]">
        {/* Inner App Viewport matched to 718x1448 aspect ratio, theme-reactive & non-scrolling */}
        <div className="theme-surface relative overflow-hidden rounded-[25px] aspect-[718/1448] border border-black/6 dark:border-white/10 bg-[radial-gradient(circle_at_50%_35%,#FBF8F1_0%,#F3EDE1_68%,#EBE1CF_100%)] dark:bg-[radial-gradient(circle_at_50%_35%,#211C17_0%,#181512_68%,#12100D_100%)] text-[#1F1914] dark:text-[#F3EDE2] flex flex-col">
          {/* App Top Bar */}
          <div className="theme-surface px-3 py-2 bg-[#FAF7F0]/95 dark:bg-[#1D1915]/95 border-b border-[#7C5426]/12 dark:border-[#C89456]/16 flex items-center justify-between gap-2 shrink-0">
            <span className="font-display text-[13.5px] sm:text-[14.5px] font-semibold tracking-tight text-[#1F1914] dark:text-[#F3EDE2] whitespace-nowrap">
              Хисн аль-Муслим
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="theme-surface inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#FAF6EE] dark:bg-[#26201A] border border-[#7C5426]/14 dark:border-[#C89456]/20 text-[9.5px] font-medium text-[#1F1914] dark:text-[#EFE7DA]">
                <LogIn className="w-2.5 h-2.5 text-[#7C5426] dark:text-[#D4A36A]" />
                <span>Войти</span>
              </span>
              <span
                aria-hidden="true"
                className="theme-surface w-[26px] h-[26px] rounded-xl bg-[#FAF6EE] dark:bg-[#26201A] border border-[#7C5426]/14 dark:border-[#C89456]/20 flex items-center justify-center text-[#3D342B] dark:text-[#D9CFC3]"
              >
                <SlidersHorizontal className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>

          {/* Static Home Screen Content Stack (no inner scroll trap) */}
          <div className="relative flex-1 overflow-hidden px-2.5 pt-2.5 pb-14 space-y-2.5">
            {/* 1. Evening Azkar Notification Card */}
            <div className="theme-surface rounded-[16px] p-2.5 bg-gradient-to-br from-[#EFE2CA] via-[#E8D5B4] to-[#DEC49B] dark:from-[#30251A] dark:via-[#281F15] dark:to-[#201911] border border-[#8E6434]/35 dark:border-[#C89456]/30 shadow-[0_3px_10px_rgba(124,84,38,0.08)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.35)]">
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-[9px] bg-[#7C4D1E] dark:bg-[#9E6A32] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-tight">
                    Вечерние азкары
                  </p>
                  <p className="text-[8.5px] leading-[1.35] text-[#574A3D] dark:text-[#BFB3A4] mt-0.5">
                    Наступило время вечерних поминаний и защиты на предстоящую
                    ночь.
                  </p>

                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-[9px] bg-[#7C4D1E] dark:bg-[#9E6A32] text-white text-[9px] font-medium shadow-xs">
                      Открыть вечерние
                    </span>
                    <span className="text-[9px] font-medium text-[#665B50] dark:text-[#A89D90]">
                      Скрыть
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Main Fortress Card */}
            <div className="theme-surface rounded-[18px] p-3 bg-[#FCF9F2] dark:bg-[#211D18] border border-[#7C5426]/12 dark:border-[#C89456]/18 shadow-[0_6px_18px_-8px_rgba(74,50,22,0.09)] dark:shadow-[0_8px_22px_-8px_rgba(0,0,0,0.5)] space-y-2.5">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1 text-[8.5px] font-medium text-[#8C6232] dark:text-[#D4A36A]">
                  <Sunrise className="w-2.5 h-2.5 shrink-0" />
                  <span>Ас-саляму алейкум · Вечернее время</span>
                </div>
                <h3 className="font-display text-[17px] sm:text-[18px] font-semibold leading-tight text-[#1F1914] dark:text-[#F3EDE2]">
                  Крепость мусульманина
                </h3>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-[#7C4D1E] dark:bg-[#9E6A32] text-white text-[9.5px] font-medium shadow-xs">
                  <Play className="w-2.5 h-2.5" />
                  <span>Вечерние азкары</span>
                </span>
                <span className="theme-surface inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-[#F5F0E6] dark:bg-[#2B241D] border border-[#7C5426]/10 dark:border-[#C89456]/16 text-[#1F1914] dark:text-[#F3EDE2] text-[9.5px] font-medium">
                  <BookOpen className="w-2.5 h-2.5 text-[#7C5426] dark:text-[#D4A36A]" />
                  <span>Азкары</span>
                </span>
              </div>

              {/* Daily Progress Strip */}
              <div className="theme-surface rounded-[14px] p-2 bg-[#F6F1E7] dark:bg-[#181511] border border-[#7C5426]/8 dark:border-[#C89456]/12 flex items-center gap-2.5">
                <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="14.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      className="text-[#E5DDD0] dark:text-[#2D261F]"
                    />
                  </svg>
                  <span className="absolute text-[8.5px] font-semibold tabular-nums text-[#5C5146] dark:text-[#C5B9AB]">
                    0%
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                      Азкары дня
                    </span>
                    <span className="font-semibold text-[#8C6232] dark:text-[#D4A36A] tabular-nums">
                      0 / 78
                    </span>
                  </div>

                  {/* 5-segment progress track */}
                  <div className="grid grid-cols-5 gap-1">
                    {[0, 1, 2, 3, 4].map((seg) => (
                      <span
                        key={seg}
                        className="h-[3px] rounded-full bg-[#EAE2D3] dark:bg-[#2C251E]"
                      />
                    ))}
                  </div>

                  <p className="text-[8px] text-[#6B5F53] dark:text-[#9D9183] tabular-nums">
                    Цель повторов: 0 / 300 (0%)
                  </p>
                </div>
              </div>

              {/* Smart AI Search Field */}
              <div className="theme-surface rounded-[12px] px-2.5 py-2 bg-[#FAF7F0] dark:bg-[#181511] border border-[#7C5426]/14 dark:border-[#C89456]/18 flex items-center gap-1.5">
                <Search className="w-3 h-3 text-[#7A6E61] dark:text-[#988C7F] shrink-0" />
                <span className="text-[9.5px] text-[#8E8275] dark:text-[#8E8275]">
                  Умный ИИ-поиск
                </span>
              </div>
            </div>

            {/* 3. Daily Dhikr Card (peeking naturally behind floating pill & dock) */}
            <div className="theme-surface rounded-[16px] p-2.5 bg-gradient-to-b from-[#FAF3E6] to-[#F4E9D6] dark:from-[#262018] dark:to-[#1E1913] border border-[#8E6434]/35 dark:border-[#C89456]/28 space-y-1">
              <div className="flex items-center justify-between text-[8px] font-medium text-[#8C6232] dark:text-[#D4A36A]">
                <span>Зикр дня · 3 декабря</span>
                <span>Повторить: 3 раза</span>
              </div>
              <p className="text-[8px] leading-[1.35] text-[#5E5245] dark:text-[#B4A99B]">
                Гл. 27: Слова поминания Аллаха, произносимые утром и вечером
              </p>
              <p className="font-display text-[12.5px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-snug">
                04. Сура «ан-Нас» (Люди, 3 раза)
              </p>
              <p className="text-[8px] text-[#665B50] dark:text-[#A89D90] truncate">
                Скажи: «Прибегаю к Господу людей, Царю людей...»
              </p>
            </div>
          </div>

          {/* Floating "ИИ-Помощник" Pill */}
          <div className="absolute bottom-[48px] right-2.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#875927] to-[#996832] dark:from-[#9E6B33] dark:to-[#B57D3F] text-white text-[9px] font-medium shadow-[0_6px_16px_rgba(74,45,16,0.34)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
            <MessageSquare className="w-2.5 h-2.5 shrink-0" />
            <span>ИИ-Помощник</span>
          </div>

          {/* Bottom Floating 6-Tab Navigation Dock */}
          <div className="theme-surface absolute bottom-2 inset-x-2 z-20 px-1.5 py-1 rounded-full bg-[#FCF9F2]/96 dark:bg-[#221D18]/96 border border-[#7C5426]/14 dark:border-[#C89456]/20 shadow-[0_4px_16px_rgba(74,50,22,0.12)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.58)] backdrop-blur-md grid grid-cols-6 items-center">
            {DOCK_ITEMS.map(({ id, label, Icon, active }) => (
              <div
                key={id}
                className={`py-0.5 rounded-full flex flex-col items-center justify-center gap-0.5 ${
                  active
                    ? 'bg-[#EFE3CE]/90 dark:bg-[#33291F] text-[#7C4D1E] dark:text-[#D4A36A]'
                    : 'text-[#665B50] dark:text-[#988D80]'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span className="text-[7px] font-medium leading-none tracking-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Tilt3D>
  );
}
