import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'nhr-portugal', group: 'settle', order: 5, mini: 'pt_ifici', miniHref: 'portugal-immigration',
  related: ['portugal-immigration', 'portugal-digital-nomad-visa', 'spain-beckham-law', 'portugal-residency'],
  sources: ['ptEbf58a'],
  en: {
    slug: 'nhr-portugal', nav: 'NHR Portugal (IFICI)', card: 'Whether you qualify for the regime that replaced NHR, the years covered and the 20% tax.',
    title: 'NHR Portugal 2026: IFICI, the 20% Regime That Replaced It',
    description: 'NHR Portugal is closed to newcomers: its successor IFICI taxes eligible work income at 20% for 10 years. Check whether you qualify, your years and the tax.',
    h1: 'NHR Portugal in 2026: the IFICI regime that replaced it',
    intro: 'NHR in Portugal no longer takes newcomers. Its successor, IFICI, is narrower, and it is the regime that applies to a move today.',
    resume: (h) => {
      const { pt } = K(h);
      const I = pt.ifici;
      return `The non-habitual resident regime, NHR, was replaced for new residents by the tax incentive for scientific research and innovation, known as IFICI or "NHR 2.0". It is set by article 58-A of the Tax Benefits Statute. A person who becomes tax resident in Portugal, was not resident there in any of the ${I.priorNonResidentYears} previous years and works in one of the listed activities can be taxed at a special rate of ${Math.round(I.rate * 100)}% on net employment and self-employment income from that activity, for ${I.years} consecutive years from the year of registration as a resident. The listed activities include teaching in higher education and scientific research, qualified jobs in companies recognised by the investment agencies, research and development staff, and jobs in certified start-ups. The regime requires registration with the competent body; if you register late, the rate applies only from the year of registration, for what remains of the ten years. Pensions and passive income are not covered, which is the main difference from the old NHR.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'Can I still get NHR in Portugal in 2026?', a: 'Not as a newcomer: the regime that applies to a move now is IFICI, under article 58-A of the Tax Benefits Statute, with narrower conditions. If you were registered under the old regime, check your own position with the tax authority; this page covers what a new resident can get.' },
        { q: 'Does IFICI cover remote workers on a digital nomad visa?', a: 'Only if the work falls in one of the listed activities, such as a qualified job in a company recognised by the investment agencies or a certified start-up. Remote work for a foreign employer is not listed as such. Check the list first.' },
        { q: 'What happens to the IFICI years if I leave Portugal?', a: `The ${pt.ifici.years} years run consecutively. A year in which you are not tax resident in Portugal is lost, but the regime resumes for the remaining years when you return and again earn eligible income. The period is not extended by the years away.` },
      ];
    },
    body: (h) => {
      const { pt } = K(h);
      const rows = [50000, 100000, 250000].map((n) => [h.m(n), h.m(n * pt.ifici.rate)]);
      return `<h2>NHR Portugal: tax at the special rate</h2>
${h.table(['Net eligible income', `Tax at ${Math.round(pt.ifici.rate * 100)}%`], rows, 'Article 58-A of the Tax Benefits Statute; you can still choose to aggregate with other income', ['r', 'r'])}
<p>The text of ${h.src('ptEbf58a', 'article 58-A')} is published by the Portuguese tax authority.</p>
<h2>The listed activities</h2>
<ul><li>Teaching in higher education and scientific research.</li><li>Qualified jobs and board positions in companies whose activity the investment agencies (AICEP, IAPMEI) recognise as relevant.</li><li>Highly qualified professions, as defined by ordinance.</li><li>Research and development staff whose costs qualify for the business R&amp;D incentive.</li><li>Jobs in certified start-ups.</li></ul>
<h2>Registration</h2>
<p>Each activity has its own registering body: the science foundation for researchers, AICEP or IAPMEI for companies, the tax authority for highly qualified professions, Startup Portugal for start-ups. The deadline is set by ordinance; registering after it shortens the period rather than moving it.</p>
<h2>Compare with Spain</h2>
<p>Spain's ${h.a('spain-beckham-law', 'inbound-worker regime')} taxes salaries at ${Math.round(h.P.es.beckham.rateLow * 100)}% for the year of arrival and the ${h.P.es.beckham.extraYears} years after, and covers employees with the telework visa.</p>`;
    },
  },
});
