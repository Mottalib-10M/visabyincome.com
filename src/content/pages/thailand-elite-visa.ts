import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'thailand-elite-visa', group: 'retire', order: 5, mini: 'th_priv', miniHref: 'thailand-retirement-visa',
  related: ['thailand-retirement-visa', 'thailand-dtv-visa', 'best-places-to-retire-to-in-the-world', 'malaysia-digital-nomad-visa'],
  sources: ['thPrivilege', 'ecb'],
  en: {
    slug: 'thailand-elite-visa', nav: 'Thailand Elite visa (Privilege)', card: 'The cheapest Thailand Privilege tier for the years you plan to stay, and its cost per year.',
    title: 'Thailand Elite Visa 2026: Privilege Tiers and Cost per Year',
    description: 'Thailand Elite visa, now Thailand Privilege: Bronze, Gold, Platinum and Diamond tiers, their price in baht and length, and the cheapest one for your stay.',
    h1: 'Thailand Elite visa: the cost per year of each tier',
    intro: 'The former Thailand Elite is now sold as Thailand Privilege: a membership with a long-stay visa, paid once, at any age.',
    resume: (h) => {
      const { th } = K(h);
      const t = (n: string) => th.privilege.find((x: any) => x.tier === n);
      return `The Thailand Elite visa is now marketed as Thailand Privilege, run by a company attached to the Tourism Authority of Thailand. It is not an investment: you pay a membership fee that is never refunded, and in return you get a long-stay visa and services. There is no income test and no age limit on the pages we read. The tiers listed in 2026 are Bronze at ${h.m(t('Bronze').fee, 'THB')} for ${t('Bronze').years} years, Gold at ${h.m(t('Gold').fee, 'THB')} for ${t('Gold').years} years, Platinum at ${h.m(t('Platinum').fee, 'THB')} for ${t('Platinum').years} years and Diamond at ${h.m(t('Diamond').fee, 'THB')} for ${t('Diamond').years} years, with a Reserve tier by invitation only. Over a long stay, compare the total rather than the card: for ten years, two Bronze memberships cost ${h.m(2 * t('Bronze').fee, 'THB')}, against ${h.m(t('Platinum').fee, 'THB')} for one Platinum, so buying the short card twice costs less. The calculator finds the cheapest tier, renewed as often as needed, for the number of years you plan to stay, per member.`;
    },
    faqs: (h) => {
      const { th } = K(h);
      return [
        { q: 'Is Thailand Privilege the same as Thailand Elite?', a: 'Yes. Thailand Elite was renamed Thailand Privilege, and the packages sold before October 2023 have been replaced by the current tiers. New members buy one of the current tiers listed on this page; the old packages are no longer offered.' },
        { q: 'Does Thailand Privilege count as an investment visa?', a: 'No. It is a membership fee, not an asset you own: nothing is paid back at the end. That is why it is on this site, which covers visas without investment, and not with the golden visas. Think of it as a prepaid long stay, and compare the cost per year with the retirement visa if you are over 50.' },
        { q: 'How much does a family member cost?', a: `The membership pages we read list prices per member, from ${h.m(th.privilege[0].fee, 'THB')} for Bronze. The price for family members was not stated on them. Ask Thailand Privilege for the family price before comparing with other routes, since a couple may pay twice.` },
      ];
    },
    body: (h) => {
      const { th, M } = K(h);
      const rows = th.privilege.map((t: any) => [t.tier, h.m(t.fee, 'THB'), `${t.years} years`, h.m(Math.round(t.fee / t.years), 'THB'), t.invite ? 'By invitation' : h.m(M.toEur(t.fee, 'THB'))]);
      return `<h2>Thailand Elite Visa: the tiers</h2>
${h.table(['Tier', 'Fee', 'Length', 'Per year', 'In euros'], rows, `Thailand Privilege membership packages; European Central Bank rate of ${h.date(h.P.fx.date)}`, ['l', 'r', 'r', 'r', 'r'])}
<p>Source: ${h.src('thPrivilege', 'Thailand Privilege Card Co.')}. Euro amounts at the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>Who it suits</h2>
<p>People under 50 who cannot use the retirement visa and do not work remotely, or people who prefer one payment to yearly paperwork. Over 50 with the income, the ${h.a('thailand-retirement-visa', 'O-A retirement visa')} costs far less.</p>
<h2>What we did not read</h2>
<p>The exact visa type attached to each tier and the price for family members were not on the pages we read; they are not shown.</p>`;
    },
  },
});
