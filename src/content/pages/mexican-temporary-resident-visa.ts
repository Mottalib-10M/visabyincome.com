import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'mexican-temporary-resident-visa', group: 'retire', order: 7, mini: 'mx_tr', miniHref: 'mexico-permanent-residency',
  related: ['mexico-permanent-residency', 'best-places-to-retire-to-in-the-world', 'remote-work-visa', 'thailand-retirement-visa'],
  sources: ['mxTemp', 'ecb'],
  en: {
    slug: 'mexican-temporary-resident-visa', nav: 'Mexican temporary resident visa', card: 'Whether your income or your bank balance reaches the Washington consulate\'s 2026 figures.',
    title: 'Mexican Temporary Resident Visa 2026: Income or Bank Balance',
    description: 'Mexican temporary resident visa in 2026: MX$83,640 a month net over six months, or MX$1,394,000 in the bank over twelve months, at the Washington consulate.',
    h1: 'Mexican temporary resident visa: income or savings',
    intro: 'For the Mexican temporary resident visa, each consulate publishes its own figures. These are the 2026 figures of the consulate in Washington.',
    resume: (h) => {
      const { mx, M } = K(h);
      const T = mx.temp;
      return `Mexico's temporary resident visa covers stays of more than ${T.stayMinDays} days and less than ${T.stayMaxYears} years. The 2026 requirements of the consular section of the Embassy of Mexico in Washington ask for economic solvency in one of two ways. Either bank or investment statements showing a minimum balance of ${h.m(T.minBalance, 'MXN')} over the last ${T.balanceMonths} months, or proof of a pension or salary of at least ${h.m(T.minIncome, 'MXN')} a month, free of taxes, over the last ${T.incomeMonths} months, with the matching bank statements. At the European Central Bank rate of ${h.date(h.P.fx.date)}, that is about ${h.m(M.toEur(T.minIncome, 'MXN'))} a month or ${h.m(M.toEur(T.minBalance, 'MXN'))} in the bank. The fee is US$${mx.fee}, not refunded if the visa is refused. Statements must be originals: plain printouts from online banking are not accepted unless stamped by the bank. After entering Mexico with the visa, you go to the nearest office of the National Migration Institute to get your residence card. Other consulates use other bases, so the same income can pass at one and fail at another.`;
    },
    faqs: (h) => {
      const { mx } = K(h);
      return [
        { q: 'Why do Mexican consulates ask for different amounts?', a: 'Each consulate publishes its own requirements and converts them from its own base. We show the Washington figures for 2026; check the page of the consulate where you will apply. The difference matters if you are close to the line.' },
        { q: 'Is the Mexican temporary residence income gross or net?', a: `Net. The Washington sheet asks for ${'MX$'}${h.num(mx.temp.minIncome)} a month free of taxes. You bring the last six pay slips or pension statements and the last six bank statements showing the deposits. A gross figure above the line can still fall below it once tax is taken out.` },
        { q: 'Can I work remotely on Mexican temporary residence?', a: 'The Washington sheet lists solvency by salary or pension without excluding remote work. Working for a Mexican employer is a different visa. Ask the consulate if your income is from freelance work rather than a salary, because the sheet speaks of salary or pension.' },
      ];
    },
    body: (h) => {
      const { mx, M } = K(h);
      const T = mx.temp;
      return `<h2>Mexican Temporary Resident Visa: the two ways to qualify</h2>
${h.table(['Route', 'In pesos', 'In euros', 'Period shown'], [['Monthly pension or salary, net', h.m(T.minIncome, 'MXN'), h.m(M.toEur(T.minIncome, 'MXN')), `last ${T.incomeMonths} months`], ['Or bank or investment balance', h.m(T.minBalance, 'MXN'), h.m(M.toEur(T.minBalance, 'MXN')), `last ${T.balanceMonths} months`]], 'Embassy of Mexico in Washington, 2026; European Central Bank rate', ['l', 'r', 'r', 'l'])}
<p>Source: the ${h.src('mxTemp', 'temporary resident sheet of the consulate in Washington')}, 2026. Euro amounts at the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>At the appointment</h2>
<p>One appointment per person, booked on the foreign ministry's system. The visa is usually ready the same day, though the consulate does not guarantee it. Documents issued outside the United States or Mexico need an apostille and an official Spanish translation.</p>
<h2>Aiming for permanent residence?</h2>
<p>Retirees can sometimes skip temporary residence: see ${h.a('mexico-permanent-residency', 'permanent residence for retirees')}.</p>`;
    },
  },
});
