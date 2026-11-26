/** Shortcuts shared by the page files: the parameters and the engine, through the helpers. */
import type { Helpers } from '../lib/guide-types';
export const K = (h: Helpers) => {
  const P = h.P as any;
  const M = h.M;
  return { P, M, es: P.es, pt: P.pt, it: P.it, hr: P.hr, my: P.my.deRantau, th: P.th, mx: P.mx, ae: P.ae,
    pct: (x: number) => `${Math.round(x * 100)}%`,
    yr: (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`,
    mo: (n: number) => `${n} ${n === 1 ? 'month' : 'months'}`,
  };
};
