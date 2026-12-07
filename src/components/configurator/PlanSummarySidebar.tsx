import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Lock, Plus, Share2, Trash2 } from 'lucide-react';
import {
  CartMachineItem,
  ConfiguratorState,
  DbType,
  SERVIDOR_LIST,
  ServerPreset,
  formatBRL,
} from '../../data/serverConfigurator';

interface PlanSummarySidebarProps {
  totalSectionRef: React.RefObject<HTMLElement | null>;
  config: ConfiguratorState;
  serverLabel: string;
  intPart: string;
  decPart: string;
  cart: CartMachineItem[];
  cartTotal: number;
  dbDisplayMap: Record<DbType, string>;
  onSelectPreset: (preset: ServerPreset) => void;
  onOpenContract: () => void;
  onAddToCart: () => void;
  onRemoveFromCart: (id: number) => void;
  onOpenShare: () => void;
}

export const PlanSummarySidebar: React.FC<PlanSummarySidebarProps> = ({
  totalSectionRef,
  config,
  serverLabel,
  intPart,
  decPart,
  cart,
  cartTotal,
  dbDisplayMap,
  onSelectPreset,
  onOpenContract,
  onAddToCart,
  onRemoveFromCart,
  onOpenShare,
}) => {
  const [presetOpen, setPresetOpen] = useState(false);
  const presetWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (presetWrapperRef.current && !presetWrapperRef.current.contains(e.target as Node)) {
        setPresetOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPresetOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <aside
      ref={totalSectionRef}
      id="section-total"
      className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6 lg:sticky lg:top-20 lg:col-span-4"
    >
      <h2 className="mb-2.5 font-display text-[17px] font-extrabold text-white sm:text-[18px]">
        Total do Plano
      </h2>

      <div ref={presetWrapperRef} className="relative mb-3">
        <button
          type="button"
          onClick={() => setPresetOpen((prev) => !prev)}
          aria-expanded={presetOpen}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B5FF7B]/10 px-3 py-2 text-[14px] font-bold text-[#B5FF7B] transition-colors hover:bg-[#B5FF7B]/18"
        >
          <span className="truncate">{serverLabel}</span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
              presetOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {presetOpen && (
          <div className="absolute top-full right-0 left-0 z-30 mt-1 max-h-[280px] overflow-y-auto rounded-xl border border-white/12 bg-[#0A1128] shadow-2xl">
            {SERVIDOR_LIST.map((srv) => {
              const osLabel = srv.os === 'linux' ? 'Linux' : 'Windows';
              const dbLabel = srv.db === 'standard' ? ' + SQL Server' : '';
              return (
                <button
                  key={srv.num}
                  type="button"
                  onClick={() => {
                    onSelectPreset(srv);
                    setPresetOpen(false);
                  }}
                  className="w-full cursor-pointer border-b border-white/5 px-3.5 py-2.5 text-left text-[14px] text-[#90A1B9] transition-colors last:border-b-0 hover:bg-[#B5FF7B]/10 hover:text-[#B5FF7B]"
                >
                  <div className="font-bold text-white">Servidor {srv.num}</div>
                  <div className="mt-0.5 text-[14px] text-[#62748E]">
                    {srv.vcpu} vCPU | {srv.ram}GB RAM | {osLabel}
                    {dbLabel}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="divide-y divide-white/5 text-[14px]">
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">Processamento</span>
          <span className="font-semibold tabular-nums text-white">{config.cpu} vCPU</span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">Memória RAM</span>
          <span className="font-semibold tabular-nums text-white">{config.ram} GB</span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">SSD NVMe</span>
          <span className="font-semibold tabular-nums text-white">{config.ssd} GB</span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">Acessos</span>
          <span className="font-semibold tabular-nums text-white">
            {config.users} {config.users > 1 ? 'Usuários' : 'Usuário'}
          </span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">Sistema</span>
          <span className="font-semibold text-white">
            {config.os === 'linux' ? 'Linux' : 'Windows'}
          </span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[#62748E]">Banco de Dados</span>
          <span className="font-semibold text-white">{dbDisplayMap[config.db]}</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {['ISO 27001', 'Antivírus', 'Firewall', 'Backup'].map((badge) => (
          <span
            key={badge}
            className="inline-flex items-center gap-1 rounded-full bg-[#B5FF7B]/10 px-2.5 py-0.5 text-[14px] font-semibold text-[#B5FF7B]"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {badge}
          </span>
        ))}
      </div>

      <hr className="my-3.5 border-white/10" />

      <div className="my-3 text-center">
        <div className="text-[14px] font-extrabold uppercase tracking-[0.08em] text-[#62748E]">
          INVESTIMENTO ESTIMADO
        </div>
        <div className="mt-1 flex items-end justify-center gap-1.5 tabular-nums">
          <span className="pb-1 text-[15px] font-extrabold text-[#62748E]">R$</span>
          <span className="font-display text-[36px] font-extrabold leading-none text-white sm:text-[40px]">
            {intPart}
          </span>
          <div className="pb-0.5 text-left">
            <span className="text-[15px] font-extrabold text-white">{decPart}</span>
            <div className="text-[14px] text-[#62748E]">/mês</div>
          </div>
        </div>
        <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-2xl border border-[#B5FF7B]/20 bg-[#B5FF7B]/10 px-3.5 py-1.5 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[#B5FF7B]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PREÇO FIXO EM REAIS</span>
        </div>
      </div>

      {cart.length === 0 && (
        <div className="mt-3.5">
          <button
            type="button"
            onClick={onOpenContract}
            className="w-full cursor-pointer rounded-full border border-[#B5FF7B] bg-[#B5FF7B] py-2.5 text-[14px] font-semibold text-[#070A16] transition-colors hover:bg-[#A3F754] active:scale-[0.96]"
          >
            Contratar agora
          </button>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[14px] font-bold tracking-[0.04em] text-[#62748E]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>SEGURANÇA ISO 27001</span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onAddToCart}
        className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 text-[14px] font-medium text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Adicionar Máquina</span>
      </button>

      <button
        type="button"
        onClick={onOpenShare}
        className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 text-[14px] font-medium text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
        <span>Compartilhar cálculo</span>
      </button>

      {cart.length > 0 && (
        <div className="mt-4">
          <hr className="my-4 border-white/10" />
          <div className="mb-2 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[#62748E]">
            Máquinas no Carrinho ({cart.length})
          </div>
          <div className="max-h-[28vh] space-y-2 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.id}
                className="relative rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <button
                  type="button"
                  onClick={() => onRemoveFromCart(item.id)}
                  aria-label={`Remover ${item.vmName}`}
                  className="absolute top-2.5 right-2.5 cursor-pointer rounded p-1 text-[#62748E] transition-colors hover:bg-white/10 hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <div className="pr-6 text-sm font-extrabold text-white">{item.vmName}</div>
                <div className="mt-1 text-[14px] leading-relaxed text-[#90A1B9]">
                  {item.descTech}
                  <br />
                  {item.descOs}
                  <br />
                  {item.descAccess}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
                  <span className="text-[14px] text-[#62748E]">Mensal</span>
                  <span className="text-sm font-extrabold tabular-nums text-[#B5FF7B]">
                    {formatBRL(item.totalCost)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <hr className="my-4 border-white/10" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#62748E]">Total Carrinho</span>
            <span className="text-base font-extrabold tabular-nums text-[#B5FF7B]">
              {formatBRL(cartTotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenContract}
            className="mt-3 w-full cursor-pointer rounded-full border border-[#B5FF7B] bg-[#B5FF7B] py-3 text-[14px] font-semibold text-[#070A16] transition-colors hover:bg-[#A3F754] active:scale-[0.96]"
          >
            Contratar agora
          </button>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[14px] font-bold tracking-[0.04em] text-[#62748E]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>SEGURANÇA ISO 27001</span>
          </div>
        </div>
      )}
    </aside>
  );
};
