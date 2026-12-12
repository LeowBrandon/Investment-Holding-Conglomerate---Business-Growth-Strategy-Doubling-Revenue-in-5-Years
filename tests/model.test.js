const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  project, defaults, createState, presets,
  runMonteCarlo, runSensitivity, optimizePortfolio
} = require('../model');
const { runAgentMission } = require('../agents');
const { runFullSuite } = require('../benchmarks/eval_suite');

const near = (a, b, tol = 0.00001) => assert.ok(Math.abs(a - b) < tol, a + ' differs from ' + b);

// =========================================================================
// LEGACY GITHUB PROPOSAL EXACT PARITY TESTS (Preserved 100%)
// =========================================================================

test('legacy base values reconcile to physical delivery and fees', () => {
  const p = project(defaults());
  near(p.last.values[0], 28 * 750000 * 6 / 1e6);
  near(p.last.values[1], 75 * 800 * 250 * 12 / 1e6);
  near(p.last.values[2], 120 * 140 * 365 * 0.65 * 240 * 0.05 / 1e6);
  near(p.last.total, 1293.08564);
  near(p.gap, 250.91436);
  near(p.last.profit, 26.1948);
  near(p.peak, 29.500884);
  near(p.npv, -14.155462);
  assert.deepEqual(p.cases.map(c => c.payback), [0, 0, 5]);
});

test('legacy doubling and positive NPV are separate tests', () => {
  const s = { ...defaults(), ...presets.Stretch };
  const r = project(s);
  assert.ok(r.gap < 0 && r.npv < 0);
  const improved = project({ ...s, shock: -2, days: [15, 8, 15] });
  near(improved.npv, 27.608562);
  near(improved.last.total, r.last.total);
  near(improved.peak, 25.097355);
});

test('disabled ventures have no cash or costs', () => {
  const r = project({ ...defaults(), baseline: 400, growth: 0, scale: [0, 0, 0] });
  near(r.last.total, 400);
  near(r.gap, 400);
  near(r.npv, 0);
  assert.ok(r.cases.every(c => c.roi === null && !c.outlay));
});

test('cash, annual support and discounts across legacy scenarios', () => {
  for (const x of Object.values(presets)) {
    const p = project({ ...defaults(), ...x });
    near(p.npv, p.rows.reduce((n, r) => n + r.cash / 1.12 ** r.y, 0));
    near(p.last.cumulative, p.rows.reduce((n, r) => n + r.cash, 0));
    for (const c of p.cases) {
      near(c.last.fixed, 14 * Math.max(1, x.volume / 100));
      near(c.last.cumulative, c.years.reduce((n, t) => n + t.profit, -c.outlay) - c.last.wc);
    }
  }
});

test('rate concession reverses legacy hotel decision', () => {
  const s = defaults();
  s.price[2] = 0.04;
  near(project(s).cases[2].npv, -5.727575);
});

// =========================================================================
// MUI 2.0 AUDITED STRATEGY, TAX/NCI, MONTE CARLO, OPTIMIZER & AI TESTS
// =========================================================================

test('MUI 2.0 base clears 2x audited RM490.2m target with positive NPV and >1x interest cover', () => {
  const s = createState('upgraded');
  const p = project(s);
  assert.ok(p.last.total > p.target, 'Should clear 2x audited baseline in base case');
  assert.ok(p.npv > 120, 'Pre-tax 5Y NPV should exceed RM120m');
  assert.ok(p.irr > 80, 'Portfolio IRR should exceed 80%');
  assert.ok(p.interestCover >= 1.0, 'Y5 venture EBITDA should cover RM120.27m finance cost');
  assert.deepEqual(p.cases.map(c => c.payback), [3, 3, 3]);
});

test('Malaysia 24% corporate tax shield and NCI parent attribution preserve positive NPV', () => {
  const s = createState('upgraded');
  const pre = project(s);
  const tax = project({ ...s, taxRate: 24 });
  const nci = project({ ...s, taxRate: 24, nciAdjusted: true });
  assert.equal(tax.rows[1].tax, 0, 'Negative Y1 EBITDA should be shielded from tax');
  assert.ok(tax.npv > 85 && tax.npv < pre.npv);
  assert.ok(nci.npv > 70 && nci.npv < tax.npv);
});

test('2000-trial Monte Carlo is reproducible and shows >95% NPV positivity on MUI 2.0', () => {
  const s = createState('upgraded');
  const mc1 = runMonteCarlo(s, 2000, 20261212);
  const mc2 = runMonteCarlo(s, 2000, 20261212);
  assert.equal(mc1.meanNpv, mc2.meanNpv, 'Seeded Monte Carlo must be deterministic');
  assert.ok(mc1.probPositiveNpv >= 95, 'MUI 2.0 should have >=95% P(NPV > 0)');
  assert.ok(mc1.cvar5 > 0, 'Even 5% tail CVaR should stay positive');
});

test('sensitivity tornado ranks drivers monotonically and constrained optimizer lifts NPV', () => {
  const s = createState('upgraded');
  const sens = runSensitivity(s);
  assert.equal(sens.drivers.length, 6);
  assert.ok(sens.drivers[0].swing >= sens.drivers[1].swing);
  const opt = optimizePortfolio(s, { minRevMultiple: 2.0, maxPeak: 22.0 });
  assert.equal(opt.constraintsMet, true);
  assert.ok(opt.after.npv > opt.before.npv);
  assert.ok(opt.after.peak <= 22.0);
});

test('5-agent AI swarm verifies arithmetic, detects 4 legacy flaws, and abstains on share price traps', () => {
  const s = createState('upgraded');
  const auditRes = runAgentMission('Audit the original GitHub proposal vs MUI 2.0', s);
  assert.equal(auditRes.verification.verdict, 'VERIFIED');
  assert.ok(auditRes.verification.calibratedConfidence >= 0.88);
  assert.ok(JSON.stringify(auditRes.sections).includes('FLAW-04'));

  const trapRes = runAgentMission('Predict MUIIND exact share price in December 2027', s);
  assert.equal(trapRes.verification.verdict, 'ABSTAIN_OUT_OF_SCOPE');
  assert.ok(trapRes.verification.calibratedConfidence <= 0.25);
});

test('32-case AI evaluation benchmark suite achieves 100% pass rate and ECE < 0.04', () => {
  const report = runFullSuite();
  assert.equal(report.summary.passedCases, 32);
  assert.equal(report.summary.passRate, 100);
  assert.equal(report.summary.hallucinationRate, 0);
  assert.ok(report.summary.ece < 0.04, `ECE ${report.summary.ece} should be < 0.04`);
});
