import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/nuvemupContent';
import { ParallaxReveal } from './ParallaxReveal';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* page#26: y: 80->0, opacity, blur */}
        <ParallaxReveal direction="up">
          <h2 className="text-center font-display text-[32px] font-bold tracking-[-0.02em] text-white sm:text-[42px]">
            Dúvidas Frequentes
          </h2>
        </ParallaxReveal>

        <div className="mx-auto mt-10 max-w-[1020px] space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="nuvem-faq-item overflow-hidden rounded-[18px] border border-white/10 bg-white/5 shadow-[0_20px_25px_-5px_rgba(5,8,20,0.50),0_8px_10px_-6px_rgba(5,8,20,0.50)] backdrop-blur-[6px]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A3F754]"
                >
                  <span className="text-[16px] font-semibold text-white">{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#A3F754]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0.5 text-[14.5px] leading-[1.6] text-slate-400">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
