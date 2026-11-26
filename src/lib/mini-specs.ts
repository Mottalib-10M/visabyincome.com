/** The tool of each page (RECETTE §9.3): one spec per page, one question per tool. Every figure comes from the engine
 *  (lib/engine/index.ts) and params-2026.json; law references go in `sources`, folded, never in the result lines. */
import type { MiniSpec, MiniInput } from './mini-types';
import P from '../data/params-2026.json';
import * as M from './engine/index';

/** The one example of the whole site (params-2026.json `exemple`): a couple aged 56 and 54, €4,000 a month, €250,000 saved, arriving January 2026. */
const EX = P.exemple.valeurs;
const m = M.money;
const yes = (b: boolean) => (b ? 'Yes' : 'No');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** Day within the month (31 February becomes 28 or 29). */
const dayIn = (y: number, mo: number, d: number) => Math.min(Math.max(1, Math.round(d || 1)), new Date(Date.UTC(y, mo, 0)).getUTCDate());
const longDate = (s: string) => { const [y, mo, d] = s.split('-').map(Number); return `${d} ${MONTHS[mo - 1]} ${y}`; };
const opts = (xs: Array<[number, string]>) => xs.map(([v, l]) => ({ value: String(v), label: l }));
const YESNO = opts([[0, 'No'], [1, 'Yes']]);

const INCOME = (label = 'Your monthly income', unit = '€/month'): MiniInput => ({ id: 'r', label, def: EX.r, unit, max: 10_000_000, remember: 'vbi-revenu' });
const PEOPLE = (): MiniInput => ({ id: 'p', label: 'People moving, you included', def: 1 + EX.f + EX.k, unit: 'people', max: 12 });
const MEMBERS = (label = 'Family members you support (spouse, children)'): MiniInput => ({ id: 'f', label, def: EX.f + EX.k, unit: 'people', max: 12 });
const MONTH = (label: string): MiniInput => ({ id: 'ma', label, def: EX.ma, options: opts(MONTHS.map((x, i) => [i + 1, x])) });
const YEAR = (label: string, from = 2019, to = 2027): MiniInput => ({ id: 'ya', label, def: EX.ya, options: opts(Array.from({ length: to - from + 1 }, (_, i) => [from + i, String(from + i)])) });
const AGE = (): MiniInput => ({ id: 'a', label: 'Your age', def: EX.a, unit: 'years', max: 110 });
const verdict = (ok: boolean, yesTxt: string, noTxt: string) => (ok ? yesTxt : noTxt);
const gapRow = (ok: boolean, gap: string): [string, string] => [ok ? 'Margin' : 'Missing', gap];
const thb = (eur: number) => Math.round(M.fromEur(eur, 'THB'));
const mxn = (eur: number) => Math.round(M.fromEur(eur, 'MXN'));

const SPECS: Record<string, () => MiniSpec> = {
  /* Home: which visas without investment does my income reach? */
  match: () => ({
    title: 'Which visas does your income reach?', cta: 'See every programme and its source',
    inputs: [INCOME('Your monthly income'), PEOPLE(), AGE(), { id: 't', label: 'Where the money comes from', def: 3, options: opts([[1, 'Remote work'], [2, 'Pension or savings'], [3, 'Not sure: show both']]) }],
    exemple: () => P.exemple.description.en,
    run: (v) => {
      const kind = v.t === 1 ? 'remote' : v.t === 2 ? 'passive' : 'all';
      const r = M.match(v.r, Math.max(1, Math.round(v.p)), kind, v.a);
      const ok = r.filter((x) => x.ok);
      return { verdict: true, head: ['Programmes your income reaches', `${ok.length} of ${r.length}`],
        rows: r.map((x) => [`${x.country}, ${x.name}`, x.ok ? `Yes, ${m(x.margin)} to spare` : !x.ageOk ? `No, from age ${x.minAge}` : `No, ${m(-x.margin)} short`] as [string, string]),
        alert: 'Thresholds in euros: amounts set in other currencies are converted at the European Central Bank rate shown in the sources.',
        sources: `European Central Bank euro reference rates of ${longDate(P.fx.date)}; each programme's official page, listed on its own page.` };
    },
  }),
  /* Spain, telework visa: income for the household, 2026 or 2027. */
  es_dnv: () => ({
    title: 'Spain digital nomad visa: income your household needs', cta: 'Or living from savings? Non-lucrative visa',
    inputs: [PEOPLE(), { id: 'y', label: 'Year you apply', def: 2026, options: opts([[2026, '2026'], [2027, '2027']]) }, INCOME('Your monthly income from remote work')],
    exemple: () => 'Example for a couple applying in 2026 on €4,000 a month',
    run: (v) => {
      const y = v.y === 2027 ? '2027' : '2026'; const d = M.esDnv(y, v.p); const d12 = M.esDnv(y, v.p, 'month12');
      const ok = v.r >= d.monthly;
      return { verdict: true, head: [verdict(ok, 'Your income is enough', 'Your income is below the threshold'), m(d.monthly) + ' a month'],
        rows: [['You (200% of the minimum wage)', m(d.main)], ...(d.first ? [['First family member (75%)', m(d.first)] as [string, string]] : []), ...(d.others ? [['Each further member (25%)', m(d.others)] as [string, string]] : []), gapRow(ok, m(Math.abs(v.r - d.monthly))), ['If the consulate spreads the wage over 12 months', m(d12.monthly)]],
        alert: `Minimum wage ${y}: ${m(d.base)} a month paid 14 times. Some consulates count it over 12 months, which asks more.`,
        sources: 'Law 14/2013 as amended by Law 28/2022; FAQ of the Large Companies Unit, question 19; Royal Decrees 126/2026 and 1013/2026.' };
    },
  }),
  /* Spain, non-lucrative visa: money to show for the permit. */
  es_nlv: () => ({
    title: 'Spain non-lucrative visa: money to show', cta: 'Renewal dates once you live there',
    inputs: [MEMBERS('Family members in your care (spouse, children)'), { id: 'mo', label: 'Period to cover', def: 12, options: opts([[12, 'First year (initial permit)'], [24, 'Two years (renewal)']]) }, { id: 's', label: 'Savings you can show', def: EX.s, unit: '€', max: 100_000_000 }],
    exemple: () => 'Example for a couple (one family member) with €250,000 saved, first year',
    run: (v) => {
      const n = M.esNlv(v.f, v.mo); const ok = v.s >= n.total;
      return { verdict: true, head: [verdict(ok, 'Your savings cover the period', 'Your savings fall short'), m(n.total)],
        rows: [[`Per month for you (${Math.round(P.es.nlv.pctMain * 100)}% of Spain's IPREM index)`, m(n.main)], ['Per month per family member (100%)', m(n.perMember)], ['Per month in all', m(n.monthly)], gapRow(ok, m(Math.abs(v.s - n.total)))],
        alert: 'A regular income (a pension, rents) can replace savings: it must reach the same monthly amount. No work is allowed in Spain.',
        sources: 'Royal Decree 1155/2024, article 62; IPREM of Law 31/2022 (budget for 2023), the latest figure we found.' };
    },
  }),
  /* Spain, renewals. */
  es_renew: () => ({
    title: 'Spain: your renewal calendar', cta: 'When can I get permanent residence?',
    inputs: [{ id: 'k', label: 'Your permit', def: 0, choisir: 'Choose your permit', options: opts([[1, 'Non-lucrative'], [2, 'Digital nomad (permit)']]) }, MONTH('Month your permit started'), YEAR('Year your permit started')],
    exemple: () => 'Example for a permit that started in January 2026',
    run: (v) => {
      const s = M.ymd(v.ya, v.ma, 1); const r = M.esRenewal(s, v.k === 2 ? 'dnv' : 'nlv');
      return { head: ['Apply for renewal from', longDate(r.openFrom)],
        rows: [['Permit ends', longDate(r.end1)], ['Late filing still accepted until', longDate(r.graceUntil)], ['Renewed permit runs to', longDate(r.end2)], ['Five years of residence reached', longDate(r.longTerm)]],
        alert: v.k === 2 ? 'The renewed telework permit lasts 2 years, as long as the conditions still hold.' : `To renew a non-lucrative permit you must have lived in Spain more than ${P.es.nlv.minDaysPerYear} days in the calendar year.`,
        sources: 'Royal Decree 1155/2024, articles 61 and 64; Law 14/2013, article 74 quinquies. Dates counted from the first day of the month you entered.' };
    },
  }),
  /* Spain, long-term residence. */
  es_lt: () => ({
    title: 'Spain long-term residence: your date and your absences', cta: 'Your renewal calendar until then',
    inputs: [MONTH('Month your first permit started'), YEAR('Year your first permit started'), { id: 'l', label: 'Longest time away in one go', def: 2, unit: 'months', max: 60 }, { id: 'tt', label: 'Total time away over the 5 years', def: 4, unit: 'months', max: 60 }, { id: 'w', label: 'Away mainly for work?', def: 0, options: YESNO, avance: true }],
    exemple: () => 'Example for residence from January 2026, two months away at most, four in all',
    run: (v) => {
      const r = M.esLongTerm(M.ymd(v.ya, v.ma, 1), v.l, v.tt, v.w === 1);
      return { verdict: true, head: [verdict(r.ok, 'You can apply from', 'Your absences break the 5 years'), longDate(r.applyFrom)],
        rows: [['Five years reached on', longDate(r.eligibleOn)], [`Longest absence, limit ${P.es.longTerm.maxContinuousAbsenceMonths} months`, yes(r.okLongest)], [`Total absences, limit ${r.cap} months`, yes(r.okTotal)]],
        alert: `Apply in the ${P.es.longTerm.applyWindowMonths} months before your current permit ends.`,
        sources: 'Royal Decree 1155/2024, articles 176, 177 and 183.' };
    },
  }),
  /* Spain, TIE deadline. */
  es_tie: () => ({
    title: 'Spain: last day to ask for your residence card', cta: 'Your renewal calendar',
    inputs: [{ id: 'd', label: 'Day you entered Spain', def: 15, unit: 'day', max: 31 }, MONTH('Month you entered Spain'), YEAR('Year you entered Spain', 2025, 2027)],
    exemple: () => 'Example for an entry on 15 January 2026',
    run: (v) => {
      const e = M.ymd(v.ya, v.ma, dayIn(v.ya, v.ma, v.d));
      return { head: ['Ask for your card (TIE) by', longDate(M.esTieDeadline(e))], rows: [['You entered on', longDate(e)], ['Where', 'In person, at the police office for foreigners of your province']],
        alert: 'The request is made in person: book the police appointment as soon as you know your entry date.',
        sources: 'Royal Decree 1155/2024, article 63.5.' };
    },
  }),
  /* Spain, Beckham regime. */
  es_beckham: () => ({
    title: 'Spain inbound-worker regime: years and tax', cta: 'The telework visa that goes with it',
    inputs: [{ id: 'ry', label: 'Years you were tax resident in Spain, out of the last 5', def: 0, unit: 'years', max: 5 }, YEAR('Year you move to Spain', 2025, 2027), { id: 'sl', label: 'Your yearly salary', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for a first move to Spain in 2026 on €48,000 a year',
    run: (v) => {
      const b = M.esBeckham(v.ya, Math.round(v.ry), v.sl);
      return { verdict: true, head: [verdict(b.eligible, 'Income tax on that salary under the regime', `Not eligible: resident in the last ${P.es.beckham.priorNonResidentYears} years`), b.eligible ? m(b.tax) : '–'],
        rows: b.eligible ? [['Years covered', `${b.firstYear} to ${b.lastYear}`], [`Rate up to ${m(P.es.beckham.threshold)}`, `${Math.round(P.es.beckham.rateLow * 100)}%`], ['Rate above', `${Math.round(P.es.beckham.rateHigh * 100)}%`], ['Average rate', `${(b.rate * 100).toFixed(1)}%`]] : [['Condition', `No Spanish tax residence in the ${P.es.beckham.priorNonResidentYears} years before the move`]],
        alert: 'The regime is opted into with the tax agency, under a procedure set by the Finance Ministry. We do not compare it with the ordinary scale, which depends on your region.',
        sources: 'Law 35/2006 on personal income tax, article 93.' };
    },
  }),
  /* Spain, which door. */
  es_route: () => ({
    title: 'Moving to Spain: which visa fits you?', cta: 'Check the income for your household',
    inputs: [{ id: 'src', label: 'What you will live on', def: 0, choisir: 'Choose what you will live on', options: opts([[1, 'A salary from a firm abroad'], [2, 'Freelance clients abroad'], [3, 'A pension'], [4, 'Savings or rents']]) }, INCOME('Monthly amount'), PEOPLE()],
    exemple: () => 'Example for a couple on €4,000 a month',
    run: (v) => {
      const remote = v.src <= 2; const n = Math.max(1, Math.round(v.p));
      const need = remote ? M.esDnv('2026', n).monthly : M.esNlv(n - 1).monthly; const ok = v.r >= need;
      return { verdict: true, head: [remote ? 'Your route: the digital nomad visa' : 'Your route: the non-lucrative visa', ok ? 'Income enough' : 'Income too low'],
        rows: [['Monthly threshold for your household', m(need)], gapRow(ok, m(Math.abs(v.r - need))), ['Work in Spain allowed', remote ? 'Remote, for clients abroad' : 'No']],
        go: remote ? ['Spain digital nomad visa in detail', '/en/spain-digital-nomad-visa/'] : ['Spain non-lucrative visa in detail', '/en/spain-non-lucrative-visa/'],
        sources: 'Law 14/2013, article 74 bis; Royal Decree 1155/2024, articles 61 and 62.' };
    },
  }),
  /* Portugal, remote work visa. */
  pt_d8: () => ({
    title: 'Portugal remote work visa: your last 3 months', cta: 'Living on a pension instead? D7',
    inputs: [{ id: 'm1', label: 'Income, month 1', def: EX.r, unit: '€', max: 10_000_000 }, { id: 'm2', label: 'Income, month 2', def: EX.r, unit: '€', max: 10_000_000 }, { id: 'm3', label: 'Income, month 3', def: EX.r, unit: '€', max: 10_000_000 }],
    exemple: () => 'Example for €4,000 earned in each of the last three months',
    run: (v) => {
      const r = M.ptD8([v.m1, v.m2, v.m3]);
      return { verdict: true, head: [verdict(r.ok, 'Your average reaches the threshold', 'Your average is below the threshold'), m(r.avg)], rows: [[`Threshold: ${P.pt.d8Multiple} × ${m(P.pt.rmmg['2026'])}`, m(r.need)], gapRow(r.ok, m(Math.abs(r.avg - r.need))), ['National visa fee', m(P.pt.visaFee)]],
        sources: 'Ministry of Foreign Affairs visa portal (residence visa for remote work); Decree-Law 139/2025 (minimum wage 2026).' };
    },
  }),
  pt_d7: () => ({
    title: 'Portugal D7: does your passive income qualify?', cta: 'Remote work instead? Portugal digital nomad visa',
    inputs: [INCOME('Pension or passive income per month'), { id: 'ad', label: 'Other adults coming with you (spouse, partner)', def: EX.f, unit: 'adults', max: 10 }, { id: 'ch', label: 'Children under 18 coming with you', def: EX.k, unit: 'children', max: 12 }],
    exemple: () => 'Example for a couple, no children, on a pension of €4,000 a month',
    run: (v) => {
      const r = M.ptD7(v.r, v.ad, v.ch); const D = P.pt.d7; const pc = (x: number) => `${Math.round(x * 100)}%`;
      return { verdict: true, head: [verdict(r.ok, 'Your income reaches the minimum', 'Your income is below the minimum'), m(r.need) + ' a month'],
        rows: [[`You (${pc(D.pctFirstAdult)} of the minimum wage)`, m(r.main)], [`Each other adult (${pc(D.pctOtherAdult)})`, m(r.perAdult)], [`Each child under ${D.childUnderAge} (${pc(D.pctChild)})`, m(r.perChild)], gapRow(r.ok, m(Math.abs(v.r - r.need))), [`To show for ${D.months} months`, m(r.year)]],
        alert: 'A minimum, not a promise: a consulate can ask for more. We count the full minimum wage; the rule speaks of the wage after social security contributions, which is a little lower.',
        sources: 'Ordinance 1563/2007, articles 2(2) and 5(6), as published in the Diário da República on 11 December 2007; visa portal of the Ministry of Foreign Affairs; Decree-Law 139/2025 (minimum wage 2026).' };
    },
  }),
  pt_ifici: () => ({
    title: 'Portugal IFICI (new NHR): your years and tax', cta: 'Your visa calendar',
    inputs: [{ id: 'ry', label: 'Years you were tax resident in Portugal, out of the last 5', def: 0, unit: 'years', max: 5 }, { id: 'act', label: 'Is your job on the list (research, higher education, tech start-ups, qualified roles in listed firms)?', def: 1, options: YESNO }, YEAR('Year you become resident', 2024, 2027), { id: 'sl', label: 'Net employment or business income per year', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for a first move in 2026 with €48,000 of eligible income',
    run: (v) => {
      const r = M.ptIfici(v.ya, Math.round(v.ry), v.act === 1, v.sl);
      return { verdict: true, head: [verdict(r.eligible, `Tax at the special ${Math.round(P.pt.ifici.rate * 100)}% rate`, 'Not eligible'), r.eligible ? m(r.tax) : '–'], rows: r.eligible ? [['Years covered', `${r.firstYear} to ${r.lastYear}`], ['Register late?', 'The rate then runs only from the year you register']] : [['Why', v.act !== 1 ? 'Only listed activities qualify' : 'Resident in Portugal in the last 5 years']],
        alert: 'The old NHR regime is closed to newcomers; this is the regime that replaced it.',
        sources: 'Tax Benefits Statute, article 58-A.' };
    },
  }),
  pt_route: () => ({
    title: 'Portugal: D7 or digital nomad visa?', cta: 'Check the 3-month average',
    inputs: [{ id: 'src', label: 'What you will live on', def: 0, choisir: 'Choose what you will live on', options: opts([[1, 'Remote work'], [2, 'Pension, rents or dividends']]) }, INCOME('Monthly amount')],
    exemple: () => 'Example for €4,000 a month',
    run: (v) => {
      const remote = v.src === 1; const need = remote ? M.ptD8([v.r]).need : M.ptD7(v.r).need; const ok = v.r >= need;
      return { verdict: true, head: [remote ? 'Your route: remote work visa' : 'Your route: D7', ok ? 'Income enough' : 'Income too low'], rows: [['Monthly minimum', m(need)], gapRow(ok, m(Math.abs(v.r - need)))],
        go: remote ? ['Portugal digital nomad visa', '/en/portugal-digital-nomad-visa/'] : ['Portugal D7 visa', '/en/portugal-d7-visa/'],
        sources: 'Ministry of Foreign Affairs visa portal; Decree-Law 139/2025.' };
    },
  }),
  pt_cal: () => ({
    title: 'Portugal IFICI: the years left if you leave for a while', cta: 'Do you qualify for IFICI?',
    inputs: [YEAR('Year you became resident', 2024, 2027), { id: 'aw', label: 'Years spent tax resident elsewhere in between', def: 0, unit: 'years', max: 10 }],
    exemple: () => 'Example for residence from 2026, never away',
    run: (v) => {
      const last = v.ya + P.pt.ifici.years - 1; const away = Math.min(P.pt.ifici.years, Math.max(0, Math.round(v.aw)));
      return { head: [`Years taxed at ${Math.round(P.pt.ifici.rate * 100)}%`, `${P.pt.ifici.years - away} of ${P.pt.ifici.years}`], rows: [['Period runs', `${v.ya} to ${last}, consecutive`], ['Years lost while away', String(away)], ['After your return', `the regime resumes for the years left until ${last}`]],
        alert: 'The ten years are consecutive: a year spent resident elsewhere is not added at the end.',
        sources: 'Tax Benefits Statute, article 58-A, paragraphs 2 to 5.' };
    },
  }),
  /* Italy. */
  it_dnv: () => ({
    title: 'Italy digital nomad visa: your yearly income', cta: 'Not working? Elective residence',
    inputs: [{ id: 'y', label: 'Your yearly income from remote work', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for €48,000 a year',
    run: (v) => { const need = M.itDnvNeed(); const ok = v.y >= need;
      return { verdict: true, head: [verdict(ok, 'Above the threshold', 'Below the threshold'), m(need) + ' a year'], rows: [['Base: health-cost exemption level', m(P.it.dnv.base)], ['Multiplied by', String(P.it.dnv.multiple)], gapRow(ok, m(Math.abs(v.y - need))), ['Experience needed', `${P.it.dnv.minExperienceMonths} months`]],
        sources: 'Consulate General of Italy in London, digital nomad visa page.' }; },
  }),
  it_erv: () => ({
    title: 'Italy elective residence: income that counts', cta: 'Working remotely? Italy digital nomad visa',
    inputs: [{ id: 'pe', label: 'Pensions per year', def: EX.r * 12, unit: '€/year', max: 100_000_000 }, { id: 'rn', label: 'Rents and dividends per year', def: 0, unit: '€/year', max: 100_000_000 }, { id: 'wk', label: 'Salary or freelance income per year', def: 0, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for €48,000 a year of pensions, nothing else',
    run: (v) => { const need = M.itErvNeed(); const counts = v.pe + v.rn; const ok = counts >= need;
      return { verdict: true, head: [verdict(ok, 'Your passive income reaches the minimum', 'Your passive income is too low'), m(counts)], rows: [['Minimum per applicant', m(need)], ['Work income, not counted', m(v.wk)], gapRow(ok, m(Math.abs(counts - need)))],
        alert: 'This is the figure per applicant on the sheet we read. A consulate may ask for more for a spouse and children: ask yours.',
        sources: 'Consulate of Italy in Adelaide, elective residence checklist of 14 August 2026.' }; },
  }),
  /* Croatia. */
  hr_dn: () => ({
    title: 'Croatia digital nomad: what to show and what to pay', cta: 'Compare with other remote-work visas',
    inputs: [{ id: 'mo', label: 'Months you want to stay', def: 12, unit: 'months', max: 18 }, MEMBERS('Family members coming with you'), { id: 'w', label: 'Where you apply', def: 0, choisir: 'Choose where you apply', options: opts([[1, 'Police station in Croatia'], [2, 'Embassy or consulate']]) }],
    exemple: () => 'Example for a couple staying 12 months',
    run: (v) => { const r = M.hrNomad(v.mo, v.f); const f = M.hrFees(1 + Math.round(v.f), v.w === 2 ? 'mission' : 'police');
      return { head: [`Savings to show for ${r.months} months`, m(r.lump)], rows: [['Or a monthly income of', m(r.monthly)], ['Extra per family member, per month', m(r.perMember)], ['State fees for everyone', m(f.total)]],
        alert: `After the stay, a new digital nomad application waits ${P.hr.waitMonths} months.`,
        sources: 'Croatian Ministry of the Interior, temporary stay of digital nomads.' }; },
  }),
  /* Malaysia. */
  my_dr: () => ({
    title: 'Malaysia DE Rantau: eligibility and cost', cta: 'Compare with other remote-work visas',
    inputs: [{ id: 'te', label: 'Is your work in tech?', def: 0, choisir: 'Choose tech or not', options: opts([[1, 'Yes, tech'], [2, 'No, another field']]) }, { id: 'u', label: 'Yearly income', def: Math.round(M.fromEur(EX.r * 12, 'USD')), unit: 'US$/year', max: 100_000_000 }, MEMBERS('Dependants coming with you'), { id: 'mo', label: 'Length of the pass', def: 12, options: opts([[3, '3 months'], [6, '6 months'], [12, '12 months']]) }],
    exemple: () => 'Example for someone earning the equivalent of €48,000 a year, with a spouse, for 12 months',
    run: (v) => { const r = M.myDeRantau(v.te === 1, v.u, v.f, v.mo);
      return { verdict: true, head: [verdict(r.ok, 'Eligible. Total fees', 'Income too low'), r.ok ? m(r.total, 'MYR') : m(r.need, 'USD') + ' needed'], rows: [['Processing fees', m(r.processing, 'MYR')], [`Immigration pass, ${r.months} months, everyone`, m(r.pass, 'MYR')], gapRow(r.ok, m(Math.abs(v.u - r.need), 'USD'))],
        sources: 'MDEC, DE Rantau Pass FAQ version 11.0 of 1 November 2026.' }; },
  }),
  /* Thailand. */
  th_dtv: () => ({
    title: 'Thailand DTV: your bank balance', cta: 'Over 50? The retirement visa',
    inputs: [{ id: 'b', label: 'Your bank balance', def: thb(EX.s), unit: 'baht', max: 1e10 }],
    exemple: () => 'Example for savings of €250,000 converted to baht',
    run: (v) => { const r = M.thDtvOk(v.b);
      return { verdict: true, head: [verdict(r.ok, 'Above the minimum', 'Below the minimum'), m(r.need, 'THB')], rows: [gapRow(r.ok, m(Math.abs(v.b - r.need), 'THB')), ['Shown over', `the last ${P.th.dtv.proofMonths} months of statements`], ['Spouse and children', 'Each application shows the same amount']],
        sources: 'Royal Thai Embassy in Kuala Lumpur, DTV checklist (2024).' }; },
  }),
  th_oa: () => ({
    title: 'Thailand O-A retirement visa: do you qualify?', cta: 'Under 50? The DTV',
    inputs: [AGE(), { id: 'i', label: 'Pension or income per month', def: thb(EX.r), unit: 'baht', max: 1e9 }, { id: 'b', label: 'Deposit in a bank', def: thb(EX.s), unit: 'baht', max: 1e10 }, { id: 'h', label: 'Health insurance cover', def: 3_000_000, unit: 'baht', max: 1e10 }],
    exemple: () => 'Example for a 56-year-old with €4,000 a month and €250,000 saved, in baht',
    run: (v) => { const r = M.thOa(v.a, v.i, v.b, v.h);
      return { verdict: true, head: [verdict(r.ok, 'You meet the three conditions', 'A condition is missing'), r.ok ? 'Yes' : 'No'], rows: [[`Age ${P.th.oa.minAge} or more`, yes(r.ageOk)], [`${m(P.th.oa.minIncomeMonth, 'THB')} a month or ${m(P.th.oa.minDeposit, 'THB')} deposited`, yes(r.moneyOk)], [`Insurance of ${m(P.th.oa.minInsurance, 'THB')} or more`, yes(r.insOk)]],
        sources: 'Royal Thai Embassy in Doha, Non-Immigrant O-A (page of 12 April 2024).' }; },
  }),
  th_priv: () => ({
    title: 'Thailand Privilege: cost per year of each tier', cta: 'The retirement visa instead',
    inputs: [{ id: 'y', label: 'Years you plan to stay', def: 10, unit: 'years', max: 40 }],
    exemple: () => 'Example for a stay of 10 years',
    run: (v) => { const r = M.thPrivilege(v.y); const best = r[0];
      return { head: [`Cheapest for ${Math.round(v.y)} years: ${best.tier}`, m(best.cost, 'THB')], rows: r.map((t) => [`${t.tier} (${t.years}-year card) × ${t.blocks}`, `${m(t.cost, 'THB')}, ${m(t.perYear, 'THB')} a year`] as [string, string]),
        alert: 'A membership fee, not an investment: nothing is paid back. Prices per member as listed by Thailand Privilege.',
        sources: 'Thailand Privilege Card Co., membership packages.' }; },
  }),
  /* Mexico. */
  mx_tr: () => ({
    title: 'Mexico temporary residence: income or savings', cta: 'Retired? Permanent residence directly',
    inputs: [{ id: 'i', label: 'Monthly income or pension, after tax', def: mxn(EX.r), unit: 'MX$', max: 1e10 }, { id: 'b', label: 'Bank or investment balance kept over the last 12 months', def: mxn(EX.s), unit: 'MX$', max: 1e11 }],
    exemple: () => 'Example for €4,000 a month and €250,000 saved, in pesos',
    run: (v) => { const r = M.mxTemp(v.i, v.b);
      return { verdict: true, head: [verdict(r.ok, 'You meet the Washington consulate threshold', 'Below both thresholds'), r.ok ? 'Yes' : 'No'], rows: [[`Income ${m(P.mx.temp.minIncome, 'MXN')} a month for 6 months`, r.income ? 'Met' : `${m(r.gapIncome, 'MXN')} short`], [`Or balance ${m(P.mx.temp.minBalance, 'MXN')} over 12 months`, r.balance ? 'Met' : `${m(r.gapBalance, 'MXN')} short`], ['Visa fee', m(P.mx.fee, 'USD')]],
        alert: 'Each consulate sets its own figure: this is the sheet of the consulate in Washington for 2026.',
        sources: 'Embassy of Mexico in Washington, temporary resident requirements, 2026.' }; },
  }),
  mx_pr: () => ({
    title: 'Mexico permanent residence as a retiree', cta: 'Not yet 62? Temporary residence',
    inputs: [AGE(), { id: 'o', label: 'Officially retired (pension being paid)?', def: 1, options: YESNO }, { id: 'i', label: 'Pension per month, after tax', def: mxn(EX.r), unit: 'MX$', max: 1e10 }, { id: 'b', label: 'Average bank balance, last 12 months', def: mxn(EX.s), unit: 'MX$', max: 1e11 }],
    exemple: () => 'Example for a retired 56-year-old with €4,000 a month and €250,000 saved, in pesos',
    run: (v) => { const r = M.mxPerm(v.a, v.o === 1, v.i, v.b);
      return { verdict: true, head: [verdict(r.ok, 'You can apply directly', 'Not yet'), r.ok ? 'Yes' : 'No'], rows: [['Retired or 62 and over', yes(r.status)], [`Pension ${m(P.mx.perm.minIncome, 'MXN')} a month`, r.gapPension ? `${m(r.gapPension, 'MXN')} short` : 'Met'], [`Or balance ${m(P.mx.perm.minBalance, 'MXN')}`, r.gapBalance ? `${m(r.gapBalance, 'MXN')} short` : 'Met']],
        sources: 'Embassy of Mexico in Washington, permanent resident (retiree) requirements, 2026.' }; },
  }),
  /* UAE. */
  ae_res: () => ({
    title: 'Dubai: residence without a local employer', cta: 'Compare with other countries',
    inputs: [AGE(), { id: 'wy', label: 'Years you have worked', def: 30, unit: 'years', max: 70 }, { id: 'sl', label: 'Salary from an employer abroad', def: Math.round(M.fromEur(EX.r, 'USD')), unit: 'US$/month', max: 1e9 }, { id: 'ia', label: 'Yearly income, in UAE dirhams (retirement visa only)', def: 0, unit: 'dirhams/year', max: 1e10 }, { id: 'pa', label: 'Property you own, in dirhams', def: 0, unit: 'dirhams', max: 1e11, avance: true }, { id: 'sa', label: 'Savings, in dirhams', def: 0, unit: 'dirhams', max: 1e11, avance: true }],
    exemple: () => 'Example for a 56-year-old on a remote salary worth €4,000 a month',
    run: (v) => { const r = M.aeRoutes({ age: v.a, workYears: v.wy, salaryUsdMonth: v.sl, incomeAedYear: v.ia, propertyAed: v.pa, savingsAed: v.sa, dubai: true, remoteEmployer: v.sl > 0 });
      return { verdict: true, head: ['Route open to you', r.retired ? `Retirement visa (${P.ae.retired.years} years)` : r.remote ? `Remote work visa (${P.ae.remote.years} year)` : 'None yet'], rows: [[`Remote work: ${m(P.ae.remote.minSalaryUsd, 'USD')} a month`, yes(r.remote)], [`Retirement: aged ${P.ae.retired.minAge} and ${P.ae.retired.minWorkYears} years of work`, yes(r.retireBase)], [`Retirement money: ${m(r.incomeNeed, 'AED')} a year in Dubai, or property and savings of ${m(P.ae.retired.property, 'AED')} each`, yes(r.retireMoney)]],
        sources: 'UAE government portal: residence visa for working outside the UAE (7 August 2026) and for the retired (28 July 2026).' }; },
  }),
  /* Hubs. */
  remote: () => ({
    title: 'Remote-work visas your income reaches', cta: 'Every route, remote work and pension',
    inputs: [INCOME('Your monthly income from remote work'), PEOPLE()],
    exemple: () => 'Example for a couple on €4,000 a month',
    run: (v) => { const r = M.match(v.r, Math.max(1, Math.round(v.p)), 'remote', 99);
      return { verdict: true, head: ['Remote-work visas reached', `${r.filter((x) => x.ok).length} of ${r.length}`], rows: r.map((x) => [`${x.country}: ${m(x.need)} a month`, x.ok ? 'Reached' : `${m(-x.margin)} short`] as [string, string]),
        alert: 'Family add-ons are counted where the official text gives them (Spain, Croatia); elsewhere the figure is for one person.',
        sources: `Each programme's official page; European Central Bank reference rates of ${longDate(P.fx.date)}.` }; },
  }),
  retire: () => ({
    title: 'Retirement visas your pension opens', cta: 'Every route, remote work and pension',
    inputs: [INCOME('Your pension per month'), AGE(), PEOPLE()],
    exemple: () => 'Example for a couple, 56, on a €4,000 pension',
    run: (v) => { const r = M.match(v.r, Math.max(1, Math.round(v.p)), 'passive', v.a);
      return { verdict: true, head: ['Retirement and passive-income visas reached', `${r.filter((x) => x.ok).length} of ${r.length}`], rows: r.map((x) => [`${x.country}, ${x.name}`, x.ok ? 'Reached' : !x.ageOk ? `From age ${x.minAge}` : `${m(-x.margin)} short`] as [string, string]),
        sources: `Each programme's official page; European Central Bank reference rates of ${longDate(P.fx.date)}.` }; },
  }),
};

/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(SPECS);

export function getSpec(kind: string, _lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  return f();
}
