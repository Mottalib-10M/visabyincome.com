import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Which visas can I get?', method: 'Method and sources', about: 'About', widget: 'Embed the visa checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Short labels for the top menu (one or two words, §10.3); full labels on the home page and in the footer. */
const GROUP_LABEL: Record<Group, string> = { remote: 'Remote work', retire: 'Retiring', settle: 'Settling in' };
/** One line under each menu heading: the reader's situation (trame 2026-11-25). */
const GROUP_SUB: Record<Group, string> = { remote: 'Digital nomad visas: the income each one asks', retire: 'Pension and passive-income visas', settle: 'Permits, renewals, residence card, tax regimes' };
const GROUP_FULL: Record<Group, string> = { remote: 'Working remotely: digital nomad visas', retire: 'Retiring or living on savings', settle: 'Settling in: permits, renewals and tax' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Short top menu (testers 2026-11-25): narrow pages stay on the home page, in the footer and in related links. */
const HORS_MENU = new Set(['mexican-temporary-resident-visa', 'thailand-elite-visa', 'portugal-immigration']);
const inGroup = (g: Group, lang: Locale, court = false) => PAGES.filter((p) => p.group === g && !(court && HORS_MENU.has(p.id))).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): Array<NavCategory & { sub?: string }> => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_FULL)[g], ...(court ? { sub: GROUP_SUB[g] } : {}), links: inGroup(g, lang, court) })).filter((c) => c.links.length);
/** « Destination » in the menu: leads to that country's main page. */
const PAGE_PAYS: Array<[string, string]> = [['Spain', 'how-to-move-to-spain'], ['Portugal', 'portugal-residency'], ['Italy', 'italy-digital-nomad-visa'], ['Croatia', 'croatia-digital-nomad-visa'], ['Malaysia', 'malaysia-digital-nomad-visa'], ['Thailand', 'thailand-retirement-visa'], ['Mexico', 'mexico-permanent-residency'], ['UAE (Dubai)', 'dubai-residence-visa']];
export const navChoix = (lang: Locale) => ({ label: 'Destination', choisir: 'Country pages', options: PAGE_PAYS.map(([label, id]) => ({ label, href: route(id, lang) })) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
