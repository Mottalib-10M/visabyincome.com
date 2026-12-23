/** The tool of each page (RECETTE §9.3): one spec per page, one question per tool. Every figure comes from the engine
 *  (lib/engine/index.ts) and params-2026.json; law references go in `sources`, folded, never in the result lines. */
import type { MiniSpec, MiniInput, MiniOut, Ensuite } from './mini-types';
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
/** One way to count the household on every page (testers of 27/11: "you included" here, "other adults" there). */
const PEOPLE = (): MiniInput => ({ id: 'p', label: 'People moving, you included', def: 1 + EX.f + EX.k, unit: 'people', max: 12, remember: 'vbi-foyer' });
const others = (p: number) => Math.max(0, Math.round(p) - 1);
/** Dates of the example: counted back from today (a fixed date already past made the deadline look missed). */
const MONTH = (label: string, joursAvant: number): MiniInput => ({ id: 'ma', label, def: EX.ma, options: opts(MONTHS.map((x, i) => [i + 1, x])), dateExemple: { joursAvant, partie: 'm' } });
const YEAR = (label: string, from = 2019, to = 2027, joursAvant?: number): MiniInput => ({ id: 'ya', label, def: EX.ya, liste: true, options: opts(Array.from({ length: to - from + 1 }, (_, i) => [from + i, String(from + i)])), ...(joursAvant != null ? { dateExemple: { joursAvant, partie: 'a' as const } } : {}) });
const AGE = (): MiniInput => ({ id: 'a', label: 'Your age', def: EX.a, unit: 'years', max: 110, remember: 'vbi-age' });
/** The answer in big type (testers of 26/11: the threshold was big, the verdict small and grey). */
const yesNo = (ok: boolean, gap: number, c?: M.Cur) => (ok ? `Yes, ${m(gap, c)} to spare` : `No, ${m(gap, c)} short`);
const thb = (eur: number) => Math.round(M.fromEur(eur, 'THB'));
const mxn = (eur: number) => Math.round(M.fromEur(eur, 'MXN'));
const S = P.sources;
const lien = (label: string, url: string): [string, string] => [`${label} →`, url];
const COMPARE: Ensuite = { texte: 'See which visas your income reaches in other countries.', lien: lien('Compare every visa', '/en/') };
const RETIRE: Ensuite = { texte: 'See which retirement visas your pension reaches.', lien: lien('Retirement visas compared', '/en/best-places-to-retire-to-in-the-world/') };
const REMOTE: Ensuite = { texte: 'See which remote-work visas your income reaches.', lien: lien('Remote-work visas compared', '/en/remote-work-visa/') };
const PEOPLE_WORD = (n: number) => `${n} ${n === 1 ? 'person' : 'people'}`;

/** Comparison list (home and the two hubs): the next step is the page of the best programme reached, or the closest one. */
function liste(r: ReturnType<typeof M.match>, what: string, v: Record<string, number>, rows: Array<[string, string]>, other?: string): MiniOut {
  const ok = r.filter((x) => x.ok); const near = r.filter((x) => x.ageOk && !x.ok).sort((a, b) => b.margin - a.margin)[0];
  const best = ok[0];
  return { verdict: true, reponse: ok.length ? `${ok.length} of the ${r.length} ${what} reached` : `None of the ${r.length} ${what} reached`,
    head: ['Checked for', `${m(v.r)} a month, ${PEOPLE_WORD(Math.max(1, Math.round(v.p)))}`], rows, note: other,
    ensuite: best ? { texte: `Read what ${best.country} asks besides income: documents, fees, where to apply.`, lien: lien(`${best.country}, ${best.name}`, `/en/${best.page}/`) }
      : near ? { texte: `Closest: ${near.country}, ${m(-near.margin)} short.`, lien: lien(`${near.country}, ${near.name}`, `/en/${near.page}/`) } : COMPARE };
}

const SPECS: Record<string, () => MiniSpec> = {
  /* Home: which visas without investment does my income reach? */
  match: () => ({
    title: 'Which visas does your income reach?', cta: 'See every programme and its source',
    inputs: [INCOME('Your monthly income'), PEOPLE(), AGE(), { id: 't', label: 'Where the money comes from', def: 3, options: opts([[1, 'Remote work (salary or freelance)'], [2, 'Pension or savings'], [3, 'Not sure: show both']]) }],
    exemple: () => P.exemple.description.en,
    ensuite: COMPARE,
    run: (v) => {
      const kind = v.t === 1 ? 'remote' : v.t === 2 ? 'passive' : 'all';
      const r = M.match(v.r, Math.max(1, Math.round(v.p)), kind, v.a);
      const rest = M.PROGRAMMES.length - r.length;
      const what = kind === 'remote' ? 'remote-work visas' : kind === 'passive' ? 'pension and savings visas' : 'visas';
      return { ...liste(r, what, v, r.map((x) => [`${x.country}, ${x.name}`, x.ok ? `Yes, ${m(x.margin)} to spare` : !x.ageOk ? `No, from age ${x.minAge}` : `No, ${m(-x.margin)} short`] as [string, string]),
        kind === 'all' ? undefined : `${rest} more visas are for ${kind === 'remote' ? 'pensions and savings' : 'remote work'}: choose "Not sure: show both" to see them.`),
        sources: `Thresholds in euros: amounts set in other currencies are converted at the European Central Bank reference rates of ${longDate(P.fx.date)}. Each programme's official page is listed on its own page.` };
    },
  }),
  /* Spain, telework visa: income for the household, 2026 or 2027. */
  es_dnv: () => ({
    title: 'Spain digital nomad visa: income your household needs', cta: 'Not working? Non-lucrative visa (no work allowed)',
    inputs: [PEOPLE(), { id: 'y', label: 'Year you apply', def: 2026, decisif: true, help: 'From 1 January 2027 the threshold follows the 2027 minimum wage.', options: opts([[2026, '2026'], [2027, '2027']]) }, INCOME('Your monthly income from remote work')],
    exemple: () => 'Example for a couple applying in 2026 on €4,000 a month',
    ensuite: COMPARE,
    run: (v) => {
      const y = v.y === 2027 ? '2027' : '2026'; const d = M.esDnv(y, v.p); const d12 = M.esDnv(y, v.p, 'month12');
      const ok = v.r >= d.monthly; const ok12 = v.r >= d12.monthly; const D = P.es.dnv;
      const next = y === '2026' ? M.esDnv('2027', v.p).monthly : 0;
      return { verdict: true, reponse: yesNo(ok, Math.abs(v.r - d.monthly)), head: [`Threshold in ${y}`, m(d.monthly) + ' a month'],
        rows: [['If your consulate counts the wage over 12 months', `${m(d12.monthly)}: ${ok12 ? 'yes' : 'no'}, ${m(Math.abs(v.r - d12.monthly))} ${ok12 ? 'to spare' : 'short'}`], ...(next ? [['Applying from 1 January 2027', `${m(next)}: ${v.r >= next ? 'yes' : 'no'}`] as [string, string]] : [])],
        note: `Income is not enough on its own: you also need a degree or ${D.minExperienceYears} years of experience, at least ${D.minRelationMonths} months with your employer or clients, and a company active for at least ${D.minCompanyYears} year.`,
        details: [['You (200% of the minimum wage)', m(d.main)], ...(d.first ? [['First family member (75%)', m(d.first)] as [string, string]] : []), ...(d.others ? [['Each further member (25%)', m(d.others / Math.max(1, Math.round(v.p) - 2))] as [string, string]] : []), [`Minimum wage ${y}`, `${m(d.base)} a month, paid 14 times`]],
        ensuite: ok ? { texte: 'Apply for the visa at the Spanish consulate for where you live; if you are already in Spain legally, ask the Large Companies Unit for the permit.', lien: lien('Large Companies Unit: questions and answers', S.esUge.url) } : COMPARE,
        sources: 'Law 14/2013 as amended by Law 28/2022; FAQ of the Large Companies Unit, question 19; Royal Decrees 126/2026 and 1013/2026.' };
    },
    memeEnsuite: 'The step follows yes or no (set in run); the year only moves the amount.',
  }),
  /* Spain, non-lucrative visa: money to show for the permit. */
  es_nlv: () => ({
    title: 'Spain non-lucrative visa: money to show', cta: 'Renewal dates once you live there',
    inputs: [PEOPLE(), { id: 'mo', label: 'Period to cover', def: 12, decisif: true, options: opts([[12, 'First year (initial permit)'], [24, 'Two years (renewal)']]) }, { id: 's', label: 'Savings you can show', def: EX.s, unit: '€', max: 100_000_000 }],
    exemple: () => 'Example for a couple with €250,000 saved, first year',
    ensuite: COMPARE,
    run: (v) => {
      const n = M.esNlv(others(v.p), v.mo); const ok = v.s >= n.total;
      return { verdict: true, reponse: yesNo(ok, Math.abs(v.s - n.total)), head: [`Savings to show for ${v.mo} months`, m(n.total)],
        rows: [['Per month for your household', m(n.monthly)]],
        note: 'A regular income (a pension, rents) can replace savings: it must reach the same monthly amount. No work is allowed in Spain.',
        details: [[`Per month for you (${Math.round(P.es.nlv.pctMain * 100)}% of Spain's IPREM index)`, m(n.main)], ['Per month per family member (100%)', m(n.perMember)]],
        ensuite: ok ? { texte: 'Apply for the visa at the Spanish consulate for where you live; the London consulate publishes its list of documents.', lien: lien('Spanish consulate in London: non-lucrative visa', S.esLondonNlv.url) }
          : { texte: 'Working remotely for a firm or clients abroad? The digital nomad visa counts work income.', lien: lien('Spain digital nomad visa', '/en/spain-digital-nomad-visa/') },
        sources: 'Royal Decree 1155/2024, article 62; IPREM of Law 31/2022 (budget for 2023), the latest figure we found.' };
    },
    memeEnsuite: 'The step follows yes or no (set in run); the period only moves the amount.',
  }),
  /* Spain, renewals. */
  es_renew: () => ({
    title: 'Spain: your renewal calendar', cta: 'When can I get permanent residence?',
    inputs: [{ id: 'k', label: 'Your permit', def: 0, choisir: 'Choose your permit', options: opts([[1, 'Non-lucrative'], [2, 'Digital nomad (permit)']]) }, MONTH('Month your permit started', 300), YEAR('Year your permit started', 2019, 2027, 300)],
    exemple: (v) => `Example for a permit that started in ${MONTHS[(v.ma || 1) - 1]} ${v.ya}`,
    ensuite: { texte: 'Put the first date in your calendar: the renewal is asked in that window.', lien: lien('Immigration Regulation (BOE)', S.esRd1155.url) },
    run: (v) => {
      const s = M.ymd(v.ya, v.ma, 1); const r = M.esRenewal(s, v.k === 2 ? 'dnv' : 'nlv');
      return { head: ['Apply for renewal from', longDate(r.openFrom)],
        rows: [['Permit ends', longDate(r.end1)], ['Late filing still accepted until', longDate(r.graceUntil)], ['Renewed permit runs to', longDate(r.end2)]],
        note: v.k === 2 ? 'The renewed telework permit lasts 2 years, as long as the conditions still hold.' : `To renew a non-lucrative permit you must have lived in Spain more than ${P.es.nlv.minDaysPerYear} days in the calendar year.`,
        details: [['Five years of residence reached', longDate(r.longTerm)]],
        sources: 'Royal Decree 1155/2024, articles 61 and 64; Law 14/2013, article 74 quinquies. Dates counted from the first day of the month you entered.' };
    },
  }),
  /* Spain, long-term residence. */
  es_lt: () => ({
    title: 'Spain long-term residence: your date and your absences', cta: 'Your renewal calendar until then',
    inputs: [MONTH('Month your first permit started', 1400), YEAR('Year your first permit started', 2019, 2027, 1400), { id: 'l', label: 'Longest time away in one go', def: 2, unit: 'months', max: 60 }, { id: 'tt', label: 'Total time away over the 5 years', def: 4, unit: 'months', max: 60 }, { id: 'w', label: 'Away mainly for work?', def: 0, options: YESNO, decisif: true }],
    exemple: (v) => `Example for residence from ${MONTHS[(v.ma || 1) - 1]} ${v.ya}, two months away at most, four in all`,
    ensuite: { texte: `Apply in the ${P.es.longTerm.applyWindowMonths} months before your current permit ends.`, lien: lien('Immigration Regulation (BOE)', S.esRd1155.url) },
    run: (v) => {
      const r = M.esLongTerm(M.ymd(v.ya, v.ma, 1), v.l, v.tt, v.w === 1);
      return { verdict: true, reponse: r.ok ? `Yes, from ${longDate(r.applyFrom)}` : 'No: your absences break the 5 years', head: ['Five years reached on', longDate(r.eligibleOn)],
        rows: [[`Longest absence, limit ${P.es.longTerm.maxContinuousAbsenceMonths} months`, yes(r.okLongest)], [`Total absences, limit ${r.cap} months`, yes(r.okTotal)]],
        ensuite: r.ok ? { texte: `Apply from ${longDate(r.applyFrom)}, in the ${P.es.longTerm.applyWindowMonths} months before your current permit ends.`, lien: lien('Immigration Regulation (BOE)', S.esRd1155.url) }
          : { texte: 'Keep renewing your current permit in the meantime.', lien: lien('Your renewal calendar', '/en/residency-in-spain/') },
        sources: 'Royal Decree 1155/2024, articles 176, 177 and 183.' };
    },
  }),
  /* Spain, TIE deadline. */
  es_tie: () => ({
    title: 'Spain: last day to ask for your residence card', cta: 'Your renewal calendar',
    inputs: [{ id: 'd', label: 'Day you entered Spain', def: 15, unit: 'day', max: 31, dateExemple: { joursAvant: 10, partie: 'j' } }, MONTH('Month you entered Spain', 10), YEAR('Year you entered Spain', 2025, 2027, 10)],
    exemple: (v) => `Example for an entry on ${Math.round(v.d)} ${MONTHS[(v.ma || 1) - 1]} ${v.ya}`,
    ensuite: { texte: 'Book your appointment at the police office for foreigners of your province before that date: the card is asked for in person.', lien: lien('Immigration Regulation (BOE)', S.esRd1155.url) },
    run: (v) => {
      const e = M.ymd(v.ya, v.ma, dayIn(v.ya, v.ma, v.d));
      return { head: ['Ask for your card (TIE) by', longDate(M.esTieDeadline(e))], rows: [['You entered on', longDate(e)], ['Where', 'In person, at the police office for foreigners of your province']],
        sources: 'Royal Decree 1155/2024, article 63.5.' };
    },
  }),
  /* Spain, Beckham regime. */
  es_beckham: () => ({
    title: 'Spain inbound-worker regime: years and tax', cta: 'The telework visa that goes with it',
    inputs: [{ id: 'ry', label: 'Years you were tax resident in Spain, out of the last 5', def: 0, unit: 'years', max: 5 }, YEAR('Year you move to Spain', 2025, 2027), { id: 'sl', label: 'Your yearly salary', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for a first move to Spain in 2026 on €48,000 a year',
    ensuite: { texte: 'You opt into the regime with the Spanish tax agency, under the procedure set by the Finance Ministry.', lien: lien('Income tax law (BOE)', S.esIrpf.url) },
    run: (v) => {
      const b = M.esBeckham(v.ya, Math.round(v.ry), v.sl);
      return { verdict: true, reponse: b.eligible ? `Yes: ${m(b.tax)} income tax a year` : 'No, not eligible', head: b.eligible ? ['Years covered', `${b.firstYear} to ${b.lastYear}`] : ['Condition', `No Spanish tax residence in the ${P.es.beckham.priorNonResidentYears} years before the move`],
        rows: b.eligible ? [['Average rate', `${(b.rate * 100).toFixed(1)}%`]] : [],
        details: b.eligible ? [[`Rate up to ${m(P.es.beckham.threshold)}`, `${Math.round(P.es.beckham.rateLow * 100)}%`], ['Rate above', `${Math.round(P.es.beckham.rateHigh * 100)}%`]] : undefined,
        ensuite: b.eligible ? undefined : { texte: 'Without the regime, the ordinary income tax scale applies; it depends on your region.' },
        note: b.eligible ? 'We do not compare it with the ordinary scale, which depends on your region.' : undefined,
        sources: 'Law 35/2006 on personal income tax, article 93.' };
    },
  }),
  /* Spain, which door. */
  es_route: () => ({
    title: 'Moving to Spain: which visa fits you?', cta: 'Check the income for your household',
    inputs: [{ id: 'src', label: 'What you will live on', def: 0, choisir: 'Choose what you will live on', options: opts([[1, 'A salary from a firm abroad'], [2, 'Freelance clients abroad'], [3, 'A pension'], [4, 'Savings or rents']]) }, INCOME('Monthly amount'), PEOPLE()],
    exemple: () => 'Example for a couple on €4,000 a month',
    ensuite: COMPARE,
    run: (v) => {
      const remote = v.src <= 2; const n = Math.max(1, Math.round(v.p));
      const need = remote ? M.esDnv(M.esYearOn(), n).monthly : M.esNlv(n - 1).monthly; const ok = v.r >= need;
      const visa = remote ? 'digital nomad visa' : 'non-lucrative visa';
      return { verdict: true, reponse: `${remote ? 'Digital nomad visa' : 'Non-lucrative visa'}: ${ok ? `${m(v.r - need)} to spare` : `${m(need - v.r)} short`}`, head: ['Monthly threshold for your household', m(need)],
        rows: [['Work in Spain allowed', remote ? 'Remote, for clients abroad' : 'No']],
        ensuite: ok ? { texte: `Check the other conditions of the ${visa} and where to apply.`, lien: lien(`Spain ${visa}`, remote ? '/en/spain-digital-nomad-visa/' : '/en/spain-non-lucrative-visa/') } : COMPARE,
        sources: 'Law 14/2013, article 74 bis; Royal Decree 1155/2024, articles 61 and 62.' };
    },
  }),
  /* Portugal, remote work visa. */
  pt_d8: () => ({
    title: 'Portugal remote work visa: your last 3 months', cta: 'Living on a pension instead? D7',
    inputs: [{ id: 'm1', label: 'Income, month 1', def: EX.r, unit: '€', max: 10_000_000 }, { id: 'm2', label: 'Income, month 2', def: EX.r, unit: '€', max: 10_000_000 }, { id: 'm3', label: 'Income, month 3', def: EX.r, unit: '€', max: 10_000_000 }],
    exemple: () => 'Example for €4,000 earned in each of the last three months',
    ensuite: COMPARE,
    run: (v) => {
      const r = M.ptD8([v.m1, v.m2, v.m3]);
      return { verdict: true, reponse: yesNo(r.ok, Math.abs(r.avg - r.need)), head: ['Your 3-month average', m(r.avg)], rows: [['Threshold', m(r.need)], ['National visa fee', m(P.pt.visaFee)]],
        details: [['Threshold', `${P.pt.d8Multiple} × the 2026 minimum wage of ${m(P.pt.rmmg['2026'])}`]],
        ensuite: r.ok ? { texte: 'Apply for the residence visa at the Portuguese consulate for where you live. It is valid for two entries over four months; the residence permit is then asked from AIMA.', lien: lien('Portuguese visa portal: documents', S.ptMneResidency.url) } : REMOTE,
        sources: 'Ministry of Foreign Affairs visa portal (residence visa for remote work); Decree-Law 139/2025 (minimum wage 2026).' };
    },
  }),
  pt_d7: () => ({
    title: 'Portugal D7: does your passive income qualify?', cta: 'Remote work instead? Portugal digital nomad visa',
    inputs: [INCOME('Pension or passive income per month'), PEOPLE(), { id: 'ch', label: 'Of whom children under 18', def: EX.k, unit: 'children', max: 12 }],
    exemple: () => 'Example for a couple, no children, on a pension of €4,000 a month',
    ensuite: RETIRE,
    run: (v) => {
      const ch = Math.min(Math.max(0, Math.round(v.ch)), others(v.p)); const ad = others(v.p) - ch;
      const r = M.ptD7(v.r, ad, ch); const D = P.pt.d7; const pc = (x: number) => `${Math.round(x * 100)}%`;
      return { verdict: true, reponse: yesNo(r.ok, Math.abs(v.r - r.need)), head: ['Minimum for your household', m(r.need) + ' a month'],
        rows: [[`Over ${D.months} months your income must add up to`, m(r.year)]],
        note: 'The legal minimum for the visa, not the cost of living. A consulate can ask for more. We count the full minimum wage; the rule speaks of the wage after social security contributions, which is a little lower.',
        details: [[`You (${pc(D.pctFirstAdult)} of the minimum wage)`, m(r.main)], ...(ad ? [[`Each other adult (${pc(D.pctOtherAdult)})`, m(r.perAdult)] as [string, string]] : []), ...(ch ? [[`Each child under ${D.childUnderAge} (${pc(D.pctChild)})`, m(r.perChild)] as [string, string]] : [])],
        ensuite: r.ok ? { texte: 'Apply for the residence visa at the Portuguese consulate for where you live. It is valid for two entries over four months; the residence permit is then asked from AIMA.', lien: lien('Portuguese visa portal: documents', S.ptMneResidency.url) } : RETIRE,
        sources: 'Ordinance 1563/2007, articles 2(2) and 5(6), as published in the Diário da República on 11 December 2007; visa portal of the Ministry of Foreign Affairs; Decree-Law 139/2025 (minimum wage 2026).' };
    },
  }),
  pt_ifici: () => ({
    title: 'Portugal IFICI (new NHR): your years and tax', cta: 'Your visa calendar',
    inputs: [{ id: 'ry', label: 'Years you were tax resident in Portugal, out of the last 5', def: 0, unit: 'years', max: 5 }, { id: 'act', label: 'Is your job on the list (research, higher education, tech start-ups, qualified roles in listed firms)?', def: 1, options: YESNO, decisif: true }, YEAR('Year you become resident', 2024, 2027), { id: 'sl', label: 'Net employment or business income per year', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for a first move in 2026 with €48,000 of eligible income',
    ensuite: { texte: 'Check the list of activities in the IFICI rules before you move.', lien: lien('Portuguese tax portal: IFICI', S.ptEbf58a.url) },
    run: (v) => {
      const r = M.ptIfici(v.ya, Math.round(v.ry), v.act === 1, v.sl);
      return { verdict: true, reponse: r.eligible ? `Yes: ${m(r.tax)} tax a year at ${Math.round(P.pt.ifici.rate * 100)}%` : 'No, not eligible', head: r.eligible ? ['Years covered', `${r.firstYear} to ${r.lastYear}`] : ['Why', v.act !== 1 ? 'Only listed activities qualify' : 'Resident in Portugal in the last 5 years'], rows: [],
        note: 'The old NHR regime is closed to newcomers; this is the regime that replaced it.',
        ensuite: r.eligible ? { texte: 'Register for the regime in the year you become resident: registering later, the 20% rate runs only from the year you register.', lien: lien('Portuguese tax portal: IFICI', S.ptEbf58a.url) }
          : v.act !== 1 ? undefined : { texte: 'The regime needs 5 years without Portuguese tax residence before the move.', lien: lien('Portuguese tax portal: IFICI', S.ptEbf58a.url) },
        sources: 'Tax Benefits Statute, article 58-A.' };
    },
  }),
  pt_route: () => ({
    title: 'Portugal: D7 or digital nomad visa?', cta: 'Check the 3-month average',
    inputs: [{ id: 'src', label: 'What you will live on', def: 0, choisir: 'Choose what you will live on', options: opts([[1, 'Remote work'], [2, 'Pension, rents or dividends']]) }, INCOME('Monthly amount')],
    exemple: () => 'Example for €4,000 a month',
    ensuite: COMPARE,
    run: (v) => {
      const remote = v.src === 1; const need = remote ? M.ptD8([v.r]).need : M.ptD7(v.r).need; const ok = v.r >= need;
      return { verdict: true, reponse: `${remote ? 'Remote work visa' : 'D7'}: ${ok ? `${m(v.r - need)} to spare` : `${m(need - v.r)} short`}`, head: ['Monthly minimum for one person', m(need)], rows: [],
        ensuite: ok ? { texte: `Check the other conditions of the ${remote ? 'remote work visa' : 'D7'} and where to apply.`, lien: remote ? lien('Portugal digital nomad visa', '/en/portugal-digital-nomad-visa/') : lien('Portugal D7 visa', '/en/portugal-d7-visa/') } : COMPARE,
        sources: 'Ministry of Foreign Affairs visa portal; Decree-Law 139/2025.' };
    },
  }),
  pt_cal: () => ({
    title: 'Portugal IFICI: the years left if you leave for a while', cta: 'Do you qualify for IFICI?',
    inputs: [YEAR('Year you became resident', 2024, 2027), { id: 'aw', label: 'Years spent tax resident elsewhere in between', def: 0, unit: 'years', max: 10 }],
    exemple: () => 'Example for residence from 2026, never away',
    ensuite: { texte: 'Check first that you qualify for the regime.', lien: lien('Portugal IFICI (new NHR)', '/en/nhr-portugal/') },
    run: (v) => {
      const last = v.ya + P.pt.ifici.years - 1; const away = Math.min(P.pt.ifici.years, Math.max(0, Math.round(v.aw)));
      return { head: [`Years taxed at ${Math.round(P.pt.ifici.rate * 100)}%`, `${P.pt.ifici.years - away} of ${P.pt.ifici.years}`], rows: [['Period runs', `${v.ya} to ${last}, consecutive`], ['Years lost while away', String(away)]],
        note: `The ten years are consecutive: a year spent resident elsewhere is not added at the end. After your return, the regime resumes for the years left until ${last}.`,
        sources: 'Tax Benefits Statute, article 58-A, paragraphs 2 to 5.' };
    },
  }),
  /* Italy. */
  it_dnv: () => ({
    title: 'Italy digital nomad visa: your yearly income', cta: 'Not working? Elective residence',
    inputs: [{ id: 'y', label: 'Your yearly income from remote work', def: EX.r * 12, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for €48,000 a year',
    ensuite: REMOTE,
    run: (v) => { const need = M.itDnvNeed(); const ok = v.y >= need;
      return { verdict: true, reponse: yesNo(ok, Math.abs(v.y - need)), head: ['Threshold', m(need) + ' a year'], rows: [['Experience needed', `${P.it.dnv.minExperienceMonths} months`]],
        details: [['Base: health-cost exemption level', m(P.it.dnv.base)], ['Multiplied by', String(P.it.dnv.multiple)]],
        ensuite: ok ? { texte: 'Apply at the Italian consulate for where you live; the London consulate lists the documents.', lien: lien('Consulate General of Italy in London', S.itLondon.url) } : REMOTE,
        sources: 'Consulate General of Italy in London, digital nomad visa page.' }; },
  }),
  it_erv: () => ({
    title: 'Italy elective residence: income that counts', cta: 'Working remotely? Italy digital nomad visa',
    inputs: [{ id: 'pe', label: 'Pensions per year', def: EX.r * 12, unit: '€/year', max: 100_000_000 }, { id: 'rn', label: 'Rents and dividends per year', def: 0, unit: '€/year', max: 100_000_000 }, { id: 'wk', label: 'Salary or freelance income per year', def: 0, unit: '€/year', max: 100_000_000 }],
    exemple: () => 'Example for €48,000 a year of pensions, nothing else',
    ensuite: RETIRE,
    run: (v) => { const need = M.itErvNeed(); const counts = v.pe + v.rn; const ok = counts >= need;
      return { verdict: true, reponse: yesNo(ok, Math.abs(counts - need)), head: ['Passive income counted', m(counts) + ' a year'], rows: [['Minimum per applicant', m(need)], ['Work income, not counted', m(v.wk)]],
        note: 'This is the figure per applicant on the sheet we read. A consulate may ask for more for a spouse and children: ask yours.',
        ensuite: ok ? { texte: 'Apply at the Italian consulate for where you live; the London consulate lists the income that counts and the documents.', lien: lien('Consulate General of Italy in London', S.itLondonErv.url) } : RETIRE,
        sources: 'Consulate of Italy in Adelaide, elective residence checklist of 14 August 2026.' }; },
  }),
  /* Croatia. */
  hr_dn: () => ({
    title: 'Croatia digital nomad: what to show and what to pay', cta: 'Compare with other remote-work visas',
    inputs: [{ id: 'mo', label: 'Months you want to stay', def: 12, unit: 'months', max: 18 }, PEOPLE(), { id: 'w', label: 'Where you apply', def: 0, choisir: 'Choose where you apply', options: opts([[1, 'Police station in Croatia'], [2, 'Embassy or consulate']]) }],
    exemple: () => 'Example for a couple staying 12 months',
    ensuite: { texte: 'Apply at the place you chose and pay the fees shown; the Ministry of the Interior lists the documents.', lien: lien('Croatian Ministry of the Interior', S.hrMup.url) },
    run: (v) => { const r = M.hrNomad(v.mo, others(v.p)); const f = M.hrFees(Math.max(1, Math.round(v.p)), v.w === 2 ? 'mission' : 'police');
      return { head: [`Savings to show for ${r.months} months`, m(r.lump)], rows: [['Or a monthly income of', m(r.monthly)], ['State fees for everyone', m(f.total)]],
        details: [['Extra per family member, per month', m(r.perMember)]],
        note: `After the stay, a new digital nomad application waits ${P.hr.waitMonths} months.`,
        sources: 'Croatian Ministry of the Interior, temporary stay of digital nomads.' }; },
  }),
  /* Malaysia. */
  my_dr: () => ({
    title: 'Malaysia DE Rantau: eligibility and cost', cta: 'Compare with other remote-work visas',
    inputs: [{ id: 'te', label: 'Is your work in tech?', def: 0, choisir: 'Choose tech or not', options: opts([[1, 'Yes, tech'], [2, 'No, another field']]) }, { id: 'u', label: 'Yearly income', def: Math.round(M.fromEur(EX.r * 12, 'USD')), unit: 'US$/year', max: 100_000_000 }, PEOPLE(), { id: 'mo', label: 'Length of the pass', def: 12, liste: true, options: opts([[3, '3 months'], [6, '6 months'], [12, '12 months']]) }],
    exemple: () => 'Example for someone earning the equivalent of €48,000 a year, with a spouse, for 12 months',
    ensuite: REMOTE,
    run: (v) => { const r = M.myDeRantau(v.te === 1, v.u, others(v.p), v.mo);
      return { verdict: true, reponse: r.ok ? `Yes: ${m(r.total, 'MYR')} in fees` : `No, ${m(r.need - v.u, 'USD')} a year short`, head: ['Income needed', m(r.need, 'USD') + ' a year'], rows: r.ok ? [['Processing fees', m(r.processing, 'MYR')], [`Immigration pass, ${r.months} months, everyone`, m(r.pass, 'MYR')]] : [],
        ensuite: r.ok ? { texte: 'Apply to MDEC, which runs the DE Rantau Pass; its FAQ lists the documents.', lien: lien('MDEC: DE Rantau Pass FAQ', S.myDeRantau.url) } : REMOTE,
        sources: 'MDEC, DE Rantau Pass FAQ version 11.0 of 1 November 2026.' }; },
    memeEnsuite: 'The step follows yes or no (set in run); the length of the pass only moves the fees.',
  }),
  /* Thailand. */
  th_dtv: () => ({
    title: 'Thailand DTV: your bank balance', cta: 'Over 50? The retirement visa',
    inputs: [{ id: 'b', label: 'Your bank balance', def: thb(EX.s), unit: 'baht', max: 1e10 }],
    exemple: () => 'Example for savings of €250,000 converted to baht',
    ensuite: REMOTE,
    run: (v) => { const r = M.thDtvOk(v.b);
      return { verdict: true, reponse: yesNo(r.ok, Math.abs(v.b - r.need), 'THB'), head: ['Minimum balance', m(r.need, 'THB')], rows: [['Shown over', `the last ${P.th.dtv.proofMonths} months of statements`], ['Spouse and children', 'Each application shows the same amount']],
        ensuite: r.ok ? { texte: 'Apply at the Thai embassy or consulate for where you live; the Kuala Lumpur checklist lists the documents.', lien: lien('DTV checklist (Kuala Lumpur)', S.thDtv.url) } : REMOTE,
        sources: 'Royal Thai Embassy in Kuala Lumpur, DTV checklist (2024).' }; },
  }),
  th_oa: () => ({
    title: 'Thailand O-A retirement visa: do you qualify?', cta: 'Under 50? The DTV',
    inputs: [AGE(), { id: 'i', label: 'Pension or income per month', def: thb(EX.r), unit: 'baht', max: 1e9 }, { id: 'b', label: 'Deposit in a bank', def: thb(EX.s), unit: 'baht', max: 1e10 }, { id: 'h', label: 'Health insurance cover', def: 3_000_000, unit: 'baht', max: 1e10 }],
    exemple: () => 'Example for a 56-year-old with €4,000 a month and €250,000 saved, in baht',
    ensuite: RETIRE,
    run: (v) => { const r = M.thOa(v.a, v.i, v.b, v.h);
      return { verdict: true, reponse: r.ok ? 'Yes, you meet the three conditions' : 'No, a condition is missing', head: ['Conditions met', `${[r.ageOk, r.moneyOk, r.insOk].filter(Boolean).length} of 3`], rows: [[`Age ${P.th.oa.minAge} or more`, yes(r.ageOk)], [`${m(P.th.oa.minIncomeMonth, 'THB')} a month or ${m(P.th.oa.minDeposit, 'THB')} deposited`, yes(r.moneyOk)], [`Insurance of ${m(P.th.oa.minInsurance, 'THB')} or more`, yes(r.insOk)]],
        ensuite: r.ok ? { texte: 'Apply at the Thai embassy for where you live; the Doha embassy page lists the documents.', lien: lien('Royal Thai Embassy, Doha: O-A visa', S.thOa.url) } : RETIRE,
        sources: 'Royal Thai Embassy in Doha, Non-Immigrant O-A (page of 12 April 2024).' }; },
  }),
  th_priv: () => ({
    title: 'Thailand Privilege: cost per year of each tier', cta: 'The retirement visa instead',
    inputs: [{ id: 'y', label: 'Years you plan to stay', def: 10, unit: 'years', max: 40 }],
    exemple: () => 'Example for a stay of 10 years',
    ensuite: { texte: 'Membership is sold by Thailand Privilege Card Co., a state enterprise; its site lists the packages.', lien: lien('Thailand Privilege', S.thPrivilege.url) },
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
    ensuite: RETIRE,
    run: (v) => { const r = M.mxTemp(v.i, v.b);
      return { verdict: true, reponse: r.ok ? 'Yes, on the Washington consulate figures' : 'No, below both thresholds', head: ['Visa fee', m(P.mx.fee, 'USD')], rows: [[`Income ${m(P.mx.temp.minIncome, 'MXN')} a month for 6 months`, r.income ? 'Met' : `${m(r.gapIncome, 'MXN')} short`], [`Or balance ${m(P.mx.temp.minBalance, 'MXN')} over 12 months`, r.balance ? 'Met' : `${m(r.gapBalance, 'MXN')} short`]],
        note: 'Each consulate sets its own figure: this is the sheet of the consulate in Washington for 2026.',
        ensuite: r.ok ? { texte: 'Ask the Mexican consulate for where you live for an appointment; the Washington sheet lists the documents.', lien: lien('Consulate of Mexico in Washington: requirements', S.mxTemp.url) } : RETIRE,
        sources: 'Embassy of Mexico in Washington, temporary resident requirements, 2026.' }; },
  }),
  mx_pr: () => ({
    title: 'Mexico permanent residence as a retiree', cta: 'Not yet 62? Temporary residence',
    inputs: [AGE(), { id: 'o', label: 'Officially retired (pension being paid)?', def: 1, options: YESNO, decisif: true }, { id: 'i', label: 'Pension per month, after tax', def: mxn(EX.r), unit: 'MX$', max: 1e10 }, { id: 'b', label: 'Average bank balance, last 12 months', def: mxn(EX.s), unit: 'MX$', max: 1e11 }],
    exemple: () => 'Example for a retired 56-year-old with €4,000 a month and €250,000 saved, in pesos',
    ensuite: { texte: 'Not yet eligible? Temporary residence asks less.', lien: lien('Mexico temporary residence', '/en/mexican-temporary-resident-visa/') },
    run: (v) => { const r = M.mxPerm(v.a, v.o === 1, v.i, v.b);
      return { verdict: true, reponse: r.ok ? 'Yes, you can apply directly' : 'No, not yet', head: ['Conditions met', `${[r.status, r.funds].filter(Boolean).length} of 2`], rows: [['Retired or 62 and over', yes(r.status)], [`Pension ${m(P.mx.perm.minIncome, 'MXN')} a month`, r.gapPension ? `${m(r.gapPension, 'MXN')} short` : 'Met'], [`Or balance ${m(P.mx.perm.minBalance, 'MXN')}`, r.gapBalance ? `${m(r.gapBalance, 'MXN')} short` : 'Met']],
        ensuite: r.ok ? { texte: 'Ask the Mexican consulate for where you live for an appointment; the Washington sheet lists the documents.', lien: lien('Consulate of Mexico in Washington: requirements', S.mxPerm.url) } : undefined,
        sources: 'Embassy of Mexico in Washington, permanent resident (retiree) requirements, 2026.' }; },
  }),
  /* UAE. */
  ae_res: () => ({
    title: 'Dubai: residence without a local employer', cta: 'Compare with other countries',
    inputs: [AGE(), { id: 'wy', label: 'Years you have worked', def: 30, unit: 'years', max: 70 }, { id: 'sl', label: 'Salary from an employer abroad', def: Math.round(M.fromEur(EX.r, 'USD')), unit: 'US$/month', max: 1e9 }, { id: 'ia', label: 'Yearly income, in UAE dirhams (retirement visa only)', def: 0, unit: 'dirhams/year', max: 1e10 }, { id: 'pa', label: 'Property you own, in dirhams', def: 0, unit: 'dirhams', max: 1e11, avance: true }, { id: 'sa', label: 'Savings, in dirhams', def: 0, unit: 'dirhams', max: 1e11, avance: true }],
    exemple: () => 'Example for a 56-year-old on a remote salary worth €4,000 a month',
    ensuite: COMPARE,
    run: (v) => { const r = M.aeRoutes({ age: v.a, workYears: v.wy, salaryUsdMonth: v.sl, incomeAedYear: v.ia, propertyAed: v.pa, savingsAed: v.sa, dubai: true, remoteEmployer: v.sl > 0 });
      return { verdict: true, reponse: r.retired ? `Yes: retirement visa (${P.ae.retired.years} years)` : r.remote ? `Yes: remote work visa (${P.ae.remote.years} year)` : 'No route yet', head: ['Routes checked', 'remote work and retirement'], rows: [[`Remote work: ${m(P.ae.remote.minSalaryUsd, 'USD')} a month`, yes(r.remote)], [`Retirement: aged ${P.ae.retired.minAge} and ${P.ae.retired.minWorkYears} years of work`, yes(r.retireBase)], [`Retirement money: ${m(r.incomeNeed, 'AED')} a year in Dubai, or property and savings of ${m(P.ae.retired.property, 'AED')} each`, yes(r.retireMoney)]],
        ensuite: r.retired ? { texte: 'The UAE government portal lists the documents and where to apply.', lien: lien('UAE portal: residence for the retired', S.aeRetired.url) } : r.remote ? { texte: 'The UAE government portal lists the documents and where to apply.', lien: lien('UAE portal: remote work residence', S.aeRemote.url) } : COMPARE,
        sources: 'UAE government portal: residence visa for working outside the UAE (7 August 2026) and for the retired (28 July 2026).' }; },
  }),
  /* Hubs. */
  remote: () => ({
    title: 'Remote-work visas your income reaches', cta: 'Every route, remote work and pension',
    inputs: [INCOME('Your monthly income from remote work'), PEOPLE()],
    exemple: () => 'Example for a couple on €4,000 a month',
    ensuite: COMPARE,
    run: (v) => { const r = M.match(v.r, Math.max(1, Math.round(v.p)), 'remote', 99);
      return { ...liste(r, 'remote-work visas', v, r.map((x) => [`${x.country}: ${m(x.need)} a month`, x.ok ? `Yes, ${m(x.margin)} to spare` : `No, ${m(-x.margin)} short`] as [string, string]),
        'Family add-ons are counted where the official text gives them (Spain, Croatia); elsewhere the figure is for one person.'),
        sources: `Each programme's official page; European Central Bank reference rates of ${longDate(P.fx.date)}.` }; },
  }),
  retire: () => ({
    title: 'Retirement visas your pension opens', cta: 'Every route, remote work and pension',
    inputs: [INCOME('Your pension per month'), AGE(), PEOPLE()],
    exemple: () => 'Example for a couple, 56, on a €4,000 pension',
    ensuite: RETIRE,
    run: (v) => { const r = M.match(v.r, Math.max(1, Math.round(v.p)), 'passive', v.a);
      return { ...liste(r, 'retirement and passive-income visas', v, r.map((x) => [`${x.country}, ${x.name}`, x.ok ? `Yes, ${m(x.margin)} to spare` : !x.ageOk ? `No, from age ${x.minAge}` : `No, ${m(-x.margin)} short`] as [string, string])),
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
