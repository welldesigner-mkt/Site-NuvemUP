import React from 'react';
import { ParallaxReveal } from './ParallaxReveal';

const ERP_PARTNERS = [
  {
    id: 'contmatic',
    name: 'Contmatic Phoenix',
    src: '/assets/aistudio/contmatic_35565307.png',
    width: 135,
    height: 37,
  },
  {
    id: 'nasajon',
    name: 'NASAJON',
    src: '/assets/aistudio/nasajon_2e8c89b8.png',
    width: 135,
    height: 18,
  },
  {
    id: 'sankhya',
    name: 'Sankhya',
    src: '/assets/aistudio/sankhya_4aaec355.png',
    width: 135,
    height: 31,
  },
  {
    id: 'sap',
    name: 'SAP',
    src: '/assets/aistudio/sap_387d8da8.png',
    width: 95,
    height: 47,
  },
  {
    id: 'senior',
    name: 'Senior',
    src: '/assets/aistudio/senior_da50c293.png',
    width: 135,
    height: 44,
  },
  {
    id: 'dominio',
    name: 'Domínio — Thomson Reuters',
    src: '/assets/aistudio/dom_nio_e3779ab9.png',
    width: 133,
    height: 45,
  },
  {
    id: 'totvs',
    name: 'TOTVS',
    src: '/assets/aistudio/totvs_6fb473f1.png',
    width: 135,
    height: 39,
  },
  {
    id: 'alterdata',
    name: 'Alterdata',
    src: '/assets/aistudio/alterdata_ae311431.png',
    width: 133,
    height: 25,
  },
];

export const IntegrationsSection: React.FC = () => {
  return (
    <section id="integracoes" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 text-center lg:px-8">
        <ParallaxReveal direction="up">
          <h2 className="font-display text-[32px] leading-[1.15] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] text-balance">
            <span className="block font-light text-white">Integrado com os principais</span>
            <span className="block font-bold text-[#B5FF7B]">sistemas do mercado</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-[1.6] text-slate-300/85 text-pretty">
            O NuvemUp é otimizado para rodar qualquer software Windows ou Linux com performance
            nativa. Sua equipe continua usando o que já conhece, só que muito mais rápido.
          </p>
        </ParallaxReveal>

        {/* Monochrome faded-edge ERP partner strip */}
        <div
          className="relative mt-14 overflow-hidden py-4"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          }}
        >
          <div className="flex w-max items-center gap-14 animate-marquee">
            {[...ERP_PARTNERS, ...ERP_PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.id}-${idx}`}
                className="flex shrink-0 items-center opacity-85 transition-opacity duration-300 hover:opacity-100"
                title={partner.name}
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  decoding="async"
                  className="block h-auto max-h-11 w-auto object-contain select-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
