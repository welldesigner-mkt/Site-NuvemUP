import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ParallaxReveal } from './ParallaxReveal';

interface BottomCtaSectionProps {
  onBuildServer: () => void;
}

export const BottomCtaSection: React.FC<BottomCtaSectionProps> = ({ onBuildServer }) => {
  return (
    <section className="overflow-x-clip bg-[#070A16] py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <ParallaxReveal direction="up" distance={48}>
          <div className="nuvem-bottom-cta px-6 py-16 text-center sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-[580px] font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
              Pare de complicar a gestão da sua empresa.
            </h2>
            <p className="mt-4 text-[15px] text-slate-300/85">
              Tenha seu servidor pronto em minutos e foque no que realmente importa.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onBuildServer}
                className="nuvem-btn nuvem-btn-solid inline-flex cursor-pointer items-center rounded-[30px] bg-[#B5FF7B] px-7 py-3.5 text-[14px] font-semibold text-[#0A1128] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B]"
              >
                <span>Monte seu servidor agora!</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </ParallaxReveal>
      </div>
    </section>
  );
};
