import { ArrowUpRight, MessageSquareText, Newspaper, Send, UserRound } from 'lucide-react';
import { BRAND_INFO, CHANNELS, ChannelItem } from '../data/content';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

const KIND_ICON_MAP: Record<ChannelItem['kind'], typeof Newspaper> = {
  channel: Newspaper,
  blog: UserRound,
  bot: MessageSquareText,
};

export function ChannelsSection() {
  return (
    <section id="channels" className="relative py-16 sm:py-24 bg-transparent">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <p className="text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
            Сообщество, новости и поддержка
          </p>
          <h2
            className="font-display text-3xl sm:text-[40px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Каналы {BRAND_INFO.name}
          </h2>
          <p className="text-sm sm:text-base text-[#554A3D] dark:text-[#B4A999] leading-relaxed">
            Следите за обновлениями «Хисн аль-Муслим» и «Знаток Исляма»,
            новыми релизами и делитесь предложениями через Telegram.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {CHANNELS.map((channel, index) => {
            const CardIcon = KIND_ICON_MAP[channel.kind];

            return (
              <Reveal key={channel.id} delay={index * 0.08} className="h-full">
                <Tilt3D
                  maxTilt={7}
                  scaleOnHover={1.018}
                  glareRounded="rounded-[24px]"
                  className="h-full"
                >
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-surface group h-full rounded-[24px] p-6 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_1px_2px_rgba(32,25,17,0.06),0_12px_28px_-12px_rgba(32,25,17,0.16),0_24px_46px_-22px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.7)] hover:shadow-[0_4px_10px_rgba(32,25,17,0.08),0_20px_40px_-14px_rgba(32,25,17,0.24),inset_0_1px_0_rgba(255,252,244,0.85)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.55),0_14px_34px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,244,224,0.08)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.65),0_22px_48px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.14)] hover:border-[#3B3022]/32 dark:hover:border-[#C8B594]/38 flex flex-col justify-between gap-6 overflow-hidden transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1915] dark:focus-visible:ring-[#C7B392]"
                  >
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#E7DAC2] dark:bg-[#27221C] border border-[#3B3022]/14 dark:border-[#C8B594]/20 flex items-center justify-center text-[#1D1915] dark:text-[#D5C3A5] transition-transform duration-300 ease-out group-hover:scale-110">
                        <CardIcon className="w-5 h-5" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1] leading-snug group-hover:text-[#7A6142] dark:group-hover:text-[#D5C3A5] transition-colors">
                          {channel.title}
                        </h3>
                        <p className="text-sm leading-[1.6] text-[#52473A] dark:text-[#B4A999]">
                          {channel.description}
                        </p>
                      </div>
                    </div>

                    {/* Signature Telegram badge contained cleanly inside card width */}
                    <div className="pt-4 border-t border-[#3B3022]/10 dark:border-[#C8B594]/14 flex flex-wrap items-center justify-between gap-2.5">
                      <span className="text-xs font-medium text-[#615445] dark:text-[#A89D90] shrink-0">
                        Telegram
                      </span>

                      <span className="theme-surface inline-flex items-center gap-1.5 max-w-full min-w-0 px-3 py-2 rounded-xl bg-[#ECE3D2]/85 dark:bg-[#24201B] group-hover:bg-[#E2D4BC] dark:group-hover:bg-[#2E2922] border border-[#3B3022]/16 dark:border-[#C8B594]/22 text-xs sm:text-[13px] font-medium text-[#191613] dark:text-[#F2ECE1] transition-colors">
                        <Send className="w-3.5 h-3.5 shrink-0 text-[#7A6142] dark:text-[#CBB694] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="truncate">{channel.handle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#7A6142] dark:text-[#CBB694] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
