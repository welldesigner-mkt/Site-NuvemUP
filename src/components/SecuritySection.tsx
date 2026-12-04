import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/nuvemupContent';
import { ParallaxReveal } from './ParallaxReveal';

export const SecuritySection: React.FC = () => {
  return (
    <section id="seguranca" className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy (page#21: x: -600->0, opacity, blur) */}
          <ParallaxReveal direction="left" distance={180} className="lg:col-span-5">
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
              Segurança de Nível Internacional ISO 27001
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-slate-300/85">
              A simplicidade não significa abrir mão da robustez. Nossa operação possui a
              prestigiada certificação internacional ISO 27001, a garantia máxima de que seus
              dados estarão blindados conosco.
            </p>
          </ParallaxReveal>

          {/* Right Olive-Green Gradient Certifications Card (page#22: x: 600->0, opacity) */}
          <ParallaxReveal direction="right" distance={180} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#2C3E21] via-[#17211B] to-[#0A111D] p-7 sm:p-9">
              <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-[18px] w-[18px] shrink-0 text-[#A3F754]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] font-normal text-slate-100">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
