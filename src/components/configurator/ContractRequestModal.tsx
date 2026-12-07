import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  CartMachineItem,
  ConfiguratorState,
  DbType,
  formatBRL,
} from '../../data/serverConfigurator';
import { validateEmail } from '../../data/nuvemupContent';

interface ContractRequestModalProps {
  open: boolean;
  config: ConfiguratorState;
  serverLabel: string;
  total: number;
  cart: CartMachineItem[];
  cartTotal: number;
  dbDisplayMap: Record<DbType, string>;
  onClose: () => void;
}

const CONTRACT_INPUT_CLASS =
  'h-10 w-full rounded-xl border border-white/10 bg-[#121D42] px-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#B5FF7B] focus:outline-none sm:text-sm';

export const ContractRequestModal: React.FC<ContractRequestModalProps> = ({
  open,
  config,
  serverLabel,
  total,
  cart,
  cartTotal,
  dbDisplayMap,
  onClose,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contractError, setContractError] = useState<string | null>(null);
  const [contractSubmitted, setContractSubmitted] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setContractSubmitted(false);
    setContractError(null);
    onClose();
  };

  const handleContractSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setContractError('Informe o seu nome completo.');
      return;
    }
    if (!validateEmail(contactEmail)) {
      setContractError('Informe um endereço de e-mail válido.');
      return;
    }
    if (contactPhone.trim().length < 8) {
      setContractError('Informe um telefone ou WhatsApp válido para contato.');
      return;
    }
    setContractError(null);
    setContractSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contract-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-[560px] rounded-[20px] border border-white/12 bg-[#0A1128] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          autoFocus
          onClick={handleClose}
          aria-label="Fechar solicitação de contratação"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-[#90A1B9] hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2 id="contract-modal-title" className="font-display text-lg font-extrabold text-white">
          Contratar Servidor <span className="text-[#B5FF7B]">Personalizado</span>
        </h2>
        <p className="mt-1 text-sm text-[#90A1B9]">
          Resumo da infraestrutura selecionada — investimento fixo em Reais.
        </p>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#121D42]/60 p-4 text-sm text-slate-200">
          {cart.length > 0 ? (
            <div className="space-y-1.5">
              {cart.map((m) => (
                <div key={m.id} className="flex justify-between gap-2">
                  <span>
                    {m.vmName} ({m.descTech}, {m.descOs})
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-[#B5FF7B]">
                    {formatBRL(m.totalCost)}/mês
                  </span>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-white/10 pt-2 font-bold text-white">
                <span>Total ({cart.length} máquinas)</span>
                <span className="tabular-nums text-[#B5FF7B]">{formatBRL(cartTotal)}/mês</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {serverLabel} • {config.ssd}GB SSD • {config.users} Usuário(s) •{' '}
                {config.os === 'linux' ? 'Linux' : 'Windows'} ({dbDisplayMap[config.db]})
              </span>
              <span className="font-bold tabular-nums text-[#B5FF7B]">
                {formatBRL(total)}/mês
              </span>
            </div>
          )}
        </div>

        {contractSubmitted ? (
          <div
            role="status"
            className="mt-5 rounded-xl border border-[#B5FF7B]/40 bg-[#B5FF7B]/10 p-4 text-sm text-[#B5FF7B]"
          >
            <p className="font-bold">Solicitação recebida com sucesso!</p>
            <p className="mt-1 text-sm text-slate-200">
              Nossa equipe entrará em contato com {contactName.trim()} pelo e-mail{' '}
              {contactEmail.trim()} para finalizar o provisionamento em minutos.
            </p>
          </div>
        ) : (
          <form onSubmit={handleContractSubmit} noValidate className="mt-5 space-y-3">
            <div>
              <label htmlFor="contract-name" className="mb-1 block text-sm text-[#90A1B9]">
                Nome completo
              </label>
              <input
                id="contract-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Seu nome"
                className={CONTRACT_INPUT_CLASS}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contract-email" className="mb-1 block text-sm text-[#90A1B9]">
                  E-mail corporativo
                </label>
                <input
                  id="contract-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="voce@empresa.com.br"
                  className={CONTRACT_INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="contract-phone" className="mb-1 block text-sm text-[#90A1B9]">
                  WhatsApp / Telefone
                </label>
                <input
                  id="contract-phone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className={CONTRACT_INPUT_CLASS}
                />
              </div>
            </div>
            <div>
              <label htmlFor="contract-company" className="mb-1 block text-sm text-[#90A1B9]">
                Empresa (opcional)
              </label>
              <input
                id="contract-company"
                type="text"
                value={contactCompany}
                onChange={(e) => setContactCompany(e.target.value)}
                placeholder="Nome da empresa"
                className={CONTRACT_INPUT_CLASS}
              />
            </div>

            {contractError && (
              <p role="alert" className="text-sm text-rose-400">
                {contractError}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-full bg-[#B5FF7B] py-3 text-sm font-semibold text-[#070A16] transition-colors hover:bg-[#A3F754] active:scale-[0.96]"
            >
              Confirmar contratação
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
