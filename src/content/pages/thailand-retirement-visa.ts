import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'thailand-retirement-visa', group: 'retire', order: 4, mini: 'th_oa', miniHref: 'thailand-dtv-visa',
  related: ['thailand-elite-visa', 'thailand-dtv-visa', 'best-places-to-retire-to-in-the-world', 'mexico-permanent-residency'],
  sources: ['thOa', 'ecb'],
  en: {
    slug: 'thailand-retirement-visa', nav: 'Thailand retirement visa', card: 'The three conditions of the O-A visa: age 50, income or deposit, health insurance.',
    title: 'Thailand Retirement Visa 2026: O-A Income, Deposit, Cover',
    description: 'Thailand retirement visa (O-A): aged 50 or more, 65,000 baht a month or 800,000 baht deposited, and health cover of 3 million baht. Check all three conditions.',
    h1: 'Thailand retirement visa: do you meet the three conditions?',
    intro: 'The Non-Immigrant O-A is Thailand\'s long-stay visa for people aged 50 and over who live on their own means.',
    resume: (h) => {
      const { th, M } = K(h);
      const O = th.oa;
      return `Thailand's retirement visa, the Non-Immigrant O-A long-stay visa, has three conditions on the page of the Royal Thai Embassy in Doha. You must be ${O.minAge} or older. You must show either a monthly income of at least ${h.m(O.minIncomeMonth, 'THB')} or a bank deposit of at least ${h.m(O.minDeposit, 'THB')}. And you need health insurance covering at least ${h.m(O.minInsurance, 'THB')}. In euros at the European Central Bank rate of ${h.date(h.P.fx.date)}, the income test is about ${h.m(M.toEur(O.minIncomeMonth, 'THB'))} a month and the deposit about ${h.m(M.toEur(O.minDeposit, 'THB'))}. The visa allows a stay of ${O.stayYears} year. It is asked for at a Thai embassy or consulate abroad, each of which publishes its own fee and document list; the Doha page is the one we read. The calculator checks the three conditions together and tells you which one is missing.`;
    },
    faqs: (h) => {
      const { th } = K(h);
      return [
        { q: 'Can I combine income and deposit for the O-A visa?', a: `The Doha page gives the two as alternatives: ${h.m(th.oa.minIncomeMonth, 'THB')} a month or ${h.m(th.oa.minDeposit, 'THB')} in the bank. It does not describe a combination; ask your embassy if you are between the two. In practice, aim to meet one of the two in full.` },
        { q: 'Is health insurance compulsory for the Thai retirement visa?', a: `Yes, with cover of at least ${h.m(th.oa.minInsurance, 'THB')} on the Doha page. The policy must cover your stay in Thailand. Check with the embassy which insurers and which form of certificate it accepts, because the requirement is checked with the application, not after arrival.` },
        { q: 'Can a 45-year-old get a Thai retirement visa?', a: `No. The O-A starts at ${th.oa.minAge}. Below that age, the DTV or a Thailand Privilege membership are the usual routes for a long stay. Both have their own conditions, explained on their pages: a bank balance for the DTV, a membership fee for Privilege.` },
      ];
    },
    body: (h) => {
      const { th, M } = K(h);
      const O = th.oa;
      return `<h2>Thailand Retirement Visa: the three conditions</h2>
${h.table(['Condition', 'In baht', 'In euros'], [['Age', `${O.minAge} or more`, '–'], ['Monthly income', h.m(O.minIncomeMonth, 'THB'), h.m(M.toEur(O.minIncomeMonth, 'THB'))], ['Or bank deposit', h.m(O.minDeposit, 'THB'), h.m(M.toEur(O.minDeposit, 'THB'))], ['Health insurance', h.m(O.minInsurance, 'THB'), h.m(M.toEur(O.minInsurance, 'THB'))]], 'Royal Thai Embassy in Doha; European Central Bank rate', ['l', 'r', 'r'])}
<p>Source: the ${h.src('thOa', 'O-A page of the Royal Thai Embassy in Doha')}, updated ${h.date(h.P.sources.thOa.published)} and still online on ${h.date(h.P.retrieved_at)}. We found no later official text: check with your embassy that nothing has changed. Euro amounts at the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>Where you apply</h2>
<p>At the Thai embassy or consulate for where you live. Fees are set locally: Doha charges ${h.num(th.oa.feeDohaQar)} riyals, other posts charge their own amount.</p>
<h2>Other routes</h2>
<p>A ${h.a('thailand-elite-visa', 'Thailand Privilege membership')} gives a long stay for a fee, at any age. Compare retirement visas in other countries with the ${h.a('best-places-to-retire-to-in-the-world', 'retirement visa checker')}.</p>`;
    },
  },
});
