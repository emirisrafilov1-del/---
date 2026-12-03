import { ArrowUpRight, MessageSquareText, Newspaper, Send, UserRound } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CHANNELS, ChannelItem } from '../data/content';
import { Reveal } from './Reveal';

const KIND_ICON_MAP: Record<ChannelItem['kind'], typeof Newspaper> = {
  channel: Newspaper,
  blog: UserRound,
  bot: MessageSquareText,
};

export function ChannelsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="channels"
      className="theme-surface py-16 sm:py-24 bg-[#EFE9DD]/55 dark:bg-[#1B1815]/75 border-t border-[#7C5426]/10 dark:border-[#C89456]/12"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <p className="text-xs sm:text-[13px] font-medium text-[#7C5426] dark:text-[#D4A36A]">
            Сообщество, новости и поддержка
          </p>
          <h2
            className="font-display text-3xl sm:text-[40px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Оставайтесь на связи с проектом
          </h2>
          <p className="text-sm sm:text-base text-[#665B50] dark:text-[#B4A99B] leading-relaxed">
            Следите за обновлениями приложения, заметками разработчика и
            делитесь предложениями через Telegram.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {CHANNELS.map((channel, index) => {
            const CardIcon = KIND_ICON_MAP[channel.kind];

            return (
              <Reveal key={channel.id} delay={index * 0.08}>
                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface group h-full rounded-[24px] p-6 bg-[#FCF9F2] dark:bg-[#211D19] border border-[#7C5426]/14 dark:border-[#C89456]/18 shadow-[0_8px_24px_-12px_rgba(74,50,22,0.09)] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] hover:border-[#7C5426]/35 dark:hover:border-[#C89456]/40 flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#EFE9DD] dark:bg-[#2C251F] border border-[#7C5426]/12 dark:border-[#C89456]/20 flex items-center justify-center text-[#7C5426] dark:text-[#D4A36A] transition-transform duration-300 ease-out group-hover:scale-110">
                      <CardIcon className="w-5 h-5" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-snug group-hover:text-[#7C5426] dark:group-hover:text-[#E2B780] transition-colors">
                        {channel.title}
                      </h3>
                      <p className="text-sm leading-[1.6] text-[#5C5146] dark:text-[#B4A99B]">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  {/* Signature Telegram badge mimicking the app's channel pill */}
                  <div className="pt-4 border-t border-[#7C5426]/10 dark:border-[#C89456]/14 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#665B50] dark:text-[#A89D90]">
                      Telegram
                    </span>

                    <span className="theme-surface inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F3EB] dark:bg-[#2A241E] group-hover:bg-[#EFE9DD] dark:group-hover:bg-[#342C24] border border-[#7C5426]/16 dark:border-[#C89456]/22 text-xs sm:text-[13px] font-medium text-[#1F1914] dark:text-[#F3EDE2] transition-colors whitespace-nowrap shrink-0">
                      <Send className="w-3.5 h-3.5 text-[#7C5426] dark:text-[#D4A36A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>{channel.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7C5426] dark:text-[#D4A36A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
