/**
 * One page (calculator or guide) = ONE data file in `src/content/pages/`. It carries the text, the FAQ, the
 * sources, the tool settings and the links; routes, menus, footer, sitemap, schemas and internal links read it.
 */
import type { SourceKey, Params } from './engine/params';
import type { Cur } from './engine/index';

export type Lang = 'en';
export type Group = 'remote' | 'retire' | 'settle';
export interface FAQ { q: string; a: string }

/** Writing tools passed to the body: internal links, amounts in the right currency, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  /** Amount in a currency (€ by default). */
  m: (n: number, c?: Cur, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first, year included (§11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Quotable block: ONE paragraph of at least 120 words (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** The page's tool: a spec of lib/mini-specs.ts, used on this page only. */
  mini: string;
  /** Page the tool's link leads to. */
  miniHref?: string;
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
