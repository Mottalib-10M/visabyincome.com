import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'dubai-residence-visa', group: 'retire', order: 8, mini: 'ae_res', miniHref: 'remote-work-visa',
  related: ['remote-work-visa', 'best-places-to-retire-to-in-the-world', 'malaysia-digital-nomad-visa', 'mexico-permanent-residency'],
  sources: ['aeRemote', 'aeRetired', 'ecb'],
  en: {
    slug: 'dubai-residence-visa', nav: 'Dubai residence visa', card: 'The two routes without a UAE employer or property purchase: remote work and retirement.',
    title: 'Dubai Residence Visa 2026: Remote Work or Retirement Route',
    description: 'Dubai residence visa without a local employer: the remote work visa at US$3,500 a month, or the 5-year retirement visa from age 55. See which route fits you.',
    h1: 'Dubai residence visa without a local employer',
    intro: 'Two UAE residence visas need neither a UAE job nor an investment: one for remote workers, one for retirees.',
    resume: (h) => {
      const { ae, M } = K(h);
      const R = ae.retired;
      return `A Dubai residence visa without a UAE employer can come through two official routes. The visa for working outside the UAE, sometimes called the virtual work visa, is for people employed by a company abroad: the UAE government portal asks for a salary certificate showing at least US$${h.num(ae.remote.minSalaryUsd)} a month, about ${h.m(M.toEur(ae.remote.minSalaryUsd, 'USD'))} at the European Central Bank rate of ${h.date(h.P.fx.date)}, proof of the work outside the UAE, health insurance and a medical fitness test. It lasts ${ae.remote.years} year. The retirement visa lasts ${R.years} years and is for people aged at least ${R.minAge} at retirement who have worked at least ${R.minWorkYears} years, in the UAE or elsewhere. They must also either own property worth AED ${h.num(R.property)} and hold savings of AED ${h.num(R.savings)}, both, or have a yearly income of AED ${h.num(R.incomeYear)}. Applying from Dubai, the income bar is AED ${h.num(R.incomeYearDubai)} a year. Dirham amounts are shown as published: no conversion rate was read for them.`;
    },
    faqs: (h) => {
      const { ae } = K(h);
      return [
        { q: 'Is the Dubai retirement visa income AED 180,000 or 240,000?', a: `Both appear on the UAE government portal: AED ${h.num(ae.retired.incomeYear)} a year in general, and AED ${h.num(ae.retired.incomeYearDubai)} a year to apply from Dubai. The income can come from inside or outside the UAE. The property and savings route is the same everywhere: AED ${h.num(ae.retired.property)} in each.` },
        { q: 'Is property alone enough for the UAE retirement visa?', a: `No. The property route asks for property worth at least AED ${h.num(ae.retired.property)} and savings of at least AED ${h.num(ae.retired.savings)} together. Without both, the income route applies. Owning a home in Dubai worth more than that does not change the rule on its own: the savings must be there as well.` },
        { q: 'Can freelancers use the UAE remote work visa?', a: 'The portal asks for proof of work outside the UAE and a salary certificate from the employer. It is written for employees of companies abroad. A freelancer with no employer abroad should check with the federal identity authority (ICP) or the Dubai residency office (GDRFA) whether a contract with a foreign company counts before applying, because the portal does not say.' },
      ];
    },
    body: (h) => {
      const { ae, M } = K(h);
      const R = ae.retired;
      return `<h2>Dubai Residence Visa: the two routes</h2>
${h.table(['', 'Remote work visa', 'Retirement visa'], [['Length', `${ae.remote.years} year`, `${R.years} years`], ['Age', '–', `${R.minAge}+ at retirement`], ['Work history', 'A job with an employer abroad', `${R.minWorkYears} years or more`], ['Money', `US$${h.num(ae.remote.minSalaryUsd)} a month salary (${h.m(M.toEur(ae.remote.minSalaryUsd, 'USD'))})`, `AED ${h.num(R.incomeYear)} a year (AED ${h.num(R.incomeYearDubai)} from Dubai), or property and savings of AED ${h.num(R.property)} each`]], 'UAE government portal, 2026', ['l', 'l', 'l'])}
<p>Sources: the ${h.src('aeRemote', 'residence visa for working outside the UAE')} (updated ${h.date(h.P.sources.aeRemote.published)}) and the ${h.src('aeRetired', 'residence visa for the retired')} (updated ${h.date(h.P.sources.aeRetired.published)}), on the official UAE portal. US dollar amounts at the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>Where to apply</h2>
<p>The remote work visa is applied for with the federal identity and citizenship authority (ICP) or, in Dubai, with the emirate's own residency office (GDRFA).</p>
<h2>Property is not an investment test here</h2>
<p>The retirement route counts property you already own alongside savings. It is not a visa granted for buying property, which belongs with investor visas and is outside this site.</p>`;
    },
  },
});
