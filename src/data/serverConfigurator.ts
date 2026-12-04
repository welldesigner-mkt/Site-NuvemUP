export type OsType = 'linux' | 'windows';
export type DbType = 'none' | 'express' | 'standard' | 'postgres';

export interface VmCatalogItem {
  id: string;
  vcpu: number;
  ram: number;
  linux: number;
  windows: number;
  sql: number | null;
}

export interface ServerPreset {
  num: number;
  vcpu: number;
  ram: number;
  os: OsType;
  db: 'none' | 'standard';
  catalogId: string;
}

export interface ConfiguratorState {
  cpu: number;
  ram: number;
  ssd: number;
  users: number;
  os: OsType;
  db: DbType;
}

export interface CartMachineItem {
  id: number;
  vmName: string;
  descTech: string;
  descOs: string;
  descAccess: string;
  totalCost: number;
}

export const CPU_VALUES = [2, 4, 8, 12, 16, 24, 32, 48] as const;
export const RAM_VALUES = [
  2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80, 96, 128, 256, 512,
] as const;

export const SSD_MIN = 60;
export const SSD_MAX = 2048;
export const SSD_STEP = 10;

export const USERS_MIN = 1;
export const USERS_MAX = 99;
export const USERS_STEP = 1;

export const CONFIGURATOR_PRICES = {
  userRDP: 69.9,
  storagePerGB: 0.8,
} as const;

export const VM_CATALOG: VmCatalogItem[] = [
  { id: 'a1', vcpu: 2, ram: 2, linux: 52.11, windows: 99.36, sql: null },
  { id: 'a2', vcpu: 2, ram: 4, linux: 138.95, windows: 186.2, sql: null },
  { id: 'b1', vcpu: 4, ram: 6, linux: 208.43, windows: 302.93, sql: 3442.13 },
  { id: 'b2', vcpu: 4, ram: 8, linux: 277.91, windows: 372.41, sql: 3511.61 },
  { id: 'b3', vcpu: 4, ram: 10, linux: 347.38, windows: 441.88, sql: 3581.08 },
  { id: 'b4', vcpu: 4, ram: 12, linux: 416.86, windows: 511.36, sql: 3650.56 },
  { id: 'c1', vcpu: 8, ram: 16, linux: 555.81, windows: 744.81, sql: 7023.21 },
  { id: 'c2', vcpu: 8, ram: 20, linux: 694.77, windows: 883.77, sql: 7162.17 },
  { id: 'c3', vcpu: 8, ram: 24, linux: 833.72, windows: 1022.72, sql: 7301.12 },
  { id: 'c4', vcpu: 8, ram: 32, linux: 1111.63, windows: 1300.63, sql: 7579.03 },
  { id: 'c5', vcpu: 8, ram: 40, linux: 1389.54, windows: 1578.54, sql: 7856.94 },
  { id: 'd1', vcpu: 12, ram: 48, linux: 1667.44, windows: 1950.94, sql: 11368.54 },
  { id: 'd2', vcpu: 12, ram: 56, linux: 1945.35, windows: 2228.85, sql: 11646.45 },
  { id: 'd3', vcpu: 12, ram: 64, linux: 2223.26, windows: 2506.76, sql: 11924.36 },
  { id: 'd4', vcpu: 12, ram: 72, linux: 2501.16, windows: 2784.66, sql: 12202.26 },
  { id: 'e1', vcpu: 16, ram: 80, linux: 2779.07, windows: 3157.07, sql: 15713.87 },
  { id: 'e2', vcpu: 16, ram: 96, linux: 3334.89, windows: 3712.89, sql: 16269.69 },
  { id: 'f1', vcpu: 24, ram: 128, linux: 4446.51, windows: 5013.51, sql: 23848.71 },
  { id: 'f2', vcpu: 24, ram: 256, linux: 8893.03, windows: 9460.03, sql: 28295.23 },
  { id: 'g1', vcpu: 32, ram: 128, linux: 4446.51, windows: 5202.51, sql: 30316.11 },
  { id: 'g2', vcpu: 32, ram: 256, linux: 8893.03, windows: 9649.03, sql: 34762.63 },
  { id: 'h1', vcpu: 48, ram: 256, linux: 8893.03, windows: 10027.03, sql: 47697.43 },
  { id: 'h2', vcpu: 48, ram: 512, linux: 17786.05, windows: 18920.05, sql: 56590.45 },
];

export const SERVIDOR_LIST: ServerPreset[] = VM_CATALOG.flatMap((vm, idx) => {
  const baseNum = idx === 0 ? 1 : idx === 1 ? 3 : 5 + (idx - 2) * 3;
  const presets: ServerPreset[] = [
    { num: baseNum, vcpu: vm.vcpu, ram: vm.ram, os: 'linux', db: 'none', catalogId: vm.id },
    { num: baseNum + 1, vcpu: vm.vcpu, ram: vm.ram, os: 'windows', db: 'none', catalogId: vm.id },
  ];
  if (vm.sql !== null) {
    presets.push({
      num: baseNum + 2,
      vcpu: vm.vcpu,
      ram: vm.ram,
      os: 'windows',
      db: 'standard',
      catalogId: vm.id,
    });
  }
  return presets;
});

export function matchPlan(cpu: number, ram: number): VmCatalogItem {
  const candidate = VM_CATALOG.find((v) => v.vcpu >= cpu && v.ram >= ram);
  return candidate ?? VM_CATALOG[VM_CATALOG.length - 1];
}

export function syncCpuAndRam(changed: 'cpu' | 'ram', newVal: number): { cpu: number; ram: number } {
  if (changed === 'cpu') {
    const plan = VM_CATALOG.find((v) => v.vcpu >= newVal) ?? VM_CATALOG[VM_CATALOG.length - 1];
    return { cpu: plan.vcpu, ram: plan.ram };
  }
  const plan = VM_CATALOG.find((v) => v.ram >= newVal) ?? VM_CATALOG[VM_CATALOG.length - 1];
  return { cpu: plan.vcpu, ram: plan.ram };
}

export function getServidorName(plan: VmCatalogItem, os: OsType, dbType: DbType): string {
  const srv = SERVIDOR_LIST.find(
    (s) =>
      s.catalogId === plan.id &&
      s.os === os &&
      (dbType === 'standard' ? s.db === 'standard' : s.db === 'none')
  );
  if (srv) return `Servidor ${srv.num}`;

  const fallback = SERVIDOR_LIST.find((s) => s.catalogId === plan.id && s.os === os);
  if (fallback) return `Servidor ${fallback.num}`;
  return `Servidor ${plan.id.toUpperCase()}`;
}

export function calculateServerPrice(state: ConfiguratorState): number {
  const plan = matchPlan(state.cpu, state.ram);

  let total: number;
  if (state.db === 'standard' && plan.sql !== null) {
    total = plan.sql;
  } else if (state.os === 'windows') {
    total = plan.windows;
  } else {
    total = plan.linux;
  }

  if (state.os === 'windows') {
    total += state.users * CONFIGURATOR_PRICES.userRDP;
  }

  total += state.ssd * CONFIGURATOR_PRICES.storagePerGB;
  return Math.round(total * 100) / 100;
}

export function describeServerConfig(
  state: ConfiguratorState
): Omit<CartMachineItem, 'id' | 'totalCost'> {
  const plan = matchPlan(state.cpu, state.ram);
  let osLabel = state.os === 'linux' ? 'Linux Ubuntu' : 'Windows Server';
  const dbLabels: Record<DbType, string> = {
    none: '',
    express: ' + SQL Express',
    standard: ' + SQL Standard',
    postgres: ' + PostgreSQL',
  };
  osLabel += dbLabels[state.db] || '';
  const servidorName = getServidorName(plan, state.os, state.db);

  return {
    vmName: `${servidorName} - ${plan.vcpu}vCPU / ${plan.ram}GB`,
    descTech: `${plan.vcpu} vCPU, ${plan.ram}GB RAM, ${state.ssd}GB SSD`,
    descOs: osLabel,
    descAccess: `${state.users} ${state.users > 1 ? 'Usuários RDP' : 'Usuário RDP'}`,
  };
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

export function splitPriceParts(total: number): { intPart: string; decPart: string } {
  const [intStr, decStr] = total.toFixed(2).split('.');
  return {
    intPart: Number.parseInt(intStr, 10).toLocaleString('pt-BR'),
    decPart: `,${decStr}`,
  };
}

export const INITIAL_CONFIGURATOR_STATE: ConfiguratorState = {
  cpu: 2,
  ram: 2,
  ssd: 60,
  users: 1,
  os: 'linux',
  db: 'none',
};
