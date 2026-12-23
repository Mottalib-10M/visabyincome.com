/**
 * Engine of the site: every threshold, fee and date comes from `data/params-2026.json` (read on official sources,
 * 26 November 2026). Pure functions, no rounding hidden in the text: pages and tools call these, never a second formula.
 */
import { P } from './params';

export type Cur = 'EUR' | 'USD' | 'MXN' | 'MYR' | 'THB' | 'AED';
const SYM: Record<Cur, [string, string]> = { EUR: ['€', ''], USD: ['US$', ''], MXN: ['MX$', ''], MYR: ['RM ', ''], THB: ['', ' baht'], AED: ['AED ', ''] };
/** Amount with its currency, en-GB grouping. */
export function money(n: number, c: Cur = 'EUR', d?: number): string {
  const dec = d ?? (Math.abs(n % 1) > 0.001 ? 2 : 0);
  const s = new Intl.NumberFormat('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(Math.abs(n));
  return `${n < 0 ? '−' : ''}${SYM[c][0]}${s}${SYM[c][1]}`;
}
/** Euro to another currency at the ECB reference rate of `P.fx.date` (AED is never converted: no rate read). */
export const fromEur = (eur: number, c: Exclude<Cur, 'AED'>) => (c === 'EUR' ? eur : eur * ((P.fx as Record<string, number | string>)[c] as number));
export const toEur = (x: number, c: Exclude<Cur, 'AED'>) => (c === 'EUR' ? x : x / ((P.fx as Record<string, number | string>)[c] as number));

const r2 = (x: number) => Math.round(x * 100) / 100;

/* ---------- Spain ---------- */
export type EsYear = '2026' | '2027';
/** Year of the Spanish minimum wage in force on a day: the 2027 wage applies from 1 January 2027 (Royal Decree 1013/2026, BOE no. 288 of 19 November 2026). */
export const esYearOn = (day: string = new Date().toISOString().slice(0, 10)): EsYear => (day >= '2027-01-01' ? '2027' : '2026');
/** Spanish minimum wage: monthly amount in 14 payments and the same year spread over 12 months. */
export function smi(year: EsYear) {
  const m14 = P.es.smi[year].month14;
  return { month14: m14, year: m14 * 14, month12: r2((m14 * 14) / 12) };
}
/** Spain international telework (digital nomad): monthly income for a household of `people` (applicant included). */
export function esDnv(year: EsYear, people: number, basis: 'month14' | 'month12' = 'month14') {
  const base = smi(year)[basis];
  const n = Math.max(1, Math.round(people));
  const main = base * P.es.dnv.pctMain;
  const first = n >= 2 ? base * P.es.dnv.pctFirst : 0;
  const others = n >= 3 ? (n - 2) * base * P.es.dnv.pctOther : 0;
  return { base, main: r2(main), first: r2(first), others: r2(others), monthly: r2(main + first + others), yearly: r2((main + first + others) * 12) };
}
/** Spain non-lucrative residence: monthly means and the total for the period of the permit (RD 1155/2024 art. 62). */
export function esNlv(members: number, months = 12) {
  const m = P.es.iprem.month;
  const n = Math.max(0, Math.round(members));
  const monthly = m * P.es.nlv.pctMain + n * m * P.es.nlv.pctMember;
  return { monthly, total: monthly * Math.max(1, Math.round(months)), main: m * P.es.nlv.pctMain, perMember: m * P.es.nlv.pctMember };
}

/* ---------- Dates (ISO yyyy-mm-dd, UTC, no time zone surprise) ---------- */
const iso = (d: Date) => d.toISOString().slice(0, 10);
const D = (s: string) => new Date(`${s}T00:00:00Z`);
/** Same day `n` months later; when that day does not exist, the last day of the month (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(s: string, n: number): string {
  const d = D(s); const day = d.getUTCDate();
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last));
  return iso(t);
}
export const addYears = (s: string, n: number) => addMonths(s, n * 12);
export const addDays = (s: string, n: number) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const ymd = (y: number, m: number, d = 1) => iso(new Date(Date.UTC(y, m - 1, d)));

/** Renewal calendar of a Spanish temporary residence permit (non-lucrative or telework). */
export function esRenewal(start: string, kind: 'nlv' | 'dnv') {
  const first = kind === 'nlv' ? P.es.nlv.initialYears : P.es.dnv.permitMaxYears;
  const renew = kind === 'nlv' ? P.es.nlv.renewYears : P.es.dnv.renewYears;
  const end1 = addYears(start, first);
  const end2 = addYears(end1, renew);
  return { end1, openFrom: addMonths(end1, -P.es.nlv.renewWindowMonths), graceUntil: addMonths(end1, P.es.nlv.graceMonths), end2, longTerm: addYears(start, P.es.longTerm.years) };
}
/** Spanish long-term residence: date the 5 years are reached and whether absences break continuity. */
export function esLongTerm(start: string, longestAbsenceMonths: number, totalAbsenceMonths: number, work = false) {
  const L = P.es.longTerm;
  const cap = work ? L.maxTotalAbsenceWorkMonths : L.maxTotalAbsenceMonths;
  const okLongest = longestAbsenceMonths <= L.maxContinuousAbsenceMonths;
  const okTotal = totalAbsenceMonths <= cap;
  const eligibleOn = addYears(start, L.years);
  return { eligibleOn, applyFrom: addMonths(eligibleOn, -L.applyWindowMonths), okLongest, okTotal, ok: okLongest && okTotal, cap };
}
/** Last day to ask for the Spanish residence card (TIE): one month from entry. */
export const esTieDeadline = (entry: string) => addMonths(entry, P.es.nlv.tieWithinMonths);

/** Spain special regime for inbound workers: eligibility, years covered and tax on the salary under the regime. */
export function esBeckham(arrivalYear: number, yearsResidentInLast5: number, salary: number) {
  const B = P.es.beckham;
  const eligible = yearsResidentInLast5 === 0;
  const lo = Math.min(salary, B.threshold) * B.rateLow;
  const hi = Math.max(0, salary - B.threshold) * B.rateHigh;
  return { eligible, firstYear: arrivalYear, lastYear: arrivalYear + B.extraYears, tax: r2(lo + hi), rate: salary > 0 ? (lo + hi) / salary : 0 };
}

/* ---------- Portugal ---------- */
export const rmmg = (year: '2026' | '2027' = '2026') => (P.pt.rmmg as Record<string, number | null>)[year];
export function ptD8(incomes: number[]) {
  const need = (rmmg('2026') as number) * P.pt.d8Multiple;
  const avg = incomes.reduce((a, b) => a + b, 0) / Math.max(1, incomes.length);
  return { need, avg: r2(avg), ok: avg >= need, gap: r2(Math.max(0, need - avg)) };
}
/** Portugal D7: means per month under Ordinance 1563/2007 art. 2(2): first adult 100% of the minimum wage, each further
 *  adult 50%, each child under 18 or dependent adult child 30%; shown for 12 months (art. 5(6)). We use the full wage:
 *  the ordinance says "net of social security contributions", which is lower, so the full wage never understates. */
export function ptD7(monthly: number, otherAdults = 0, children = 0) {
  const w = rmmg('2026') as number; const D = P.pt.d7;
  const a = Math.max(0, Math.round(otherAdults)); const c = Math.max(0, Math.round(children));
  const need = r2(w * (D.pctFirstAdult + a * D.pctOtherAdult + c * D.pctChild));
  return { need, main: w * D.pctFirstAdult, perAdult: r2(w * D.pctOtherAdult), perChild: r2(w * D.pctChild), ok: monthly >= need, gap: r2(Math.max(0, need - monthly)), year: r2(need * D.months) };
}
export function ptIfici(arrivalYear: number, yearsResidentInLast5: number, eligibleActivity: boolean, netIncome: number) {
  const I = P.pt.ifici;
  const eligible = yearsResidentInLast5 === 0 && eligibleActivity;
  return { eligible, firstYear: arrivalYear, lastYear: arrivalYear + I.years - 1, tax: r2(netIncome * I.rate) };
}

/* ---------- Italy ---------- */
export const itDnvNeed = () => P.it.dnv.base * P.it.dnv.multiple;
export const itErvNeed = () => P.it.erv.minYearPerApplicant;

/* ---------- Croatia ---------- */
export function hrNomad(months: number, members: number) {
  const H = P.hr;
  const avgNet = r2(H.monthly / H.avgNetMultiple);
  const add = r2(avgNet * H.memberPctOfAvgNet);
  const n = Math.max(0, Math.round(members));
  const m = Math.min(H.maxMonths, Math.max(1, Math.round(months)));
  const monthly = r2(H.monthly + n * add);
  return { avgNet, perMember: add, monthly, lump: r2(monthly * m), months: m };
}
export function hrFees(people: number, where: 'police' | 'mission') {
  const F = P.hr.fees;
  const per = where === 'police' ? F.police.stay + F.police.cardAdmin + F.police.card : F.mission.stay + F.mission.visaD + F.mission.card;
  return { per: r2(per), total: r2(per * Math.max(1, Math.round(people))) };
}

/* ---------- Malaysia ---------- */
export function myDeRantau(tech: boolean, incomeUsd: number, dependants: number, months: number) {
  const R = P.my.deRantau;
  const need = tech ? R.techUsd : R.nonTechUsd;
  const n = Math.max(0, Math.round(dependants));
  const m = Math.min(12, Math.max(3, Math.round(months)));
  const people = 1 + n;
  const pass = m === 12 ? R.passPerYear : Math.ceil(m / 3) * R.passPer3Months;
  return { need, ok: incomeUsd >= need, gap: Math.max(0, need - incomeUsd), processing: R.feeMain + n * R.feeDependant, pass: pass * people, total: R.feeMain + n * R.feeDependant + pass * people, months: m };
}

/* ---------- Thailand ---------- */
export const thDtvOk = (balance: number) => ({ need: P.th.dtv.minBalance, ok: balance >= P.th.dtv.minBalance, gap: Math.max(0, P.th.dtv.minBalance - balance) });
export function thOa(age: number, incomeMonth: number, deposit: number, insurance: number) {
  const O = P.th.oa;
  const money = incomeMonth >= O.minIncomeMonth || deposit >= O.minDeposit;
  const ageOk = age >= O.minAge; const insOk = insurance >= O.minInsurance;
  return { ageOk, moneyOk: money, insOk, ok: ageOk && money && insOk };
}
export function thPrivilege(years: number) {
  const y = Math.max(1, Math.round(years));
  return P.th.privilege.filter((t) => !('invite' in t && t.invite)).map((t) => {
    const blocks = Math.ceil(y / t.years);
    return { tier: t.tier, fee: t.fee, years: t.years, blocks, cost: blocks * t.fee, perYear: Math.round((blocks * t.fee) / y), covers: blocks * t.years };
  }).sort((a, b) => a.cost - b.cost);
}

/* ---------- Mexico (consulate in Washington, 2026 sheet) ---------- */
export function mxTemp(incomeMonth: number, balance: number) {
  const T = P.mx.temp;
  return { income: incomeMonth >= T.minIncome, balance: balance >= T.minBalance, ok: incomeMonth >= T.minIncome || balance >= T.minBalance, gapIncome: Math.max(0, T.minIncome - incomeMonth), gapBalance: Math.max(0, T.minBalance - balance) };
}
export function mxPerm(age: number, officiallyRetired: boolean, pensionMonth: number, balance: number) {
  const R = P.mx.perm;
  const status = age >= R.minAge || officiallyRetired;
  const funds = pensionMonth >= R.minIncome || balance >= R.minBalance;
  return { status, funds, ok: status && funds, gapPension: Math.max(0, R.minIncome - pensionMonth), gapBalance: Math.max(0, R.minBalance - balance) };
}

/* ---------- UAE ---------- */
export function aeRoutes(o: { age: number; workYears: number; salaryUsdMonth: number; incomeAedYear: number; propertyAed: number; savingsAed: number; dubai: boolean; remoteEmployer: boolean }) {
  const R = P.ae.retired;
  const incomeNeed = o.dubai ? R.incomeYearDubai : R.incomeYear;
  const retireBase = o.age >= R.minAge && o.workYears >= R.minWorkYears;
  const retireMoney = (o.propertyAed >= R.property && o.savingsAed >= R.savings) || o.incomeAedYear >= incomeNeed;
  return { remote: o.remoteEmployer && o.salaryUsdMonth >= P.ae.remote.minSalaryUsd, retired: retireBase && retireMoney, retireBase, retireMoney, incomeNeed };
}

/* ---------- One list of programmes for the comparison tools (home, remote work, retirement) ---------- */
export type Kind = 'remote' | 'passive';
export interface Programme { id: string; country: string; name: string; kind: Kind; page: string; monthlyEur: (people: number, on?: string) => number | null; minAge?: number; note: string }
const eur = (x: number, c: Exclude<Cur, 'AED'>) => r2(toEur(x, c));
export const PROGRAMMES: Programme[] = [
  { id: 'es-dnv', country: 'Spain', name: 'Digital nomad (telework) visa', kind: 'remote', page: 'spain-digital-nomad-visa', monthlyEur: (n, on) => esDnv(esYearOn(on), n).monthly, note: `200% of the minimum wage: ${money(esDnv('2026', 1).monthly)} in 2026, ${money(esDnv('2027', 1).monthly)} from 1 January 2027; more per family member` },
  { id: 'pt-d8', country: 'Portugal', name: 'Remote work visa', kind: 'remote', page: 'portugal-digital-nomad-visa', monthlyEur: () => (rmmg('2026') as number) * P.pt.d8Multiple, note: '4 × the 2026 minimum wage for the applicant; the total for a family is not stated' },
  { id: 'it-dnv', country: 'Italy', name: 'Digital nomad visa', kind: 'remote', page: 'italy-digital-nomad-visa', monthlyEur: () => r2(itDnvNeed() / 12), note: '3 × €8,500 a year, consulate in London' },
  { id: 'hr-dn', country: 'Croatia', name: 'Digital nomad stay', kind: 'remote', page: 'croatia-digital-nomad-visa', monthlyEur: (n) => hrNomad(12, n - 1).monthly, note: '2.5 × the average net wage, +10% of it per family member' },
  { id: 'my-dr', country: 'Malaysia', name: 'DE Rantau Nomad Pass (tech)', kind: 'remote', page: 'malaysia-digital-nomad-visa', monthlyEur: () => eur(P.my.deRantau.techUsd / 12, 'USD'), note: 'US$36,000 a year in tech, US$60,000 outside tech' },
  { id: 'ae-rw', country: 'UAE', name: 'Remote work residence', kind: 'remote', page: 'dubai-residence-visa', monthlyEur: () => eur(P.ae.remote.minSalaryUsd, 'USD'), note: 'US$3,500 a month from an employer abroad' },
  { id: 'es-nlv', country: 'Spain', name: 'Non-lucrative visa', kind: 'passive', page: 'spain-non-lucrative-visa', monthlyEur: (n) => esNlv(n - 1).monthly, note: '400% IPREM, +100% per family member; no work allowed' },
  { id: 'pt-d7', country: 'Portugal', name: 'D7 passive income visa', kind: 'passive', page: 'portugal-d7-visa', monthlyEur: (n) => ptD7(0, n - 1).need, note: 'one 2026 minimum wage, +50% per further adult (30% for a child under 18; extra people counted as adults here)' },
  { id: 'it-erv', country: 'Italy', name: 'Elective residence visa', kind: 'passive', page: 'italy-elective-residence-visa', monthlyEur: () => r2(itErvNeed() / 12), note: '€31,000 a year per applicant, no work income' },
  { id: 'mx-pr', country: 'Mexico', name: 'Permanent residence as a retiree', kind: 'passive', page: 'mexico-permanent-residency', minAge: P.mx.perm.minAge, monthlyEur: () => eur(P.mx.perm.minIncome, 'MXN'), note: 'pension of MX$139,400 a month, 62 or officially retired' },
  { id: 'th-oa', country: 'Thailand', name: 'O-A retirement visa', kind: 'passive', page: 'thailand-retirement-visa', minAge: P.th.oa.minAge, monthlyEur: () => eur(P.th.oa.minIncomeMonth, 'THB'), note: '65,000 baht a month or 800,000 baht in the bank, aged 50+' },
  { id: 'mx-tr', country: 'Mexico', name: 'Temporary residence', kind: 'passive', page: 'mexican-temporary-resident-visa', monthlyEur: () => eur(P.mx.temp.minIncome, 'MXN'), note: 'MX$83,640 a month over 6 months, or savings' },
];
/** Programmes reached by a monthly income in euros for a household of `people`, sorted by margin. */
export function match(incomeEur: number, people: number, kind: Kind | 'all', age: number, on?: string) {
  return PROGRAMMES.filter((p) => kind === 'all' || p.kind === kind).map((p) => {
    const need = p.monthlyEur(people, on) ?? 0;
    const ageOk = p.minAge == null || age >= p.minAge;
    return { ...p, need, ageOk, ok: ageOk && incomeEur >= need, margin: r2(incomeEur - need) };
  }).sort((a, b) => Number(b.ok) - Number(a.ok) || a.need - b.need);
}
