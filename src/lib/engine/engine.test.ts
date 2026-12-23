/** Engine checks: every expected value below is worked out by hand from the official texts (params-2026.json). */
import { describe, it, expect } from 'vitest';
import * as M from './index';

describe('Spain', () => {
  it('minimum wage 2026 and 2027 (RD 126/2026, RD 1013/2026)', () => {
    expect(M.smi('2026')).toEqual({ month14: 1221, year: 17094, month12: 1424.5 });
    expect(M.smi('2027').year).toBe(18004);
  });
  it('digital nomad: 200% + 75% + 25% of the SMI', () => {
    expect(M.esDnv('2026', 1).monthly).toBe(2442);
    expect(M.esDnv('2026', 2).monthly).toBe(3357.75);
    expect(M.esDnv('2026', 3).monthly).toBe(3663);
    expect(M.esDnv('2026', 1, 'month12').monthly).toBe(2849);
    expect(M.esDnv('2027', 1).monthly).toBe(2572);
  });
  it('non-lucrative: 400% IPREM + 100% per member, over the permit', () => {
    expect(M.esNlv(0)).toMatchObject({ monthly: 2400, total: 28800 });
    expect(M.esNlv(1, 24).total).toBe(72000);
  });
  it('dates: month ends, renewal window, long-term residence, TIE', () => {
    expect(M.addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(M.addMonths('2028-01-31', 1)).toBe('2028-02-29');
    const r = M.esRenewal('2026-01-15', 'nlv');
    expect(r).toMatchObject({ end1: '2027-01-15', openFrom: '2026-11-15', graceUntil: '2027-04-15', end2: '2029-01-15', longTerm: '2031-01-15' });
    expect(M.esRenewal('2026-01-15', 'dnv').end1).toBe('2029-01-15');
    expect(M.esLongTerm('2026-01-15', 5, 9)).toMatchObject({ eligibleOn: '2031-01-15', applyFrom: '2030-11-15', ok: true });
    expect(M.esLongTerm('2026-01-15', 7, 9).ok).toBe(false);
    expect(M.esLongTerm('2026-01-15', 6, 12, true).ok).toBe(true);
    expect(M.esTieDeadline('2026-01-15')).toBe('2026-02-15');
  });
  it('Beckham: 24% to €600,000, 47% above, arrival year + 5', () => {
    expect(M.esBeckham(2026, 0, 700000)).toMatchObject({ eligible: true, lastYear: 2031, tax: 191000 });
    expect(M.esBeckham(2026, 1, 50000).eligible).toBe(false);
  });
});

describe('Portugal, Italy, Croatia, Malaysia', () => {
  it('remote work visa: average of 3 months against 4 × €920', () => {
    expect(M.ptD8([3700, 3700, 3600])).toMatchObject({ need: 3680, ok: false });
    expect(M.ptD7(920).ok).toBe(true);
    // Ordinance 1563/2007 art. 2(2), by hand: 920 + 50% (460) = 1,380 for a couple; + 30% (276) per child; × 12 months.
    expect(M.ptD7(1379, 1)).toMatchObject({ need: 1380, ok: false, gap: 1, year: 16560 });
    expect(M.ptD7(2000, 1, 2)).toMatchObject({ need: 1932, perAdult: 460, perChild: 276, ok: true });
    expect(M.ptIfici(2026, 0, true, 100000)).toMatchObject({ eligible: true, lastYear: 2035, tax: 20000 });
  });
  it('Italy thresholds', () => {
    expect(M.itDnvNeed()).toBe(25500);
    expect(M.itErvNeed()).toBe(31000);
  });
  it('Croatia: €3,622.50 a month, €43,470 for 12 months, €65,205 for 18', () => {
    expect(M.hrNomad(12, 0)).toMatchObject({ avgNet: 1449, perMember: 144.9, lump: 43470 });
    expect(M.hrNomad(18, 0).lump).toBe(65205);
    expect(M.hrNomad(12, 1).monthly).toBe(3767.4);
    expect(M.hrFees(1, 'police').per).toBe(87.59);
  });
  it('Malaysia: RM 1,080 + RM 540 per dependant + pass', () => {
    expect(M.myDeRantau(true, 40000, 1, 12)).toMatchObject({ ok: true, processing: 1620, pass: 720, total: 2340 });
    expect(M.myDeRantau(false, 40000, 0, 6)).toMatchObject({ ok: false, gap: 20000, pass: 180 });
  });
});

describe('Thailand, Mexico, UAE, comparison', () => {
  it('Thailand', () => {
    expect(M.thDtvOk(500000).ok).toBe(true);
    expect(M.thOa(56, 0, 800000, 3000000).ok).toBe(true);
    expect(M.thOa(49, 70000, 0, 3000000).ok).toBe(false);
    const p = M.thPrivilege(10);
    expect(p[0]).toMatchObject({ tier: 'Bronze', cost: 1300000 });
    expect(p.find((x) => x.tier === 'Platinum')?.cost).toBe(1500000);
  });
  it('Mexico, Washington sheet', () => {
    expect(M.mxTemp(83640, 0).ok).toBe(true);
    expect(M.mxTemp(0, 1393999).ok).toBe(false);
    expect(M.mxPerm(60, false, 200000, 0).ok).toBe(false);
    expect(M.mxPerm(62, false, 139400, 0).ok).toBe(true);
  });
  it('UAE: retirement needs property AND savings, or income', () => {
    const base = { age: 56, workYears: 20, salaryUsdMonth: 0, incomeAedYear: 0, propertyAed: 1000000, savingsAed: 0, dubai: true, remoteEmployer: false };
    expect(M.aeRoutes(base).retired).toBe(false);
    expect(M.aeRoutes({ ...base, savingsAed: 1000000 }).retired).toBe(true);
    expect(M.aeRoutes({ ...base, propertyAed: 0, incomeAedYear: 200000 }).retired).toBe(false);
    expect(M.aeRoutes({ ...base, propertyAed: 0, incomeAedYear: 200000, dubai: false }).retired).toBe(true);
  });
  it('comparison list sorts programmes reached first', () => {
    const m = M.match(4000, 2, 'all', 56, '2026-12-01');
    expect(m[0].ok).toBe(true);
    expect(m.find((x) => x.id === 'es-dnv')?.need).toBe(3357.75);
    expect(m.find((x) => x.id === 'mx-pr')?.ageOk).toBe(false);
  });
  it('Spain: the 2027 minimum wage applies from 1 January 2027, by the date; 2026 unchanged', () => {
    expect(M.esYearOn('2026-12-31')).toBe('2026');
    expect(M.esYearOn('2027-01-01')).toBe('2027');
    expect(M.esDnv('2026', 1).monthly).toBe(2442);
    expect(M.esDnv('2026', 2).monthly).toBe(3357.75);
    expect(M.esDnv('2027', 1).monthly).toBe(2572); // 200% × €1,286 (BOE-A-2026-24189)
    expect(M.esDnv('2027', 2).monthly).toBe(3536.5);
    expect(M.match(4000, 2, 'all', 56, '2026-12-31').find((x) => x.id === 'es-dnv')?.need).toBe(3357.75);
    expect(M.match(4000, 2, 'all', 56, '2027-01-01').find((x) => x.id === 'es-dnv')?.need).toBe(3536.5);
  });
  it('money format', () => {
    expect(M.money(3622.5)).toBe('€3,622.50');
    expect(M.money(500000, 'THB')).toBe('500,000 baht');
  });
});
