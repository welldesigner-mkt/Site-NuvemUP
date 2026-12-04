import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Cpu,
  Database,
  HardDrive,
  Info,
  Lock,
  Mail,
  MemoryStick,
  Minus,
  Monitor,
  Plus,
  Share2,
  Trash2,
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
  SERVIDOR_LIST,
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
import { validateEmail } from '../data/nuvemupContent';

interface ServerConfiguratorViewProps {
  onBackToPlans: () => void;
}

interface DiscreteSliderProps {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  info: string;
  icon: React.ReactNode;
  valueLabel: string;
  labels: [string, string, string];
  percentage: number;
  min: number;
  max: number;
  valueNow: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onPercentChange: (pct: number) => void;
}

const CONTRACT_INPUT_CLASS =
  'h-10 w-full rounded-xl border border-white/10 bg-[#121D42] px-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#B5FF7B] focus:outline-none sm:text-sm';

function getTrackPercent(track: HTMLDivElement | null, clientX: number): number | null {
  if (!track) return null;
  const rect = track.getBoundingClientRect();
  if (rect.width <= 0) return null;
  return Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
}

const ResourceSliderCard: React.FC<DiscreteSliderProps> = ({
  id,
  title,
  subtitle,
  accentColor,
  accentBg,
  accentBorder,
  info,
  icon,
  valueLabel,
  labels,
  percentage,
  min,
  max,
  valueNow,
  onDecrement,
  onIncrement,
  onPercentChange,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (!dragging) return;
    const handleMove = (clientX: number) => {
      const pct = getTrackPercent(trackRef.current, clientX);
      if (pct !== null) onPercentChange(pct);
    };
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
    const onEnd = () => setDragging(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [dragging, onPercentChange]);

  const handleTrackPointerDown = (clientX: number) => {
    const pct = getTrackPercent(trackRef.current, clientX);
    if (pct === null) return;
    onPercentChange(pct);
    setDragging(true);
  };

  return (
    <div id={`section-${id}`} className="mb-6 last:mb-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
          >
            {icon}
          </div>
          <div>
            <div className="relative flex items-center gap-1.5 font-display text-[16px] font-extrabold text-white sm:text-[18px]">
              <span>{title}</span>
              <button
                type="button"
                onClick={() => setShowInfo((prev) => !prev)}
                onMouseEnter={() => setShowInfo(true)}
                onMouseLeave={() => setShowInfo(false)}
                aria-label={`Informação sobre ${title}: ${info}`}
                className="inline-flex h-4 w-4 cursor-help items-center justify-center rounded-full text-[#B5FF7B]/85 transition-colors hover:text-[#B5FF7B]"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {showInfo && (
                <div
                  role="tooltip"
                  className="absolute top-full left-0 z-30 mt-2 w-64 rounded-xl border border-white/15 bg-[#0A1128] px-3.5 py-2.5 text-[14px] font-normal leading-relaxed text-slate-200 shadow-xl"
                >
                  {info}
                </div>
              )}
            </div>
            <div className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#62748E]">
              {subtitle}
            </div>
          </div>
        </div>

        <div
          className="font-display text-[16px] font-extrabold tabular-nums sm:text-[18px]"
          style={{ color: accentColor }}
        >
          {valueLabel}
        </div>
      </div>

      <div className="pt-2">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onDecrement}
            aria-label={`Diminuir ${title}`}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#121D42] text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex-1 px-1.5 pt-[11px]">
            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              aria-label={title}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={valueNow}
              onMouseDown={(e) => {
                e.preventDefault();
                handleTrackPointerDown(e.clientX);
              }}
              onTouchStart={(e) => {
                if (e.touches[0]) handleTrackPointerDown(e.touches[0].clientX);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  onIncrement();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  onDecrement();
                }
              }}
              className="relative h-2.5 cursor-pointer select-none rounded-full bg-[#121D42] touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
            >
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-[width] duration-75"
                style={{ width: `${percentage}%`, background: accentColor }}
              />
              <div
                className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_rgba(181,255,123,0.45)]"
                style={{ left: `${percentage}%`, background: accentColor }}
              />
            </div>

            <div className="mt-2 flex justify-between text-[14px] font-semibold text-[#62748E]">
              <span>{labels[0]}</span>
              <span>{labels[1]}</span>
              <span>{labels[2]}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onIncrement}
            aria-label={`Aumentar ${title}`}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#121D42] text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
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

  const [presetOpen, setPresetOpen] = useState(false);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [contractModalOpen, setContractModalOpen] = useState(false);

  // Contract form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contractError, setContractError] = useState<string | null>(null);
  const [contractSubmitted, setContractSubmitted] = useState(false);

  const presetWrapperRef = useRef<HTMLDivElement | null>(null);
  const totalSectionRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (presetWrapperRef.current && !presetWrapperRef.current.contains(e.target as Node)) {
        setPresetOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPresetOpen(false);
        setShareModalOpen(false);
        setContractModalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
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

  const openContractModal = () => {
    setContractSubmitted(false);
    setContractError(null);
    setContractModalOpen(true);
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
    setPresetOpen(false);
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

  const dbDisplayMap: Record<DbType, string> = {
    none: 'Nenhum',
    express: 'SQL Express',
    standard: 'SQL Standard',
    postgres: 'PostgreSQL',
  };

  return (
    <div className="min-h-screen bg-[#060A17] pb-28 text-white lg:pb-16">
      {/* Top sticky Back button matching published .btn-close-modal */}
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
        {/* Heading */}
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

        {/* Main 2-column Configurator Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Controls Card */}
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

            {/* OS & Database Select Cards */}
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

          {/* Right Summary Sidebar */}
          <aside
            ref={totalSectionRef}
            id="section-total"
            className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6 lg:sticky lg:top-20 lg:col-span-4"
          >
            <h2 className="mb-2.5 font-display text-[17px] font-extrabold text-white sm:text-[18px]">
              Total do Plano
            </h2>

            {/* Server Preset Dropdown */}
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
                        onClick={() => handleSelectPreset(srv)}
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

            {/* Spec Summary Rows */}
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

            {/* Included Security Features */}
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

            {/* Monthly Investment */}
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

            {/* Single-Machine Contract CTA (hidden when cart has machines) */}
            {cart.length === 0 && (
              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={openContractModal}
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
              onClick={handleAddToCart}
              className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 text-[14px] font-medium text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Adicionar Máquina</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCopiedUrl(false);
                setShareModalOpen(true);
              }}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 text-[14px] font-medium text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Compartilhar cálculo</span>
            </button>

            {/* Cart Section */}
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
                        onClick={() => handleRemoveFromCart(item.id)}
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
                  onClick={openContractModal}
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
        </div>
      </div>

      {/* Mobile Floating Bottom Bar */}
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

      {/* Share Modal */}
      {shareModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-[480px] rounded-[20px] border border-white/12 bg-[#0A1128] p-6 shadow-2xl">
            <button
              type="button"
              autoFocus
              onClick={() => setShareModalOpen(false)}
              aria-label="Fechar compartilhamento"
              className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-[#90A1B9] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <h2 id="share-modal-title" className="font-display text-xl font-extrabold text-white">
              Compartilhar
            </h2>

            <div className="mt-6 mb-6 flex justify-center gap-4 overflow-x-auto py-1">
              {[
                {
                  name: 'WhatsApp',
                  bg: '#25D366',
                  href: `https://wa.me/?text=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
                },
                {
                  name: 'Telegram',
                  bg: '#0088cc',
                  href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareSummaryText)}`,
                },
                {
                  name: 'Facebook',
                  bg: '#1877F2',
                  href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                },
                {
                  name: 'X',
                  bg: '#000000',
                  href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
                },
                {
                  name: 'E-mail',
                  bg: '#121D42',
                  href: `mailto:?subject=${encodeURIComponent('Meu plano NuvemUP')}&body=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
                },
              ].map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.name === 'E-mail' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex min-w-[60px] flex-col items-center gap-2 text-center"
                >
                  <span
                    className="flex h-13 w-13 items-center justify-center rounded-full border border-white/10 text-sm font-bold text-white"
                    style={{ backgroundColor: channel.bg }}
                  >
                    {channel.name === 'E-mail' ? (
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      channel.name.slice(0, 2).toUpperCase()
                    )}
                  </span>
                  <span className="text-[14px] text-[#90A1B9]">{channel.name}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121D42] px-3.5 py-2.5">
              <label htmlFor="shareUrlInput" className="sr-only">
                Link do cálculo
              </label>
              <input
                id="shareUrlInput"
                type="text"
                readOnly
                value={shareUrl}
                className="w-full truncate bg-transparent text-[14px] text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard?.writeText(shareUrl);
                    setCopiedUrl(true);
                    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
                    copyTimerRef.current = window.setTimeout(() => setCopiedUrl(false), 1800);
                  } catch {
                    // Clipboard API may be blocked in restricted iframes; input remains selectable
                  }
                }}
                className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-3.5 py-1.5 text-sm font-bold text-white hover:border-[#B5FF7B] hover:text-[#B5FF7B]"
              >
                {copiedUrl ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contract / Lead Request Modal */}
      {contractModalOpen && (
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
              onClick={() => setContractModalOpen(false)}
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
      )}
    </div>
  );
};
