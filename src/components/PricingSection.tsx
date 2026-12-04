import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PRICING_PLANS, PricingPlan } from '../data/nuvemupContent';
import { ParallaxReveal } from './ParallaxReveal';

interface PricingSectionProps {
  onProceedToLogin: () => void;
  onOpenConfigurator: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onProceedToLogin,
  onOpenConfigurator,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  return (
    <section id="planos" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* page#24: y: 80->0, opacity, blur */}
        <ParallaxReveal direction="up">
          <div className="text-center">
            <h2 className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
              Escolha o plano ideal para o seu momento
            </h2>
            <p className="mt-3 text-[15px] text-slate-400">
              Preço fixo em Reais. Sem surpresas no fim do mês.
            </p>
          </div>
        </ParallaxReveal>

        {/* page#25: slides in from right */}
        <ParallaxReveal direction="pricing" distance={240}>
          <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => {
              const isPopular = Boolean(plan.popular);
              const isSelected = selectedPlan?.id === plan.id;

              return (
                <div key={plan.id} className="nuvem-pricing-item h-full">
                  <article
                    className={`nuvem-pricing-card relative flex h-full flex-col rounded-[32px] p-8 backdrop-blur-[6px] ${
                      isPopular
                        ? 'border-[3px] border-[#B5FF7B] bg-[#0A1128]'
                        : 'border border-white/10 bg-white/5'
                    } ${isSelected ? 'ring-2 ring-[#00E5FF]' : ''}`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="inline-block whitespace-nowrap rounded-full bg-[#B5FF7B] px-3.5 py-1.5 text-[14px] font-extrabold uppercase tracking-[1.2px] text-[#0A1128]">
                          MAIS POPULAR
                        </span>
                      </div>
                    )}

                    <div>
                      <h3 className="font-display text-[22px] font-bold text-white">{plan.name}</h3>
                      <p className="mt-1 text-[14px] text-[#90A1B9]">{plan.subtitle}</p>
                    </div>

                    <div className="mt-6 flex items-baseline gap-1.5 font-display tabular-nums">
                      {plan.pricePrefix ? (
                        <>
                          <span className="text-[14px] font-medium text-slate-300">
                            {plan.pricePrefix}
                          </span>
                          <span className="text-[38px] font-bold leading-none tracking-tight text-white">
                            {plan.priceValue}
                          </span>
                          <span className="text-[14px] font-medium text-slate-300">
                            {plan.priceSuffix}
                          </span>
                        </>
                      ) : (
                        <span className="text-[32px] font-bold leading-none tracking-tight text-white">
                          {plan.priceValue}
                        </span>
                      )}
                    </div>

                    <ul className="mt-7 flex-1 space-y-3.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5 text-[14px] text-slate-300">
                          <CheckCircle2
                            className="h-[16px] w-[16px] shrink-0 text-[#B5FF7B]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => {
                          if (plan.id === 'personalizado') {
                            onOpenConfigurator();
                          } else {
                            setSelectedPlan(plan);
                          }
                        }}
                        className={`inline-flex w-full cursor-pointer items-center justify-center rounded-[30px] py-3 text-[14px] font-semibold transition-shadow duration-500 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B] ${
                          isPopular
                            ? 'bg-[#B5FF7B] text-[#0A1128] hover:shadow-[0_6px_14px_0_rgba(181,255,123,0.35)]'
                            : 'bg-[#2b2e3a] text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.10),0_4px_6px_-4px_rgba(0,0,0,0.10)] hover:bg-[#343846]'
                        }`}
                      >
                        <span>{plan.ctaLabel}</span>
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </ParallaxReveal>

        {selectedPlan && (
          <div
            role="status"
            className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#A3F754]/50 bg-[#0D142B] px-6 py-4 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-semibold text-white">
                Plano selecionado: <span className="text-[#A3F754]">{selectedPlan.name}</span>
                {selectedPlan.pricePrefix
                  ? ` (${selectedPlan.pricePrefix} ${selectedPlan.priceValue}${selectedPlan.priceSuffix})`
                  : ' (Configuração personalizada)'}
              </p>
              <p className="mt-0.5 text-sm text-slate-300">
                Acesse sua conta ou conclua o provisionamento do servidor sem burocracia.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onProceedToLogin}
                className="cursor-pointer rounded-lg bg-[#A3F754] px-4 py-2 text-sm font-semibold text-[#070A16] transition-colors hover:bg-[#B4FF6B]"
              >
                Acessar Portal do Cliente
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Fechar resumo do plano"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
