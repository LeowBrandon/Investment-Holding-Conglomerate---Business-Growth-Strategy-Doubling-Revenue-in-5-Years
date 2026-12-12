// MUI Growth OS — Core Financial Engine, Monte Carlo Risk Simulator, Sensitivity & Constrained Optimizer
// Currency in RM millions except unit prices. Volumes are annual active equivalents.
// Preserves exact arithmetic compatibility with Legacy GitHub Proposal while powering the Upgraded MUI 2.0 Audited Strategy.

const LEGACY_VENTURES = [
  {
    id: 'pantry', name: 'Pantry Editions', short: 'Pantry', color: '#369981', unit: 'buyers',
    price: 6, units: 750000, ramp: [2, 6, 12, 20, 28], variable: 82, fixed: [2.5, 5, 8, 11, 14],
    days: 45, improvedDays: 15, capital: 5, pilot: 0.35, ownership: 100, priority: 2,
    priceRange: [3, 10, 0.25], priceLabel: 'Unit price (RM)', isPercent: false,
    description: 'Private-label snack ranges for travel retailers and regional chains. Buyers reserve production slots and commit to repeat orders.',
    driver: '750,000 packs per buyer annually', payer: 'Retail chains & travel operators', lead: 'Food division (Legacy premise)', staff: '12 to 50',
    whyDifferent: 'Applies short fashion-concession cycles to private-label snack production with deposit-backed call-offs.',
    test: 'Secure two paid orders of 10,000 packs each. Require a reorder within 60 days, >=18% contribution and <=45 net working-capital days.',
    risk: 'AUDIT WARNING: MUI sold 85% of Network Foods International in FY2024 (~RM24m). Cocoa inflation or slow sell-through turns volume into unsold stock.'
  },
  {
    id: 'kitchens', name: 'Shift Kitchens', short: 'Kitchens', color: '#e4ad53', unit: 'sites',
    price: 12, units: 800 * 250, ramp: [3, 12, 28, 50, 75], variable: 88, fixed: [2, 4.2, 7, 10, 14],
    days: 25, improvedDays: 8, capital: 6, pilot: 0.45, ownership: 100, priority: 3,
    priceRange: [8, 18, 0.25], priceLabel: 'Unit price (RM)', isPercent: false,
    description: 'Prepaid shift meals for factories and business parks. Employers provide the kitchen. MUI runs menus, staffing, safety and service.',
    driver: '800 meals per day x 250 days per site', payer: 'Industrial employers', lead: 'Hospitality operations', staff: '10 to 45 + 900 site crews',
    whyDifferent: 'Targets staggered industrial shifts with prepaid employer wallets and client-funded kitchens.',
    test: 'Run two sites for eight weeks. Secure minimum orders of 650 meals per day per site, <=5% waste and >=12% contribution. Stop for any critical safety breach.',
    risk: 'Thin 4.2% operating margin and 900-crew operational complexity leave almost zero buffer for RM0.50/meal food inflation.'
  },
  {
    id: 'corus', name: 'Corus Revenue Desk', short: 'Corus', color: '#8685c0', unit: 'hotels',
    price: 0.05, units: 140 * 365 * 0.65 * 240, ramp: [6, 20, 45, 80, 120], variable: 50, fixed: [2.8, 5, 8, 11, 14],
    days: 30, improvedDays: 15, capital: 4, pilot: 0.40, ownership: 100, priority: 1,
    priceRange: [2, 8, 0.25], priceLabel: 'Room revenue fee (%)', isPercent: true,
    description: 'A shared commercial team for independent hotels. Owners keep their buildings and brands while MUI manages rates, distribution and corporate sales.',
    driver: '140 rooms x 365 days x 65% occupancy x RM240', payer: 'Independent hotel owners', lead: 'Corus commercial team', staff: '10 to 55',
    whyDifferent: 'Unbundles commercial revenue management from full hotel flags or leases.',
    test: 'Pilot six hotels for 90 days. Require >=8% improvement in net room revenue before our fee versus matched controls, four renewals and >=50% contribution.',
    risk: 'AUDIT NOTE: Corus KLCC was sold for RM260m (Nov 2025); MUI already operates IHM in UK/Europe and can capture higher full-stack white-label HMA fees.'
  }
];

const UPGRADED_VENTURES = [
  {
    id: 'ihm', name: 'IHM Apex · AI Hotel OS', short: 'IHM Apex', color: '#176b57', unit: 'hotels',
    price: 0.075, units: 160 * 365 * 0.68 * 365 * 1.25, ramp: [6, 18, 40, 70, 105], variable: 44, fixed: [4.8, 7.5, 11.0, 15.0, 19.0],
    days: 22, improvedDays: 12, capital: 6.5, pilot: 0.50, ownership: 100.0, priority: 1,
    priceRange: [4.0, 10.0, 0.25], priceLabel: 'Blended HMA + AI fee (%)', isPercent: true,
    description: 'Builds on MUI’s UK subsidiary Immersive Hospitality Management (IHM) & its £42M Hyde & Seek (Marriott Tribute Portfolio) launch to deliver turnkey soft-brand conversions, white-label HMAs, and Tencent Cloud AI Revenue Management across SEA & UK.',
    driver: '160 rooms x 365d x 68% occ x RM365 blended SEA/UK ADR x 1.25 total-rev factor (7.5% fee)',
    payer: 'Independent 3–5* hotel owners in Malaysia, Singapore, Thailand & UK seeking global soft-brand RevPAR uplift without selling assets',
    lead: 'Immersive Hospitality Management (IHM) & Tencent Cloud AI Pod', staff: '15 to 70 central FTE',
    whyDifferent: 'Goes beyond basic revenue desks or SaaS tools: pairs Marriott/Hilton/Accor soft-brand conversion blueprints (proven on Hyde & Seek & IMERSO) with an AI Yield & Direct-Booking Engine to lift owner RevPAR +18–25% while capturing pure MFRS 15 fee revenue.',
    test: 'Onboard 6 third-party SEA/UK hotels for 90 days (RM0.50m ceiling). Require >=12% RevPAR uplift net of OTA commissions, >=4 renewals, >=54% contribution margin, and automated <=18-day PMS fee sweep.',
    risk: 'UK GBP/MYR depreciation or slow SEA owner conversion cycles could delay pipeline. Mitigate via multi-property portfolio HMAs, Vertiq co-management JVs, and minimum monthly base-fee retainers.'
  },
  {
    id: 'aw', name: 'A&W Heritage Franchise & Halal Hub', short: 'A&W Hub', color: '#d99b38', unit: 'hubs',
    price: 10.50, units: 145000, ramp: [10, 28, 56, 88, 120], variable: 74, fixed: [4.2, 6.8, 10.2, 13.8, 17.5],
    days: 16, improvedDays: 6, capital: 5.5, pilot: 0.40, ownership: 46.32, priority: 2,
    priceRange: [7.0, 15.0, 0.25], priceLabel: 'Commissary + Royalty / bundle (RM)', isPercent: false,
    description: 'Replaces the invalid Network Foods premise with MUI’s actual RM154m–195m flagship: A&W Malaysia (101 outlets). Scales capital-light sub-franchise Express/Drive-Thru pods, central Halal commissary supply, and co-packed nostalgic CPG retail lines.',
    driver: '145,000 commissary, royalty & CPG bundle eq. per active hub/year (RM1.52m/hub)',
    payer: 'Regional F&B franchisees (100% partner-funded RM1.2m store capex) + MY/SG modern-trade grocers & convenience chains',
    lead: 'Pan Malaysia Corp / A&W Franchise & Supply Division', staff: '15 to 60 central FTE',
    whyDifferent: 'Pivots A&W from capex-heavy company-owned outlets (which strained cash flow in FY26) to the proven Loob/Tealive asset-light franchise + central Halal supply model, powered by Tencent Cloud AI demand & waste forecasting.',
    test: 'Sign 4 paid sub-franchise Express Pods (RM150k upfront fee each) + 20-store Root Beer/Waffle CPG velocity trial (RM0.40m ceiling). Require >=24% blended contribution, <=16 WC days via prepaid wallets, and <2.5% store waste.',
    risk: 'Franchise quality drift or chicken/dairy commodity inflation; plus NCI leakage (MUI holds 46.32% of PMC). Mitigate via strict Halal QA telemetry, quarterly commissary price indexing, and optional MUI 100%-owned CPG IP HoldCo.'
  },
  {
    id: 'infra', name: 'Springhill InfraOS · Green DC & Park FM', short: 'InfraOS', color: '#3b6ea5', unit: 'blocks',
    price: 390, units: 10000, ramp: [2, 7, 15, 25, 36], variable: 64, fixed: [3.5, 6.0, 9.0, 12.2, 15.5],
    days: 28, improvedDays: 14, capital: 5.0, pilot: 0.45, ownership: 72.27, priority: 3,
    priceRange: [280, 520, 10], priceLabel: 'Annual Managed OS fee / kW-eq (RM)', isPercent: false,
    description: 'Converts MUI Properties’ lumpy land-sale windfalls (RM424.4m Gamuda DC & RM80.8m Antmed deals) into recurring B2B revenue via MUI Industrial Estates: asset-light Data Centre & Industrial Park O&M, green power/water facilitation, and Tencent AI PUE energy optimization.',
    driver: '10,000 kW (10 MW) / 50-acre industrial campus block x RM390/kW-yr managed OS fee (RM3.90m/block)',
    payer: 'Hyperscale DC operators, industrial REITs & medtech/semiconductor tenants in Negeri Sembilan, Klang Valley & Johor-SG SEZ',
    lead: 'MUI Industrial Estates Sdn Bhd & Tencent Cloud WeData IoT Team', staff: '12 to 50 central FTE',
    whyDifferent: 'Solves MUI’s boom-bust property cycle (RM502m FY26 -> cliff in FY27) by capturing 5–10 year recurring SLA & ESG telemetry retainers on both Springhill anchor clients and third-party industrial parks — zero land acquisition capex.',
    test: 'Execute 2 paid pre-handover infrastructure & ESG telemetry contracts inside Bandar Springhill (RM0.45m ceiling). Require >=34% gross contribution, 99.98% SLA uptime, and quarterly-in-advance billing (<=20 WC days).',
    risk: 'Grid/water utility permitting delays (TNB/SAINS) or specialized MEP subcontractor shortages. Mitigate via pre-qualified Tier-1 MEP JV partners and modular SaaS energy monitoring that bills prior to full DC energization.'
  }
];

const STRATEGY_MODES = {
  upgraded: {
    id: 'upgraded',
    label: 'MUI 2.0 Audited Strategy',
    badge: 'Recommended',
    baseline: 490.2,
    baselineNote: 'Audited FY2025 normalized recurring consolidated revenue (RM490.18m, Annual Report 2025).',
    defaultGrowth: 3.5,
    ventures: UPGRADED_VENTURES,
    presets: {
      Downside: { growth: 1.0, volume: 65, shock: 2.5, wacc: 13.5 },
      Base: { growth: 3.5, volume: 100, shock: 0, wacc: 12.0 },
      Upside: { growth: 5.0, volume: 135, shock: -1.5, wacc: 11.5 }
    },
    improvedDays: [12, 6, 14],
    improvedShock: -2.0
  },
  proforma: {
    id: 'proforma',
    label: 'FY26 Post-Divestment Pro-Forma',
    badge: 'Conservative Base',
    baseline: 420.0,
    baselineNote: 'Pro-forma recurring run-rate ex-Gamuda land sale & Corus KLCC, adding reopened Hyde & Seek London annualized revenue.',
    defaultGrowth: 4.0,
    ventures: UPGRADED_VENTURES,
    presets: {
      Downside: { growth: 1.0, volume: 65, shock: 2.5, wacc: 13.5 },
      Base: { growth: 4.0, volume: 100, shock: 0, wacc: 12.0 },
      Upside: { growth: 5.5, volume: 130, shock: -1.5, wacc: 11.5 }
    },
    improvedDays: [12, 6, 14],
    improvedShock: -2.0
  },
  legacy: {
    id: 'legacy',
    label: 'Original GitHub Proposal (Legacy)',
    badge: 'Audit Baseline',
    baseline: 772.0,
    baselineNote: 'Unverified June 2026 stock-screen proxy (MktCap RM161.3m / PSR 0.209) distorted by RM424.4m one-off Gamuda land sale.',
    defaultGrowth: 4.0,
    ventures: LEGACY_VENTURES,
    presets: {
      Downside: { growth: 1.0, volume: 60, shock: 3.0, wacc: 12.0 },
      Base: { growth: 4.0, volume: 100, shock: 0, wacc: 12.0 },
      Stretch: { growth: 5.0, volume: 170, shock: 0, wacc: 12.0 }
    },
    improvedDays: [15, 8, 15],
    improvedShock: -2.0
  }
};

// Backwards-compatible exports for legacy tests
const ventures = LEGACY_VENTURES;
const presets = {
  Downside: { growth: 1, volume: 60, shock: 3 },
  Base: { growth: 4, volume: 100, shock: 0 },
  Stretch: { growth: 5, volume: 170, shock: 0 }
};

function createState(modeId = 'upgraded') {
  const mode = STRATEGY_MODES[modeId] || STRATEGY_MODES.upgraded;
  const basePreset = mode.presets.Base;
  return {
    mode: mode.id,
    baseline: mode.baseline,
    growth: basePreset.growth,
    volume: basePreset.volume,
    shock: basePreset.shock,
    wacc: basePreset.wacc,
    taxRate: 0,         // 0% (pre-tax investment screen) or 24% (Malaysia statutory corporate tax)
    nciAdjusted: false, // false = 100% consolidated view, true = MUI Parent economic ownership share
    terminalMultiple: 0,// 0 = conservative 5-year screen (no exit value), or e.g. 5x Y5 EBITDA
    days: mode.ventures.map(v => v.days),
    scale: [100, 100, 100],
    price: mode.ventures.map(v => v.price)
  };
}

// Legacy-compatible defaults() returns legacy mode when called with no args for tests/model.test.js
function defaults(modeId) {
  if (!modeId) {
    return {
      mode: 'legacy',
      baseline: 772,
      growth: 4,
      volume: 100,
      shock: 0,
      wacc: 12,
      taxRate: 0,
      nciAdjusted: false,
      terminalMultiple: 0,
      days: LEGACY_VENTURES.map(v => v.days),
      scale: [100, 100, 100],
      price: LEGACY_VENTURES.map(v => v.price)
    };
  }
  return createState(modeId);
}

// Robust IRR solver (bounded bisection + Newton refinement) on annual cash flows [CF0, CF1, ..., CF5]
function solveIRR(cashFlows) {
  if (!cashFlows || cashFlows.length < 2) return null;
  const hasPos = cashFlows.some(c => c > 0);
  const hasNeg = cashFlows.some(c => c < 0);
  if (!hasPos || !hasNeg) return null;

  const npvAt = r => cashFlows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + r, t), 0);
  let lo = -0.85, hi = 5.0;
  let fLo = npvAt(lo), fHi = npvAt(hi);
  if (fLo * fHi > 0) {
    // Expand upper bound if IRR > 500%
    hi = 20.0;
    fHi = npvAt(hi);
    if (fLo * fHi > 0) return null;
  }
  for (let iter = 0; iter < 80; iter++) {
    const mid = (lo + hi) / 2;
    const fMid = npvAt(mid);
    if (Math.abs(fMid) < 1e-9 || (hi - lo) < 1e-8) return mid * 100;
    if (fLo * fMid <= 0) { hi = mid; fHi = fMid; }
    else { lo = mid; fLo = fMid; }
  }
  return ((lo + hi) / 2) * 100;
}

// MIRR solver assuming financeRate = WACC and reinvestRate = WACC
function solveMIRR(cashFlows, ratePct = 12) {
  const r = ratePct / 100;
  const n = cashFlows.length - 1;
  let pvNeg = 0, fvPos = 0;
  cashFlows.forEach((cf, t) => {
    if (cf < 0) pvNeg += Math.abs(cf) / Math.pow(1 + r, t);
    if (cf > 0) fvPos += cf * Math.pow(1 + r, n - t);
  });
  if (pvNeg <= 0 || fvPos <= 0) return null;
  return (Math.pow(fvPos / pvNeg, 1 / n) - 1) * 100;
}

// Core 5-year projection engine (opts.light skips IRR/MIRR bisection for ultra-fast Monte Carlo)
function project(s, opts = {}) {
  const light = !!opts.light;
  const modeId = s.mode || 'legacy';
  const mode = STRATEGY_MODES[modeId] || STRATEGY_MODES.legacy;
  const activeVentures = mode.ventures;
  const waccRate = (s.wacc !== undefined ? s.wacc : 12) / 100;
  const taxRate = (s.taxRate !== undefined ? s.taxRate : 0) / 100;
  const nciAdjusted = !!s.nciAdjusted;
  const termMult = s.terminalMultiple || 0;
  const annualFinanceCost = 120.27; // Audited/FY26 MUI Group annual finance cost (RM m) [E8]

  const cases = activeVentures.map((v, i) => {
    const active = s.scale[i] > 0;
    const ownerFactor = nciAdjusted ? (v.ownership / 100) : 1.0;
    const outlay = active ? v.capital * ownerFactor : 0;
    let cumulative = -outlay;
    let discCumulative = -outlay;
    let npv = -outlay;
    let wc = 0;
    let peak = outlay;
    let lossCarry = 0;
    const cfSeries = light ? null : [-outlay];

    const years = v.ramp.map((n, y) => {
      const count = n * s.volume * s.scale[i] / 10000;
      const sales = count * v.units * s.price[i] / 1e6;
      const variable = sales * (v.variable + s.shock) / 100;
      // Add support capacity pro-rata above planned scale, retain committed fixed cost on misses.
      const fixed = active ? v.fixed[y] * Math.max(1, count / n) : 0;
      const ebitda = sales - variable - fixed;

      // Tax with loss carry-forward shield (0 when taxRate === 0)
      let tax = 0;
      if (taxRate > 0) {
        if (ebitda < 0) {
          lossCarry += Math.abs(ebitda);
        } else {
          const taxable = Math.max(0, ebitda - lossCarry);
          lossCarry = Math.max(0, lossCarry - ebitda);
          tax = taxable * taxRate;
        }
      }

      const profit = ebitda - tax;
      const previous = wc;
      wc = sales * s.days[i] / 365;
      const rawCash = profit - wc + previous;
      const cash = rawCash * ownerFactor;
      const attrProfit = profit * ownerFactor;
      const attrEbitda = ebitda * ownerFactor;

      cumulative += cash;
      peak = Math.max(peak, -cumulative);
      const discCash = cash / Math.pow(1 + waccRate, y + 1);
      discCumulative += discCash;
      npv += discCash;
      if (cfSeries) cfSeries.push(cash);

      return {
        count,
        sales,
        variable,
        fixed,
        ebitda: attrEbitda,
        tax: tax * ownerFactor,
        profit: attrProfit,
        wc: wc * ownerFactor,
        cash,
        cumulative,
        discCumulative
      };
    });

    // Optional terminal value (disabled by default for conservative 5Y screen)
    const terminalValue = (active && termMult > 0 && years[4].ebitda > 0)
      ? years[4].ebitda * termMult / Math.pow(1 + waccRate, 5)
      : 0;
    const totalNpv = npv + terminalValue;

    const payback = light ? 0 : years.findIndex((_, j) => years.slice(j).every(t => t.cumulative >= 0)) + 1;
    const discPayback = light ? 0 : years.findIndex((_, j) => years.slice(j).every(t => t.discCumulative >= 0)) + 1;
    const irr = (!light && active) ? solveIRR(cfSeries) : null;
    const mirr = (!light && active) ? solveMIRR(cfSeries, waccRate * 100) : null;
    const pi = outlay > 0 ? (totalNpv + outlay) / outlay : null;
    const marginY5 = years[4].sales > 0 ? (years[4].ebitda / years[4].sales) * 100 : 0;

    return {
      ...v,
      years,
      last: years[4],
      outlay,
      peak,
      npv: totalNpv,
      npvExTerminal: npv,
      terminalValue,
      roi: peak ? (100 * cumulative / peak) : null,
      irr,
      mirr,
      pi,
      marginY5,
      payback,
      discPayback,
      cfSeries
    };
  });

  const sum = fn => cases.reduce((t, c) => t + fn(c), 0);
  const outlay = sum(c => c.outlay);
  const pilotTotal = activeVentures.reduce((t, v, i) => t + (s.scale[i] > 0 ? v.pilot : 0), 0);

  const rows = Array.from({ length: 6 }, (_, y) => {
    const core = s.baseline * Math.pow(1 + s.growth / 100, y);
    const values = cases.map(c => (y ? c.years[y - 1].sales : 0));
    const added = values.reduce((a, b) => a + b, 0);
    const profit = y ? sum(c => c.years[y - 1].profit) : 0;
    const ebitda = y ? sum(c => c.years[y - 1].ebitda) : 0;
    const tax = y ? sum(c => c.years[y - 1].tax) : 0;
    const cash = y ? sum(c => c.years[y - 1].cash) : -outlay;
    const cumulative = y ? sum(c => c.years[y - 1].cumulative) : -outlay;
    return { y, core, values, added, total: core + added, ebitda, tax, profit, cash, cumulative };
  });

  const last = rows[5];
  const target = s.baseline * 2;
  const portPeak = Math.max(...rows.map(r => -r.cumulative));
  const portNpv = sum(c => c.npv);
  const portCfSeries = light ? null : rows.map(r => r.cash);
  const portIrr = (!light && outlay > 0) ? solveIRR(portCfSeries) : null;
  const portMirr = (!light && outlay > 0) ? solveMIRR(portCfSeries, waccRate * 100) : null;
  const portPi = outlay > 0 ? (portNpv + outlay) / outlay : null;
  const portPayback = light ? 0 : rows.slice(1).findIndex((_, j) => rows.slice(j + 1).every(t => t.cumulative >= 0)) + 1;
  const interestCover = last.ebitda / annualFinanceCost;
  const cashRatioOfBalance = portPeak / 255.28 * 100; // % of MUI's RM255.28m FY26 cash balance

  return {
    mode: mode.id,
    modeLabel: mode.label,
    cases,
    rows,
    last,
    target,
    gap: target - last.total,
    outlay,
    pilotTotal,
    peak: portPeak,
    npv: portNpv,
    irr: portIrr,
    mirr: portMirr,
    pi: portPi,
    payback: portPayback,
    interestCover,
    cashRatioOfBalance,
    cagr: 100 * (Math.pow(last.total / s.baseline, 0.2) - 1),
    requiredCagr: 14.869835
  };
}

// Deterministic Mulberry32 PRNG for reproducible Monte Carlo simulations
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function boxMuller(rand) {
  let u = 0, v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// High-speed 2,000-trial Monte Carlo Probabilistic Risk Engine
function runMonteCarlo(baseState, trials = 2000, seed = 20261212) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const rand = mulberry32(seed);
  const npvs = new Float64Array(trials);
  const revs = new Float64Array(trials);
  const peaks = new Float64Array(trials);
  let posNpv = 0, hitTarget = 0, hitBoth = 0;
  const target = baseState.baseline * 2;

  for (let k = 0; k < trials; k++) {
    // Correlated macro factor (Malaysia/UK GDP cycle) + idiosyncratic venture shocks
    const macro = boxMuller(rand);
    const growthDraw = Math.max(-5, Math.min(12, baseState.growth + macro * 1.4 + boxMuller(rand) * 1.0));
    const volDraw = Math.max(30, Math.min(200, baseState.volume * (1 + macro * 0.12 + boxMuller(rand) * 0.14)));
    const shockDraw = Math.max(-5, Math.min(8, baseState.shock - macro * 0.8 + boxMuller(rand) * 1.6));
    const waccDraw = Math.max(8, Math.min(18, (baseState.wacc || 12) - macro * 0.5 + boxMuller(rand) * 0.9));
    const daysDraw = baseState.days.map(d => Math.max(0, Math.min(90, d + boxMuller(rand) * 5 - macro * 2.5)));

    const res = project({
      ...baseState,
      growth: growthDraw,
      volume: volDraw,
      shock: shockDraw,
      wacc: waccDraw,
      days: daysDraw
    }, { light: true });

    npvs[k] = res.npv;
    revs[k] = res.last.total;
    peaks[k] = res.peak;
    if (res.npv > 0) posNpv++;
    if (res.last.total >= target) hitTarget++;
    if (res.npv > 0 && res.last.total >= target) hitBoth++;
  }

  const sortedNpv = Array.from(npvs).sort((a, b) => a - b);
  const sortedRev = Array.from(revs).sort((a, b) => a - b);
  const sortedPeak = Array.from(peaks).sort((a, b) => a - b);
  const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
  const pct = (arr, p) => arr[Math.min(arr.length - 1, Math.max(0, Math.floor(arr.length * p)))];

  const tailCount = Math.max(1, Math.floor(trials * 0.05));
  const cvar5 = mean(sortedNpv.slice(0, tailCount));
  const meanNpv = mean(sortedNpv);
  const stdNpv = Math.sqrt(mean(sortedNpv.map(x => Math.pow(x - meanNpv, 2))));

  // 16-bin histogram for NPV distribution visualization
  const minVal = sortedNpv[0];
  const maxVal = sortedNpv[trials - 1];
  const binCount = 16;
  const width = (maxVal - minVal) / binCount || 1;
  const bins = Array.from({ length: binCount }, (_, b) => ({
    lo: minVal + b * width,
    hi: minVal + (b + 1) * width,
    mid: minVal + (b + 0.5) * width,
    count: 0
  }));
  for (let k = 0; k < trials; k++) {
    const idx = Math.min(binCount - 1, Math.floor((sortedNpv[k] - minVal) / width));
    bins[idx].count++;
  }

  const elapsedMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;

  return {
    trials,
    seed,
    elapsedMs: +elapsedMs.toFixed(2),
    meanNpv,
    medianNpv: pct(sortedNpv, 0.5),
    stdNpv,
    p5Npv: pct(sortedNpv, 0.05),
    p10Npv: pct(sortedNpv, 0.10),
    p90Npv: pct(sortedNpv, 0.90),
    p95Npv: pct(sortedNpv, 0.95),
    cvar5,
    meanRev: mean(sortedRev),
    medianRev: pct(sortedRev, 0.5),
    p5Rev: pct(sortedRev, 0.05),
    p95Rev: pct(sortedRev, 0.95),
    p95Peak: pct(sortedPeak, 0.95),
    probPositiveNpv: (posNpv / trials) * 100,
    probDoubleRevenue: (hitTarget / trials) * 100,
    probBothHurdles: (hitBoth / trials) * 100,
    sharpeProxy: stdNpv > 0 ? meanNpv / stdNpv : 0,
    bins
  };
}

// One-at-a-Time Sensitivity / Tornado Analysis ranked by NPV swing
function runSensitivity(baseState) {
  const base = project(baseState, { light: true });
  const drivers = [
    {
      name: 'Venture Volume (±25%)',
      lo: project({ ...baseState, volume: Math.max(25, baseState.volume * 0.75) }, { light: true }).npv,
      hi: project({ ...baseState, volume: Math.min(200, baseState.volume * 1.25) }, { light: true }).npv
    },
    {
      name: 'Variable Cost Shift (+3 / −3 pp)',
      lo: project({ ...baseState, shock: Math.min(8, baseState.shock + 3) }, { light: true }).npv,
      hi: project({ ...baseState, shock: Math.max(-5, baseState.shock - 3) }, { light: true }).npv
    },
    {
      name: 'Pricing / Fee Rate (−12% / +12%)',
      lo: project({ ...baseState, price: baseState.price.map(p => p * 0.88) }, { light: true }).npv,
      hi: project({ ...baseState, price: baseState.price.map(p => p * 1.12) }, { light: true }).npv
    },
    {
      name: 'Net Working Capital (±15 days)',
      lo: project({ ...baseState, days: baseState.days.map(d => Math.min(90, d + 15)) }, { light: true }).npv,
      hi: project({ ...baseState, days: baseState.days.map(d => Math.max(0, d - 15)) }, { light: true }).npv
    },
    {
      name: 'Discount Rate / WACC (±2.5 pp)',
      lo: project({ ...baseState, wacc: (baseState.wacc || 12) + 2.5 }, { light: true }).npv,
      hi: project({ ...baseState, wacc: Math.max(6, (baseState.wacc || 12) - 2.5) }, { light: true }).npv
    },
    {
      name: 'Corporate Tax (24% vs 0%)',
      lo: project({ ...baseState, taxRate: 24 }, { light: true }).npv,
      hi: project({ ...baseState, taxRate: 0 }, { light: true }).npv
    }
  ];

  return {
    baseNpv: base.npv,
    drivers: drivers
      .map(d => ({
        ...d,
        minNpv: Math.min(d.lo, d.hi),
        maxNpv: Math.max(d.lo, d.hi),
        swing: Math.abs(d.hi - d.lo)
      }))
      .sort((a, b) => b.swing - a.swing)
  };
}

// Constrained Multi-Variable Portfolio Optimizer (Coordinate Ascent with Quadratic Execution-Risk Penalty)
// Maximizes Risk-Adjusted 5Y NPV subject to: Year 5 Revenue >= minRevMultiple * baseline AND Peak Funding <= maxPeak
function optimizePortfolio(baseState, constraints = {}) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const mode = STRATEGY_MODES[baseState.mode || 'upgraded'] || STRATEGY_MODES.upgraded;
  const minRevMultiple = constraints.minRevMultiple !== undefined ? constraints.minRevMultiple : 2.0;
  const maxPeak = constraints.maxPeak !== undefined ? constraints.maxPeak : 22.0;
  const targetRev = baseState.baseline * minRevMultiple;

  // Start with improved contract terms within negotiation guardrails
  let best = {
    ...baseState,
    days: [...mode.improvedDays],
    shock: Math.min(baseState.shock, mode.improvedShock),
    scale: [100, 100, 100],
    volume: baseState.mode === 'legacy' ? 165 : 100
  };

  const score = cand => {
    const r = project(cand, { light: true });
    let penalty = 0;
    if (r.last.total < targetRev) penalty += (targetRev - r.last.total) * 6.0;
    if (r.peak > maxPeak) penalty += (r.peak - maxPeak) * 12.0;
    // Quadratic execution-risk penalty above 100% scale discriminates high-ROIC vs low-margin ventures
    cand.scale.forEach((sc, i) => {
      if (sc > 100) {
        const excess = (sc - 100) / 10;
        // Higher operational complexity penalty on higher variable-cost ventures
        const riskWeight = mode.ventures[i].variable >= 70 ? 3.2 : 1.6;
        penalty += excess * excess * riskWeight;
      }
    });
    return r.npv + 0.08 * r.last.ebitda - 0.35 * r.peak - penalty;
  };

  let bestScore = score(best);
  let iterations = 0;
  const stepSizes = [20, 10, 5];

  for (const step of stepSizes) {
    let improved = true;
    while (improved && iterations < 120) {
      improved = false;
      iterations++;
      for (let i = 0; i < 3; i++) {
        for (const delta of [step, -step]) {
          const nextScale = [...best.scale];
          const upper = best.mode === 'legacy' ? 185 : 135;
          nextScale[i] = Math.max(0, Math.min(upper, nextScale[i] + delta));
          const cand = { ...best, scale: nextScale };
          const sc = score(cand);
          if (sc > bestScore + 1e-4) {
            best = cand;
            bestScore = sc;
            improved = true;
          }
        }
      }
      // Test conservative commercial fee/pricing optimization (within ±5% market elasticity band)
      for (let i = 0; i < 3; i++) {
        const v = mode.ventures[i];
        const maxP = v.isPercent ? v.priceRange[1] / 100 : v.priceRange[1];
        const minP = v.isPercent ? v.priceRange[0] / 100 : v.priceRange[0];
        const pStep = v.isPercent ? 0.0025 : (v.price * 0.025);
        for (const delta of [pStep, -pStep]) {
          const nextPrice = [...best.price];
          const pCap = Math.min(maxP, v.price * 1.05);
          const pFloor = Math.max(minP, v.price * 0.95);
          nextPrice[i] = Math.max(pFloor, Math.min(pCap, +(nextPrice[i] + delta).toFixed(5)));
          const cand = { ...best, price: nextPrice };
          const sc = score(cand);
          if (sc > bestScore + 1e-4) {
            best = cand;
            bestScore = sc;
            improved = true;
          }
        }
      }
    }
  }

  const baseRes = project(baseState);
  const optRes = project(best);
  const elapsedMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;

  return {
    recommendedState: best,
    before: baseRes,
    after: optRes,
    constraintsMet: optRes.last.total >= targetRev && optRes.peak <= maxPeak && optRes.npv > 0,
    npvLift: optRes.npv - baseRes.npv,
    revLift: optRes.last.total - baseRes.last.total,
    peakDelta: optRes.peak - baseRes.peak,
    iterations,
    elapsedMs: +elapsedMs.toFixed(2)
  };
}

const MODEL_EXPORTS = {
  LEGACY_VENTURES,
  UPGRADED_VENTURES,
  STRATEGY_MODES,
  ventures,
  defaults,
  createState,
  presets,
  project,
  solveIRR,
  solveMIRR,
  runMonteCarlo,
  runSensitivity,
  optimizePortfolio
};

if (typeof module !== 'undefined') module.exports = MODEL_EXPORTS;
if (typeof window !== 'undefined') Object.assign(window, MODEL_EXPORTS);
