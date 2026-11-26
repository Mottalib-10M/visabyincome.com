import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'mexico-permanent-residency', group: 'retire', order: 6, mini: 'mx_pr', miniHref: 'mexican-temporary-resident-visa',
  related: ['mexican-temporary-resident-visa', 'best-places-to-retire-to-in-the-world', 'thailand-retirement-visa', 'dubai-residence-visa'],
  sources: ['mxPerm', 'ecb'],
  en: {
    slug: 'mexico-permanent-residency', nav: 'Mexico permanent residency', card: 'Whether you can go straight to permanent residence as a retiree, and the pension it takes.',
    title: 'Mexico Permanent Residency 2026: Retiree Pension or Savings',
    description: 'Mexico permanent residency for retirees in 2026: retired or aged 62, with a pension of MX$139,400 a month or MX$5,576,000 saved, at the Washington consulate.',
    h1: 'Mexico permanent residency as a retiree',
    intro: 'A retiree with enough pension or savings can ask for permanent residence directly, without years of temporary residence first.',
    resume: (h) => {
      const { mx, M } = K(h);
      const R = mx.perm;
      return `Mexico grants permanent residence directly to retirees who meet a higher solvency test. The 2026 sheet of the consular section of the Embassy of Mexico in Washington covers officially retired people and anyone aged ${R.minAge} or more; below ${R.minAge}, you show proof of official retirement. Solvency is shown either by investment or bank statements with an average monthly balance of at least ${h.m(R.minBalance, 'MXN')} over the last ${R.balanceMonths} months, or by a pension certificate showing at least ${h.m(R.minIncome, 'MXN')} a month over the last ${R.incomeMonths} months, with the bank statements that show it being paid in. At the European Central Bank rate of ${h.date(h.P.fx.date)}, the pension test is about ${h.m(M.toEur(R.minIncome, 'MXN'))} a month and the balance about ${h.m(M.toEur(R.minBalance, 'MXN'))}. The fee is US$${mx.fee}. If your pension falls short, temporary residence asks for less, and other consulates use other figures.`;
    },
    faqs: (h) => {
      const { mx } = K(h);
      return [
        { q: 'Can I get Mexican permanent residency before 62?', a: `Yes, if you are officially retired and can prove it: the Washington sheet applies to official retirees or people aged ${mx.perm.minAge} and over. Bring the document from your pension fund or state scheme that shows you are retired, with the bank statements that show the pension being paid.` },
        { q: 'Does a private pension count for Mexico?', a: 'The sheet asks for a pension certificate from the institution that pays it and six months of bank statements showing the deposits. It does not limit the pension to state schemes. The amount must reach the monthly figure on its own.' },
        { q: 'Is the Mexican retiree threshold the same everywhere?', a: 'No. Each consulate publishes its own figures. These are the Washington figures for 2026. The sheet warns that requirements can change without notice, so check the page of your consulate shortly before your appointment, and bring originals: online printouts of statements are not accepted unless stamped by the bank.' },
      ];
    },
    body: (h) => {
      const { mx, M } = K(h);
      const R = mx.perm, T = mx.temp;
      return `<h2>Mexico Permanent Residency: permanent against temporary</h2>
${h.table(['', 'Permanent (retiree)', 'Temporary'], [['Who', `Official retiree or ${R.minAge}+`, 'Anyone'], ['Monthly income', h.m(R.minIncome, 'MXN'), h.m(T.minIncome, 'MXN')], ['In euros', h.m(M.toEur(R.minIncome, 'MXN')), h.m(M.toEur(T.minIncome, 'MXN'))], ['Or bank balance', h.m(R.minBalance, 'MXN'), h.m(T.minBalance, 'MXN')], ['Fee', `US$${mx.fee}`, `US$${mx.fee}`]], 'Embassy of Mexico in Washington, 2026; European Central Bank rate', ['l', 'r', 'r'])}
<p>Source: the ${h.src('mxPerm', 'permanent resident (retiree) sheet of the consulate in Washington')}, 2026. Euro amounts at the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>One daily base behind the four figures</h2>
<p>The four Washington amounts are round multiples of the same daily figure, ${h.m(T.minIncome / mx.dayBase.incomeTemp, 'MXN', 2)}: ${h.num(mx.dayBase.incomeTemp)} and ${h.num(mx.dayBase.incomePerm)} days for income, ${h.num(mx.dayBase.balanceTemp)} and ${h.num(mx.dayBase.balancePerm)} days for balances. The consulate does not say which base it uses; another consulate may use a different one, which is why amounts differ from one post to the next.</p>
<h2>Not there yet?</h2>
<p>The ${h.a('mexican-temporary-resident-visa', 'temporary resident visa')} asks for less.</p>`;
    },
  },
});
