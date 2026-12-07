import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Cpu,
  Database,
  HardDrive,
  MemoryStick,
  Monitor,
  Users,
  X,
} from 'lucide-react';
import {
  CPU_VALUES,
  CartMachineItem,
  ConfiguratorState,
  DbType,
  INITIAL_CONFIGURATOR_STATE,
  OsType,
  RAM_VALUES,
  SSD_MAX,
  SSD_MIN,
  SSD_STEP,
  ServerPreset,
  USERS_MAX,
  USERS_MIN,
  USERS_STEP,
  calculateServerPrice,
  describeServerConfig,
  formatBRL,
  getServidorName,
  matchPlan,
  splitPriceParts,
  syncCpuAndRam,
} from '../data/serverConfigurator';
import { ResourceSliderCard } from './configurator/ResourceSliderCard';
import { PlanSummarySidebar } from './configurator/PlanSummarySidebar';
import { ShareEstimateModal } from './configurator/ShareEstimateModal';
import { ContractRequestModal } from './configurator/ContractRequestModal';

interface ServerConfiguratorViewProps {
  onBackToPlans: () => void;
}

const DB_DISPLAY_MAP: Record<DbType, string> = {
  none: 'Nenhum',
  express: 'SQL Express',
  standard: 'SQL Standard',
  postgres: 'PostgreSQL',
};

function parseInitialConfigFromUrl(): {
  config: ConfiguratorState;
  cart: CartMachineItem[];
} {
  if (typeof window === 'undefined') {
    return { config: INITIAL_CONFIGURATOR_STATE, cart: [] };
  }
  const urlParams = new URLSearchParams(window.location.search);
  const calcRaw = urlParams.get('calc');
  if (!calcRaw) {
    return { config: INITIAL_CONFIGURATOR_STATE, cart: [] };
  }
  const params = new URLSearchParams(calcRaw);
  const cpuVal = Number.parseInt(params.get('cpu') ?? '', 10);
  const ramVal = Number.parseInt(params.get('ram') ?? '', 10);
  const ssdVal = Number.parseInt(params.get('ssd') ?? '', 10);
  const usersVal = Number.parseInt(params.get('users') ?? '', 10);
  const osParam = params.get('os');
  const dbParam = params.get('db');
  const cartParam = params.get('cart');

  const cpu = CPU_VALUES.includes(cpuVal as (typeof CPU_VALUES)[number])
    ? cpuVal
    : INITIAL_CONFIGURATOR_STATE.cpu;
  const ram = RAM_VALUES.includes(ramVal as (typeof RAM_VALUES)[number])
    ? ramVal
    : INITIAL_CONFIGURATOR_STATE.ram;
  const ssd = Number.isFinite(ssdVal)
    ? Math.min(Math.max(ssdVal, SSD_MIN), SSD_MAX)
    : INITIAL_CONFIGURATOR_STATE.ssd;
  const users = Number.isFinite(usersVal)
    ? Math.min(Math.max(usersVal, USERS_MIN), USERS_MAX)
    : INITIAL_CONFIGURATOR_STATE.users;
  const os: OsType = osParam === 'windows' ? 'windows' : 'linux';
  const db: DbType =
    dbParam === 'express' || dbParam === 'standard' || dbParam === 'postgres' ? dbParam : 'none';

  const plan = matchPlan(cpu, ram);
  const resolvedDb: DbType = db === 'standard' && plan.sql === null ? 'none' : db;

  let cart: CartMachineItem[] = [];
  if (cartParam) {
    try {
      const parsed = JSON.parse(cartParam);
      if (Array.isArray(parsed)) {
        cart = parsed
          .map((row, idx): CartMachineItem | null => {
            if (typeof row !== 'string') return null;
            const parts = row.split('|');
            if (parts.length < 5) return null;
            const totalCost = Number.parseFloat(parts[4]);
            if (!Number.isFinite(totalCost)) return null;
            return {
              id: idx + 1,
              vmName: parts[0],
              descTech: parts[1],
              descOs: parts[2],
              descAccess: parts[3],
              totalCost,
            };
          })
          .filter((item): item is CartMachineItem => item !== null);
      }
    } catch {
      cart = [];
    }
  }

  return {
    config: { cpu, ram, ssd, users, os, db: resolvedDb },
    cart,
  };
}

export const ServerConfiguratorView: React.FC<ServerConfiguratorViewProps> = ({
  onBackToPlans,
}) => {
  const initialData = useMemo(() => parseInitialConfigFromUrl(), []);
  const [config, setConfig] = useState<ConfiguratorState>(initialData.config);
  const [cart, setCart] = useState<CartMachineItem[]>(initialData.cart);
  const nextCartIdRef = useRef(initialData.cart.length + 1);

  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [contractModalOpen, setContractModalOpen] = useState(false);

  const totalSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShareModalOpen(false);
        setContractModalOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const plan = useMemo(() => matchPlan(config.cpu, config.ram), [config.cpu, config.ram]);
  const total = useMemo(() => calculateServerPrice(config), [config]);
  const { intPart, decPart } = useMemo(() => splitPriceParts(total), [total]);
  const serverLabel = useMemo(
    () => `${getServidorName(plan, config.os, config.db)} - ${plan.vcpu} vCPU / ${plan.ram}GB RAM`,
    [plan, config.os, config.db]
  );

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.totalCost, 0), [cart]);

  const cpuIndex = useMemo(() => {
    const idx = CPU_VALUES.indexOf(config.cpu as (typeof CPU_VALUES)[number]);
    return idx >= 0 ? idx : 0;
  }, [config.cpu]);

  const ramIndex = useMemo(() => {
    const idx = RAM_VALUES.indexOf(config.ram as (typeof RAM_VALUES)[number]);
    return idx >= 0 ? idx : 0;
  }, [config.ram]);

  const applyResourceChange = (changed: 'cpu' | 'ram', nextVal: number) => {
    const synced = syncCpuAndRam(changed, nextVal);
    const nextPlan = matchPlan(synced.cpu, synced.ram);
    setConfig((prev) => {
      let nextDb = prev.db;
      if (prev.db === 'standard' && nextPlan.sql === null) {
        nextDb = 'none';
        setWarningMsg('SQL Server Standard não disponível para este plano (mínimo 4 vCPU).');
      } else {
        setWarningMsg(null);
      }
      return { ...prev, cpu: synced.cpu, ram: synced.ram, db: nextDb };
    });
  };

  const handleDbChange = (nextDb: DbType) => {
    if (nextDb === 'standard' && plan.sql === null) {
      setWarningMsg('SQL Server Standard não disponível para este plano (mínimo 4 vCPU).');
      setConfig((prev) => ({ ...prev, db: 'none' }));
      return;
    }
    setWarningMsg(null);
    setConfig((prev) => ({ ...prev, db: nextDb }));
  };

  const handleSelectPreset = (srv: ServerPreset) => {
    setWarningMsg(null);
    setConfig((prev) => ({
      ...prev,
      cpu: srv.vcpu,
      ram: srv.ram,
      os: srv.os,
      db: srv.db === 'standard' ? 'standard' : 'none',
    }));
  };

  const handleAddToCart = () => {
    const desc = describeServerConfig(config);
    const cost = calculateServerPrice(config);
    setCart((prev) => [
      ...prev,
      {
        id: nextCartIdRef.current++,
        ...desc,
        totalCost: cost,
      },
    ]);
  };

  const handleRemoveFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams({
      cpu: String(config.cpu),
      ram: String(config.ram),
      ssd: String(config.ssd),
      users: String(config.users),
      os: config.os,
      db: config.db,
    });
    if (cart.length > 0) {
      const cartData = cart.map(
        (c) => `${c.vmName}|${c.descTech}|${c.descOs}|${c.descAccess}|${c.totalCost}`
      );
      params.set('cart', JSON.stringify(cartData));
    }
    return `${window.location.origin}/?view=configurador&calc=${encodeURIComponent(params.toString())}`;
  }, [config, cart]);

  const shareSummaryText = useMemo(() => {
    const servidorName = getServidorName(plan, config.os, config.db);
    const displayTotal = cart.length > 0 ? cartTotal : total;
    return (
      `Meu plano NuvemUP - ${servidorName}\n` +
      `${config.cpu} vCPU | ${config.ram}GB RAM | ${config.ssd}GB SSD | ${config.users} Usuários\n` +
      (cart.length > 0 ? `${cart.length} máquina(s) no carrinho\n` : '') +
      `${formatBRL(displayTotal)}/mês`
    );
  }, [plan, config, cart.length, cartTotal, total]);

  return (
    <div className="min-h-screen bg-[#060A17] pb-28 text-white lg:pb-16">
      <div className="sticky top-0 z-40 border-b border-white/8 bg-[#060A17]/90 px-4 py-3 backdrop-blur-md sm:px-8 xl:pointer-events-none xl:border-transparent xl:bg-transparent xl:pt-6 xl:backdrop-blur-none">
        <button
          type="button"
          onClick={onBackToPlans}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B5FF7B]/60 bg-[#0A1128]/90 px-5 py-2 text-[14px] font-medium text-[#B5FF7B] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:bg-[#B5FF7B] hover:text-[#070A16] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF7B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para Planos</span>
        </button>
      </div>

      <div className="mx-auto mt-4 max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center">
          <h1 className="font-display text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[32px]">
            Plano <span className="text-[#B5FF7B]">Personalizado</span>
          </h1>
          <p className="mt-1.5 text-[14px] text-[#90A1B9] sm:text-[15px]">
            Ajuste os recursos e adicione máquinas à sua estimativa.
          </p>
        </div>

        {warningMsg && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-sm text-amber-200"
          >
            <span>{warningMsg}</span>
            <button
              type="button"
              onClick={() => setWarningMsg(null)}
              aria-label="Fechar aviso"
              className="cursor-pointer rounded-lg p-1 hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-7 lg:col-span-8">
            <ResourceSliderCard
              id="cpu"
              title="Processamento"
              subtitle="CORES VCPU DEDICADOS"
              accentColor="#B5FF7B"
              accentBg="rgba(181,255,123,0.1)"
              accentBorder="rgba(181,255,123,0.2)"
              info="Quantidade de núcleos dedicados ao seu servidor. Mais cores = mais capacidade para rodar programas ao mesmo tempo."
              icon={<Cpu className="h-5 w-5 text-[#B5FF7B]" strokeWidth={1.6} aria-hidden="true" />}
              valueLabel={`${config.cpu} Cores`}
              labels={['2', '24', '48']}
              percentage={(cpuIndex / (CPU_VALUES.length - 1)) * 100}
              min={CPU_VALUES[0]}
              max={CPU_VALUES[CPU_VALUES.length - 1]}
              valueNow={config.cpu}
              onDecrement={() => applyResourceChange('cpu', CPU_VALUES[Math.max(cpuIndex - 1, 0)])}
              onIncrement={() =>
                applyResourceChange('cpu', CPU_VALUES[Math.min(cpuIndex + 1, CPU_VALUES.length - 1)])
              }
              onPercentChange={(pct) => {
                const idx = Math.round(pct * (CPU_VALUES.length - 1));
                applyResourceChange('cpu', CPU_VALUES[idx]);
              }}
            />

            <ResourceSliderCard
              id="ram"
              title="Memória RAM"
              subtitle="MEMÓRIA ECC DDR5"
              accentColor="#4361EE"
              accentBg="rgba(67,97,238,0.12)"
              accentBorder="rgba(67,97,238,0.25)"
              info="Memória de trabalho do servidor. Quanto mais RAM, mais programas e usuários operam ao mesmo tempo sem lentidão."
              icon={
                <MemoryStick className="h-5 w-5 text-[#4361EE]" strokeWidth={1.6} aria-hidden="true" />
              }
              valueLabel={`${config.ram} GB`}
              labels={['2', '128', '512']}
              percentage={(ramIndex / (RAM_VALUES.length - 1)) * 100}
              min={RAM_VALUES[0]}
              max={RAM_VALUES[RAM_VALUES.length - 1]}
              valueNow={config.ram}
              onDecrement={() => applyResourceChange('ram', RAM_VALUES[Math.max(ramIndex - 1, 0)])}
              onIncrement={() =>
                applyResourceChange('ram', RAM_VALUES[Math.min(ramIndex + 1, RAM_VALUES.length - 1)])
              }
              onPercentChange={(pct) => {
                const idx = Math.round(pct * (RAM_VALUES.length - 1));
                applyResourceChange('ram', RAM_VALUES[idx]);
              }}
            />

            <ResourceSliderCard
              id="ssd"
              title="SSD NVMe"
              subtitle="ARMAZENAMENTO ALTA VELOCIDADE"
              accentColor="#00E5FF"
              accentBg="rgba(0,229,255,0.1)"
              accentBorder="rgba(0,229,255,0.2)"
              info="Espaço em disco ultrarrápido para seus arquivos, sistemas e bancos de dados. 60GB já inclusos no plano base."
              icon={
                <HardDrive className="h-5 w-5 text-[#00E5FF]" strokeWidth={1.6} aria-hidden="true" />
              }
              valueLabel={`${config.ssd} GB`}
              labels={['60 GB', '1 TB', '2 TB']}
              percentage={((config.ssd - SSD_MIN) / (SSD_MAX - SSD_MIN)) * 100}
              min={SSD_MIN}
              max={SSD_MAX}
              valueNow={config.ssd}
              onDecrement={() =>
                setConfig((prev) => ({
                  ...prev,
                  ssd: Math.max(prev.ssd - SSD_STEP, SSD_MIN),
                }))
              }
              onIncrement={() =>
                setConfig((prev) => ({
                  ...prev,
                  ssd: Math.min(prev.ssd + SSD_STEP, SSD_MAX),
                }))
              }
              onPercentChange={(pct) => {
                const raw = SSD_MIN + pct * (SSD_MAX - SSD_MIN);
                const stepped = Math.min(
                  Math.max(Math.round(raw / SSD_STEP) * SSD_STEP, SSD_MIN),
                  SSD_MAX
                );
                setConfig((prev) => ({ ...prev, ssd: stepped }));
              }}
            />

            <ResourceSliderCard
              id="users"
              title="Usuários"
              subtitle="CADASTRADOS"
              accentColor="#B5FF7B"
              accentBg="rgba(181,255,123,0.1)"
              accentBorder="rgba(181,255,123,0.2)"
              info="Quantidade de pessoas que podem acessar o servidor ao mesmo tempo, cada uma com sua própria sessão de trabalho."
              icon={
                <Users className="h-5 w-5 text-[#B5FF7B]" strokeWidth={1.6} aria-hidden="true" />
              }
              valueLabel={`${config.users} ${config.users > 1 ? 'Usuários' : 'Usuário'}`}
              labels={['1', '50', '99']}
              percentage={((config.users - USERS_MIN) / (USERS_MAX - USERS_MIN)) * 100}
              min={USERS_MIN}
              max={USERS_MAX}
              valueNow={config.users}
              onDecrement={() =>
                setConfig((prev) => ({
                  ...prev,
                  users: Math.max(prev.users - USERS_STEP, USERS_MIN),
                }))
              }
              onIncrement={() =>
                setConfig((prev) => ({
                  ...prev,
                  users: Math.min(prev.users + USERS_STEP, USERS_MAX),
                }))
              }
              onPercentChange={(pct) => {
                const raw = USERS_MIN + pct * (USERS_MAX - USERS_MIN);
                const stepped = Math.min(Math.max(Math.round(raw), USERS_MIN), USERS_MAX);
                setConfig((prev) => ({ ...prev, users: stepped }));
              }}
            />

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[14px] border border-white/10 bg-white/5 p-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B5FF7B]/20 bg-[#B5FF7B]/10">
                    <Monitor className="h-5 w-5 text-[#B5FF7B]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-[16px] font-extrabold text-white">
                      Sistema Operacional
                    </div>
                    <div className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#62748E]">
                      ESCOLHA O SISTEMA
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3.5 pt-0.5">
                  {(
                    [
                      { value: 'linux', label: 'Linux (Ubuntu)' },
                      { value: 'windows', label: 'Windows Server' },
                    ] as const
                  ).map((opt) => (
                    <label
                      key={opt.value}
                      className="inline-flex cursor-pointer items-center gap-2 text-[14px] text-[#90A1B9] hover:text-white"
                    >
                      <input
                        type="radio"
                        name="osType"
                        value={opt.value}
                        checked={config.os === opt.value}
                        onChange={() => {
                          setWarningMsg(null);
                          setConfig((prev) => ({ ...prev, os: opt.value }));
                        }}
                        className="h-3.5 w-3.5 accent-[#B5FF7B]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-[14px] border border-white/10 bg-white/5 p-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#4361EE]/25 bg-[#4361EE]/12">
                    <Database className="h-5 w-5 text-[#4361EE]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-[16px] font-extrabold text-white">
                      Banco de Dados
                    </div>
                    <div className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#62748E]">
                      SQL SERVER MICROSOFT
                    </div>
                  </div>
                </div>

                <label htmlFor="dbType" className="sr-only">
                  Banco de Dados
                </label>
                <select
                  id="dbType"
                  value={config.db}
                  onChange={(e) => handleDbChange(e.target.value as DbType)}
                  className="h-10 w-full rounded-xl border border-white/10 bg-[#121D42] px-3 text-base text-white focus:border-[#B5FF7B] focus:outline-none sm:text-[14px]"
                >
                  <option value="none">Sem banco de dados</option>
                  <option value="express">SQL Server Express (Gratuito)</option>
                  <option value="standard">SQL Server Standard</option>
                  <option value="postgres">PostgreSQL (Gratuito)</option>
                </select>
                <p className="mt-1.5 text-[14px] text-[#62748E]">
                  SQL Standard disponível a partir de 4 vCPU
                </p>
              </div>
            </div>
          </div>

          <PlanSummarySidebar
            totalSectionRef={totalSectionRef}
            config={config}
            serverLabel={serverLabel}
            intPart={intPart}
            decPart={decPart}
            cart={cart}
            cartTotal={cartTotal}
            dbDisplayMap={DB_DISPLAY_MAP}
            onSelectPreset={handleSelectPreset}
            onOpenContract={() => setContractModalOpen(true)}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onOpenShare={() => setShareModalOpen(true)}
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#0A1128]/95 px-5 py-2.5 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-[14px] uppercase tracking-[0.06em] text-[#62748E]">
              Total estimado
            </div>
            <div className="font-display text-[17px] font-extrabold tabular-nums text-[#B5FF7B]">
              {formatBRL(cart.length > 0 ? cartTotal : total)}
            </div>
            {cart.length > 0 && (
              <div className="text-[14px] text-[#90A1B9]">
                {cart.length} máquina(s) no carrinho
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => totalSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="cursor-pointer rounded-full bg-[#B5FF7B] px-5 py-2.5 text-sm font-semibold text-[#070A16]"
          >
            Contratar
          </button>
        </div>
      </div>

      <ShareEstimateModal
        open={shareModalOpen}
        shareUrl={shareUrl}
        shareSummaryText={shareSummaryText}
        onClose={() => setShareModalOpen(false)}
      />

      <ContractRequestModal
        open={contractModalOpen}
        config={config}
        serverLabel={serverLabel}
        total={total}
        cart={cart}
        cartTotal={cartTotal}
        dbDisplayMap={DB_DISPLAY_MAP}
        onClose={() => setContractModalOpen(false)}
      />
    </div>
  );
};
