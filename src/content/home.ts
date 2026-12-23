/**
 * Home page (pillar, RECETTE §5): the matcher first, then the quotable block, the comparison table and the text.
 * Every amount comes from the engine and params-2026.json, never typed by hand.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import { K } from './k';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

/** Every programme, its threshold in its own currency and in euros, for one person and for a couple. */
export const comparison = (h: Helpers) => {
  const { M } = K(h);
  const rows = M.PROGRAMMES.map((p: any) => [`${h.a(p.page, `${p.country}: ${p.name}`)}`, p.kind === 'remote' ? 'Remote work' : 'Pension, savings', h.m(p.monthlyEur(1)), h.m(p.monthlyEur(2)), p.note]);
  return h.table(['Programme', 'Money from', 'One person, €/month', 'Couple, €/month', 'How the figure is set'], rows, `Monthly thresholds in euros; non-euro amounts at the European Central Bank reference rate of ${h.date(h.P.fx.date)}`, ['l', 'l', 'r', 'r', 'l']);
};

export const HOME: Home = {
  title: 'Easiest Countries to Immigrate To: Visas by Income 2026',
  description: 'The easiest countries to immigrate to without investing: digital nomad, retirement and passive-income visas in 2026, with the official income each one asks.',
  h1: 'Easiest countries to immigrate to on your income',
  intro: 'The easiest countries to immigrate to are the ones whose income bar you already clear. Enter what you live on each month: we check it against twelve visas that need no investment.',
  resume: (h) => {
    const { M, es, pt, hr, th, mx } = K(h);
    return `The easiest countries to immigrate to without buying property or a business are the ones that grant residence on a proven income. In 2026 Spain asks a remote worker for ${h.m(M.esDnv('2026', 1).monthly)} a month (${h.m(M.esDnv('2027', 1).monthly)} from 1 January 2027, the 2027 minimum wage being published) and someone living on savings or a pension for ${h.m(M.esNlv(0).monthly)} a month under its non-lucrative visa. Portugal asks ${h.m(pt.rmmg['2026'] * pt.d8Multiple)} a month for remote work and measures its D7 passive-income visa in minimum wages of ${h.m(pt.rmmg['2026'])}. Italy wants ${h.m(M.itDnvNeed())} a year from a digital nomad and ${h.m(M.itErvNeed())} a year of passive income for elective residence. Croatia asks ${h.m(hr.monthly)} a month. Outside Europe, Thailand's retirement visa needs ${h.m(th.oa.minIncomeMonth, 'THB')} a month from age ${th.oa.minAge}, and Mexico's consulate in Washington asks ${h.m(mx.temp.minIncome, 'MXN')} a month for temporary residence. Each figure comes from a government text or a consulate sheet read on ${h.date(h.P.retrieved_at)}, and each page shows the source.`;
  },
  faqs: (h) => {
    const { M, es, my, ae } = K(h);
    return [
      { q: 'What is the easiest country to immigrate to without a job offer?', a: `On income alone, the lowest bar we read is Portugal's D7: ${h.m(M.ptD7(0).need)} a month for one person and ${h.m(M.ptD7(0, 1).need)} for a couple in 2026. From age ${h.P.th.oa.minAge}, Thailand's retirement visa comes next. With a family, Spain's non-lucrative visa is predictable because the regulation fixes it: ${h.m(M.esNlv(1).monthly)} a month for a couple. "Easiest" also depends on the paperwork, the waiting times and the language, which no calculator measures.` },
      { q: 'Do these visas require an investment?', a: 'No. Every programme on this site grants residence on income or savings that stay yours. Visas that require buying property, funds or a business, often called golden visas, are outside this site. Some of them, such as Spain\'s non-lucrative visa, ask you to show savings, but the money is only shown, not spent or locked in an asset.' },
      { q: 'Can I work while living abroad on a passive-income visa?', a: `Usually not locally. Spain's non-lucrative visa forbids any work, and Italy's elective residence ignores work income entirely. If your money comes from remote work, use a digital nomad visa instead: Spain, Portugal, Italy, Croatia, Malaysia (from US$${h.num(my.techUsd)} a year in tech) and the UAE (US$${h.num(ae.remote.minSalaryUsd)} a month) all have one.` },
      { q: 'Are the thresholds the same at every consulate?', a: 'Not always. Spain and Portugal fix them in law, so every consulate should apply the same rule, though some count the Spanish minimum wage over 12 months instead of 14. Mexico lets each consulate set its own figure: we show the Washington sheet. Italy\'s amounts vary by consulate too.' },
      { q: 'Which currency are the amounts in?', a: `Each threshold stays in the currency the state sets it in. To compare, the tools convert to euros at the European Central Bank rate of ${h.date(h.P.fx.date)}. A swing in the exchange rate can move a borderline case either way, so leave a margin.` },
      { q: 'Does a residence visa make me a tax resident?', a: `Living more than half the year in a country usually does. Spain and Portugal have special regimes for newcomers: the ${h.a('spain-beckham-law', 'Spanish inbound-worker regime')} and ${h.a('nhr-portugal', 'Portugal\'s IFICI')}. Neither is automatic: check the conditions before you move. Check the rules of your home country too: some keep taxing their citizens or recent emigrants.` },
    ];
  },
  body: (h) => {
    const { M, es, pt, it, hr, my, th, mx, ae } = K(h);
    return `<h2>Easiest countries to immigrate to: twelve programmes side by side</h2>
${comparison(h)}
<p>The table assumes the income is net of tax where the source says so (Mexico) and gross elsewhere: each programme's page explains what counts. Where the official text gives a family add-on (Spain, Portugal's D7, Croatia), the couple column includes it; where it does not, the figure for a couple is the same as for one person, which understates what a consulate may ask.</p>
<h2>Remote work: digital nomad visas</h2>
<p>A digital nomad visa lets you live in a country while working for clients or an employer elsewhere. ${h.a('spain-digital-nomad-visa', 'Spain')} ties its threshold to the minimum wage, which rises almost every year: ${h.m(M.esDnv('2026', 1).monthly)} a month in 2026, ${h.m(M.esDnv('2027', 1).monthly)} from January 2027. ${h.a('portugal-digital-nomad-visa', 'Portugal')} asks four times its minimum wage, averaged over your last three months. ${h.a('italy-digital-nomad-visa', 'Italy')} asks ${h.m(M.itDnvNeed())} a year and six months of experience. ${h.a('croatia-digital-nomad-visa', 'Croatia')} lets you stay up to ${hr.maxMonths} months and asks either ${h.m(hr.monthly)} a month or the whole sum in the bank. ${h.a('malaysia-digital-nomad-visa', 'Malaysia')} splits by sector: US$${h.num(my.techUsd)} a year in tech, US$${h.num(my.nonTechUsd)} outside it. ${h.a('dubai-residence-visa', 'The UAE')} asks US$${h.num(ae.remote.minSalaryUsd)} a month from an employer abroad. ${h.a('thailand-dtv-visa', 'Thailand')} looks at savings rather than income: ${h.m(th.dtv.minBalance, 'THB')} in the bank.</p>
<p>Compare them on your own figures with the ${h.a('remote-work-visa', 'remote-work visa checker')}.</p>
<h2>Retiring or living on savings</h2>
<p>Passive-income visas suit retirees and people living on rents or investments they already hold. ${h.a('spain-non-lucrative-visa', 'Spain\'s non-lucrative visa')} asks 400% of the IPREM index, ${h.m(M.esNlv(0).monthly)} a month, plus ${h.m(es.iprem.month)} per family member, and forbids any work. ${h.a('portugal-d7-visa', 'Portugal\'s D7')} asks one minimum wage, ${h.m(pt.rmmg['2026'])} a month in 2026, and half of it more for a spouse. ${h.a('italy-elective-residence-visa', 'Italy\'s elective residence')} wants ${h.m(it.erv.minYearPerApplicant)} a year of passive income per applicant. ${h.a('thailand-retirement-visa', 'Thailand\'s O-A visa')} opens at ${th.oa.minAge}, ${h.a('mexico-permanent-residency', 'Mexico\'s permanent residence for retirees')} at ${mx.perm.minAge} or on proof of retirement, and ${h.a('dubai-residence-visa', 'the UAE retirement visa')} at ${ae.retired.minAge} with ${ae.retired.minWorkYears} years of work behind you.</p>
<p>See which of them your pension opens with the ${h.a('best-places-to-retire-to-in-the-world', 'retirement visa checker')}.</p>
<h2>After you arrive</h2>
<p>A visa is only the first step. In Spain you ask for your residence card within a month of entry (${h.a('residence-card-in-spain', 'deadline calculator')}), renew on a fixed calendar (${h.a('residency-in-spain', 'renewal dates')}) and can apply for ${h.a('spain-permanent-residence', 'long-term residence')} after ${es.longTerm.years} years, provided your absences stay within the limits. Portugal's residence visa lasts ${pt.visaValidMonths} months, during which you ask the immigration agency, AIMA, for the residence permit.</p>
<h2>Tax follows residence</h2>
<p>Spending more than half the year in a country usually makes you a tax resident there. Spain offers newcomers a flat ${Math.round(es.beckham.rateLow * 100)}% on employment income up to ${h.m(es.beckham.threshold)} for the year of arrival and five more (${h.a('spain-beckham-law', 'inbound-worker regime')}); Portugal taxes eligible professional income at ${Math.round(pt.ifici.rate * 100)}% for ${pt.ifici.years} years under ${h.a('nhr-portugal', 'IFICI')}. Neither covers pensions from abroad in the way the old Portuguese NHR did.</p>
<h2>What this site does not cover</h2>
<p>Visas that require an investment, work visas sponsored by a local employer, student visas and family reunification. Programmes whose official thresholds we could not read on a government page (Panama, the Philippines, Greece, Costa Rica, Malaysia's MM2H) have no page yet: we prefer no figure to a second-hand one.</p>
<h2>How we read the figures</h2>
<p>Every threshold is drawn from one data file built from official texts: Spain's Official State Gazette, Portugal's Diário da República and visa portal, Italian, Mexican and Thai consulates, Croatia's interior ministry, Malaysia's MDEC and the UAE government portal. The ${h.a('method', 'method page')} lists them all, with the date read, and explains each calculation.</p>`;
  },
};
