import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { NuvemUpLogo } from './NuvemUpLogo';

interface NavbarProps {
  activeSection: string;
  onNavigateLogin: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Por que NuvemUP?', target: 'por-que' },
  { label: 'Benefícios', target: 'beneficios' },
  { label: 'Planos', target: 'planos' },
  { label: 'Integrações', target: 'integracoes' },
  { label: 'FAQ', target: 'faq' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateLogin,
  onScrollToSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onScrollToSection(target);
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative flex items-center justify-between gap-6 overflow-hidden rounded-full border border-white/12 bg-[#0A1128]/60 px-6 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
            aria-label="NuvemUP — Voltar ao topo"
          >
            <NuvemUpLogo className="h-7 w-auto sm:h-8" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex xl:gap-10" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 text-[15px] font-semibold tracking-[0.5px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B] ${
                    isActive
                      ? 'text-white'
                      : 'text-[rgba(222,236,255,0.72)] hover:text-[#B5FF7B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onNavigateLogin}
              className="cursor-pointer whitespace-nowrap shrink-0 text-[15px] font-semibold tracking-[0.5px] text-[rgba(222,236,255,0.72)] transition-colors duration-150 hover:text-[#B5FF7B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
            >
              Login
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('planos')}
              className="nuvem-btn hidden cursor-pointer items-center whitespace-nowrap rounded-full border border-[#B5FF7B] bg-transparent px-6 py-2 text-[14px] font-semibold text-[#B5FF7B] hover:bg-[#B5FF7B] hover:text-[#060A17] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B] sm:inline-flex"
            >
              <span>Contrate agora!</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-[#A3F754] hover:text-[#A3F754] lg:hidden"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/15 bg-[#090D20]/95 p-4 shadow-2xl backdrop-blur-lg lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-white/5 hover:text-[#A3F754]"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateLogin();
                }}
                className="w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-white/5 hover:text-[#A3F754]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('planos')}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#A3F754] px-5 py-2.5 text-center text-sm font-semibold text-[#070A16] transition-colors hover:bg-[#B4FF6B]"
              >
                Contrate agora!
              </button>
            </nav>
          </div>
        )}
      </div>
    </motion.header>
  );
};
