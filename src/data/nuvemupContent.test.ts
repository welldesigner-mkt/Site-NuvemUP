import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSliderPercentage,
  validateEmail,
  validateLoginCredentials,
  PRICING_PLANS,
  FAQ_ITEMS,
  CERTIFICATIONS,
} from './nuvemupContent';
import {
  SERVIDOR_LIST,
  VM_CATALOG,
  calculateServerPrice,
  describeServerConfig,
  getServidorName,
  matchPlan,
  splitPriceParts,
  syncCpuAndRam,
} from './serverConfigurator';

test('clampSliderPercentage constrains values within [5, 95]', () => {
  assert.equal(clampSliderPercentage(-10), 5);
  assert.equal(clampSliderPercentage(120), 95);
  assert.equal(clampSliderPercentage(68.4), 68);
  assert.equal(clampSliderPercentage(Number.NaN), 50);
});

test('validateEmail validates standard email addresses', () => {
  assert.equal(validateEmail('gestor@empresa.com.br'), true);
  assert.equal(validateEmail('  contato@nuvemup.com '), true);
  assert.equal(validateEmail('invalido'), false);
  assert.equal(validateEmail(''), false);
});

test('validateLoginCredentials enforces Código.nome format and password length', () => {
  assert.equal(validateLoginCredentials('', '1234').valid, false);
  assert.equal(validateLoginCredentials('123456', '1234').valid, false);
  assert.equal(validateLoginCredentials('123456.Pedro', '12').valid, false);
  assert.equal(validateLoginCredentials('123456.Pedro', '1234').valid, true);
});

test('catalog data has expected plans, FAQs, and certifications', () => {
  assert.equal(PRICING_PLANS.length, 3);
  assert.equal(PRICING_PLANS.filter((plan) => plan.popular).length, 1);
  assert.equal(FAQ_ITEMS.length, 4);
  assert.equal(CERTIFICATIONS.length, 11);
});

test('serverConfigurator matches VM catalog and calculates prices matching published nuvemup.com formula', () => {
  assert.equal(VM_CATALOG.length, 23);
  assert.equal(SERVIDOR_LIST.length, 67);

  // Base Servidor 1: 2 vCPU, 2GB RAM, 60GB SSD, 1 User, Linux, No DB => 52.11 + 60*0.80 = 100.11
  const linuxBase = calculateServerPrice({
    cpu: 2,
    ram: 2,
    ssd: 60,
    users: 1,
    os: 'linux',
    db: 'none',
  });
  assert.equal(linuxBase, 100.11);

  // Windows adds plan.windows + users*69.90 + ssd*0.80 => Servidor 4 (2 vCPU, 4GB RAM, 60GB, 1 user): 186.20 + 69.90 + 48.00 = 304.10
  const windowsPlan = calculateServerPrice({
    cpu: 2,
    ram: 4,
    ssd: 60,
    users: 1,
    os: 'windows',
    db: 'none',
  });
  assert.equal(windowsPlan, 304.1);

  // SQL Server Standard on 4 vCPU / 12GB RAM + 100GB SSD + 2 Users Windows => 3650.56 + 2*69.90 + 100*0.80 = 3870.36
  const sqlStandardPrice = calculateServerPrice({
    cpu: 4,
    ram: 12,
    ssd: 100,
    users: 2,
    os: 'windows',
    db: 'standard',
  });
  assert.equal(sqlStandardPrice, 3870.36);

  assert.equal(getServidorName(matchPlan(2, 2), 'linux', 'none'), 'Servidor 1');
  assert.equal(getServidorName(matchPlan(4, 12), 'windows', 'standard'), 'Servidor 16');
  assert.deepEqual(syncCpuAndRam('cpu', 8), { cpu: 8, ram: 16 });
  assert.deepEqual(syncCpuAndRam('ram', 32), { cpu: 8, ram: 32 });
});

test('describeServerConfig and splitPriceParts format machine summaries and BRL parts', () => {
  const summary = describeServerConfig({
    cpu: 4,
    ram: 12,
    ssd: 120,
    users: 3,
    os: 'windows',
    db: 'standard',
  });
  assert.equal(summary.vmName, 'Servidor 16 - 4vCPU / 12GB');
  assert.equal(summary.descTech, '4 vCPU, 12GB RAM, 120GB SSD');
  assert.equal(summary.descOs, 'Windows Server + SQL Standard');
  assert.equal(summary.descAccess, '3 Usuários RDP');

  assert.deepEqual(splitPriceParts(3870.36), { intPart: '3.870', decPart: ',36' });
  assert.deepEqual(splitPriceParts(100.1), { intPart: '100', decPart: ',10' });
});

