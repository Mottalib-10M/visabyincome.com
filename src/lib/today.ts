/** Date of the build (London). Pages cite it; components get it as a prop and correct it after hydration (§17.5). */
const now = new Date();
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
