import React from 'react';
import { ArrowRight, Globe, Lock, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PILLARS, HeroPillar } from '../data/nuvemupContent';

interface HeroSectionProps {
  onStartJourney: () => void;
}

function renderPillarIcon(icon: HeroPillar['icon']) {
  const iconClass = 'h-5 w-5 text-current';
  switch (icon) {
    case 'shield':
      return <Shield className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'lock':
      return <Lock className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartJourney }) => {
  return (
    <section id="top" className="relative overflow-hidden bg-[#070A16]">
      {/* Hero Background + Right Portrait */}
      <div className="relative flex flex-col justify-center overflow-hidden sm:min-h-[500px] md:min-h-[540px] lg:h-[clamp(580px,46vw,780px)]">
        {/* Desktop & Tablet aspect-preserving background stage (max 1920px centered so ultrawide stays balanced) */}
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          <div className="relative mx-auto flex h-full w-full max-w-[1920px] justify-end overflow-hidden">
            <div className="relative h-full w-auto shrink-0">
              <img
                src="/assets/aistudio/img_banner_6b8a95b6.png"
                alt="Empresário utilizando sistema na nuvem em tablet no escritório"
                width={1920}
                height={935}
                decoding="async"
                className="block h-full w-auto max-w-none select-none object-contain object-right"
              />
              {/* Seamless left feather into #070A16 */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#070A16] via-[#070A16]/80 to-transparent"
              />
              {/* Ultrawide (>1920px) right feather into #070A16 */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#070A16] via-[#070A16]/50 to-transparent min-[1921px]:block"
              />
            </div>
          </div>

          {/* Readability gradient on sm/md where text approaches the subject */}
          <div
            aria-hidden="true"
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(90deg, rgba(7,10,22,0.94) 0%, rgba(7,10,22,0.78) 46%, rgba(7,10,22,0.12) 78%, rgba(7,10,22,0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070A16] via-[#070A16]/60 to-transparent"
          />
        </div>

        {/* Hero Copy anchored in container */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-28 pb-6 sm:py-20 lg:px-8 lg:pt-28 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[680px]"
          >
            <h1 className="font-display text-[36px] leading-[1.06] tracking-[-0.02em] text-white sm:text-[50px] lg:text-[60px] text-balance">
              <span className="block font-light text-white">Seu sistema na Nuvem</span>
              <span className="block font-bold text-[#B5FF7B]">para quem não é de TI</span>
            </h1>

            <p className="mt-5 max-w-[480px] text-[16px] leading-[1.6] text-slate-300/90 sm:text-[18px] text-pretty">
              A forma mais simples e segura de acessar a sua empresa de onde você estiver.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onStartJourney}
                className="nuvem-btn nuvem-btn-solid inline-flex cursor-pointer items-center rounded-full bg-[#B5FF7B] px-8 py-3.5 text-[15px] font-semibold text-[#0A1128] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B]"
              >
                <span>Começar a minha jornada</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile (< 640px) full-subject visual frame below copy so head, torso, and tablet show cleanly */}
        <div className="relative mt-2 w-full overflow-hidden sm:hidden">
          <div className="relative flex w-full justify-end overflow-hidden">
            <img
              src="/assets/aistudio/img_banner_6b8a95b6.png"
              alt="Empresário utilizando sistema na nuvem em tablet no escritório"
              width={1920}
              height={935}
              decoding="async"
              className="block h-[270px] w-auto max-w-none select-none object-contain object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#070A16] to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#070A16] to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070A16] to-transparent"
            />
          </div>
        </div>
      </div>

      {/* 4 Pillar Cards immediately below hero with sibling-shrink & lime hover glow */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 pb-24 -mt-4 lg:px-8">
        <div className="nuvem-pillar-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="nuvem-pillar-card flex flex-col p-8"
            >
              <span className="text-[14px] font-extrabold uppercase tracking-[2px] leading-[15px] text-[#62748E]">
                {pillar.kicker}
              </span>
              <h2 className="nuvem-pillar-title mt-2 font-display text-[22px] font-bold leading-[26px] text-white">
                {pillar.title}
              </h2>

              <div className="my-6 flex justify-center">
                <div className="nuvem-pillar-icon flex items-center justify-center text-white">
                  {renderPillarIcon(pillar.icon)}
                </div>
              </div>

              <p className="mt-auto text-[15px] leading-[1.55] text-[#B7B7B7]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
