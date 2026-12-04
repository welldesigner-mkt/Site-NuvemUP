import React from 'react';
import { ArrowRight, DollarSign, Laptop, Network } from 'lucide-react';
import { ParallaxReveal } from './ParallaxReveal';

interface WhyNuvemUpSectionProps {
  onMigrateClick: () => void;
}

export const WhyNuvemUpSection: React.FC<WhyNuvemUpSectionProps> = ({ onMigrateClick }) => {
  return (
    <section id="por-que" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* Centered Section Headline (page#5: y: 80->0, opacity, blur) */}
        <ParallaxReveal direction="up">
          <h2 className="text-center font-display text-[32px] leading-[1.15] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] text-balance">
            <span className="block font-light text-white">Evolua sua infraestrutura</span>
            <span className="block font-bold text-[#B5FF7B]">e escale seus resultados</span>
          </h2>
        </ParallaxReveal>

        {/* Bento Row 1 */}
        <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* page#6 & page#7: x: -600->0, opacity, blur */}
          <ParallaxReveal direction="left" distance={180} className="lg:col-span-5 pr-2">
            <h3 className="font-display text-[28px] font-bold leading-[1.18] text-white sm:text-[36px] text-balance">
              Por que sua empresa exige um{' '}
              <span className="text-[#B5FF7B]">servidor inteligente?</span>
            </h3>
            <p className="mt-4 max-w-[420px] text-[15px] leading-[1.6] text-slate-300/85">
              Nós pulverizamos a complexidade. Uma arquitetura limpa, potente e blindada, feita
              exclusivamente para acelerar os negócios brasileiros.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onMigrateClick}
                className="nuvem-btn inline-flex cursor-pointer items-center rounded-full border border-[#A3F754] bg-transparent px-6 py-2.5 text-[14px] font-semibold uppercase tracking-[0.05em] text-[#A3F754] hover:bg-[#A3F754] hover:text-[#070A16] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3F754]"
              >
                <span>QUERO MIGRAR AGORA</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </ParallaxReveal>

          {/* Card 01 (page#8: x: 600->0, scale: 0.5->1, opacity) */}
          <ParallaxReveal direction="right" scaleFrom={0.68} distance={200} className="lg:col-span-7">
            <article className="nuvem-bento-card nuvem-bento-card-cyan relative flex min-h-[260px] flex-col justify-center overflow-hidden p-8 sm:p-10">
              <span
                aria-hidden="true"
                className="nuvem-bento-num pointer-events-none absolute select-none font-display font-extrabold"
              >
                01
              </span>
              <div className="relative z-10">
                <div className="nuvem-bento-icon flex items-center justify-center rounded-xl bg-[#00E5FF] text-[#0A1128] shadow-[0_6px_20px_rgba(0,229,255,0.22)]">
                  <DollarSign strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h4 className="mt-5 font-display text-[24px] font-bold text-white sm:text-[30px]">
                  Adeus faturamento em dólar
                </h4>
                <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.6] text-[#90A1B9]">
                  O fim das surpresas no cartão corporativo. Seu servidor tem tecnologia de ponta
                  global, operado e faturado em Reais. Assuma o controle do seu orçamento sem
                  oscilações cambiais cruéis.
                </p>
              </div>
            </article>
          </ParallaxReveal>
        </div>

        {/* Bento Row 2 */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 02 (page#9: x: -600->0, scale: 0.5->1, opacity) */}
          <ParallaxReveal direction="left" scaleFrom={0.68} distance={200} className="lg:col-span-7">
            <article className="nuvem-bento-card nuvem-bento-card-lime relative flex h-full min-h-[260px] flex-col justify-center overflow-hidden p-8 sm:p-10">
              <span
                aria-hidden="true"
                className="nuvem-bento-num pointer-events-none absolute select-none font-display font-extrabold"
              >
                02
              </span>
              <div className="relative z-10">
                <div className="nuvem-bento-icon flex items-center justify-center rounded-xl bg-[#00E5FF] text-[#0A1128] shadow-[0_6px_20px_rgba(0,229,255,0.22)]">
                  <Laptop strokeWidth={2} aria-hidden="true" />
                </div>
                <h4 className="mt-5 font-display text-[24px] font-bold text-white sm:text-[30px]">
                  Zero Dependência de TI
                </h4>
                <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.6] text-[#90A1B9]">
                  Uma interface desenhada para gestores, não programadores. Adicione usuários, mude
                  permissões e gerencie tudo em uma tela fluida. A verdadeira independência
                  tecnológica.
                </p>
              </div>
            </article>
          </ParallaxReveal>

          {/* Card 03 (page#10: x: 600->0, scale: 0.5->1, opacity) */}
          <ParallaxReveal direction="right" scaleFrom={0.68} distance={200} className="lg:col-span-5">
            <article className="nuvem-bento-card nuvem-bento-card-cyan relative flex h-full min-h-[260px] flex-col justify-center overflow-hidden p-8 sm:p-10">
              <span
                aria-hidden="true"
                className="nuvem-bento-num pointer-events-none absolute select-none font-display font-extrabold"
              >
                03
              </span>
              <div className="relative z-10">
                <div className="nuvem-bento-icon flex items-center justify-center rounded-xl bg-[#00E5FF] text-[#0A1128] shadow-[0_6px_20px_rgba(0,229,255,0.22)]">
                  <Network strokeWidth={2} aria-hidden="true" />
                </div>
                <h4 className="mt-5 font-display text-[24px] font-bold leading-[1.2] text-white sm:text-[30px]">
                  Poder para Múltiplos ERPs
                </h4>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#90A1B9]">
                  Nuvens genéricas travam com bancos de dados complexos. A NuvemUp foi forjada do
                  zero para hospedar seu ERP e sistemas locais com latência ultrabaixa e fôlego
                  inesgotável.
                </p>
              </div>
            </article>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
