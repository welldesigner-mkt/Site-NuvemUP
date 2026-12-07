import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BENEFIT_ITEMS } from '../data/nuvemupContent';
import { ParallaxReveal } from './ParallaxReveal';

interface BenefitsSectionProps {
  onExploreFeatures: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onExploreFeatures }) => {
  return (
    <section id="beneficios" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading + CTA + 2x2 Cyan-Bordered Cards */}
          <div className="flex flex-col justify-center lg:col-span-5">
            {/* page#16..18: x: -600->0, opacity, blur */}
            <ParallaxReveal direction="left" distance={180}>
              <h2 className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
                Benefícios que transformam sua rotina
              </h2>
              <p className="mt-4 max-w-[400px] text-[15px] leading-[1.6] text-slate-300/85">
                Desenhado com foco em simplicidade para que você não dependa de ninguém.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onExploreFeatures}
                  className="nuvem-btn inline-flex cursor-pointer items-center rounded-full border border-[#A3F754] bg-transparent px-6 py-2.5 text-[14px] font-medium text-[#A3F754] hover:bg-[#A3F754] hover:text-[#070A16] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3F754]"
                >
                  <span>Conheça todos os recursos</span>
                  <span className="nuvem-btn-arrow" aria-hidden="true">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </ParallaxReveal>

            {/* page#19: scale: 0.5->1 */}
            <ParallaxReveal direction="scale" scaleFrom={0.75} className="mt-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {BENEFIT_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-[18px] border-2 border-[#00E5FF] bg-transparent p-6"
                  >
                    <h3 className="font-display text-[17px] font-semibold leading-[1.2] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-[14px] leading-[1.55] text-slate-300/85">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </ParallaxReveal>
          </div>

          {/* Right Column: Lifestyle Yacht Laptop Photo (page#20: x: 600->0, opacity) */}
          <ParallaxReveal direction="right" distance={180} className="flex justify-center lg:col-span-7 lg:justify-end">
            <div className="w-full max-w-[560px] overflow-hidden rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
              <img
                src="/assets/images/benefits-remote-work.webp"
                alt="Gestor trabalhando remotamente com o NuvemUP em seu notebook"
                width={684}
                height={894}
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </div>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
