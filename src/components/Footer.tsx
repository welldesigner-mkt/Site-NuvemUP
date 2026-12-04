import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { NuvemUpLogo } from './NuvemUpLogo';

interface FooterProps {
  onNavigateLogin: () => void;
  onOpenConfigurator: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/nuvemup.br/',
    Icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/nuvemup.br',
    Icon: Facebook,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/nuvemupbr/',
    Icon: Linkedin,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@NuvemUpBR',
    Icon: Youtube,
  },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigateLogin,
  onOpenConfigurator,
}) => {
  return (
    <footer className="bg-[#0A1128] py-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start">
          {/* Column 1: Logo + Tagline */}
          <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <NuvemUpLogo className="h-8 w-auto" />
            </div>
            <p className="mx-auto mt-5 max-w-[330px] text-[14px] leading-[1.6] text-[rgba(222,236,255,0.62)] md:mx-0">
              Seu servidor na nuvem, pronto para usar. Sem complicação, sem necessidade de equipe de
              TI e sem surpresas na conta.
            </p>
          </div>

          {/* Column 2: Atalhos Rápidos (visible on md+, matching uk-visible@m) */}
          <div className="hidden md:block">
            <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.12em] text-white">
              ATALHOS RÁPIDOS
            </h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={onOpenConfigurator}
                  className="cursor-pointer text-[rgba(222,236,255,0.55)] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
                >
                  Monte o seu servidor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateLogin}
                  className="cursor-pointer text-[rgba(222,236,255,0.55)] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
                >
                  Faça login no NuvemUP
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Redes Sociais + 0800 Phone */}
          <div className="text-center md:text-right">
            <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.12em] text-white">
              REDES SOCIAIS
            </h3>
            <ul className="mt-5 inline-flex items-center justify-center gap-2.5 md:justify-end">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#B7B7B7] text-[#0A1128] shadow-[2px_15px_50px_0_rgba(9,13,22,0.62)] transition-all duration-150 hover:bg-[#272A3B] hover:text-[#B5FF7B] hover:shadow-[2px_6px_15px_0_rgba(9,13,22,0.62)] active:bg-[#B5FF7B] active:text-[#060A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <a
                href="tel:08007041418"
                className="text-[15px] text-[rgba(222,236,255,0.55)] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
              >
                0800 704 1418
              </a>
            </div>
          </div>
        </div>

        {/* 3px Horizontal Gradient Divider (#footer#1) */}
        <hr
          className="mt-14 h-[3px] w-full border-0"
          style={{
            background:
              'linear-gradient(90deg, #0A1128 0%, #00E5FF 25%, #B5FF7B 50%, #F8F9FA 75%, #4361EE 100%)',
          }}
        />

        {/* Centered Copyright (#footer#2) */}
        <div className="mx-auto mt-8 max-w-[580px] text-center text-[14px] leading-[1.6] text-[rgba(222,236,255,0.55)]">
          © 2026{' '}
          <a
            href="https://www.alterdata.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00E5FF] transition-colors duration-150 hover:text-[#B5FF7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B]"
          >
            Grupo Alterdata
          </a>{' '}
          - Todos os direitos reservados. ALTERDATA TECNOLOGIA EM INFORMÁTICA LTDA - CNPJ
          36.462.778/0001-60
        </div>
      </div>
    </footer>
  );
};
