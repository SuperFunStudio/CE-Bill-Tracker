// Did the reader arrive on this page with the browser's Back or Forward button? The home page uses it
// to skip its forward to /dashboard: a reader who goes back to the landing means to see the landing
// (founder, 2026-12-08: Back from Producer Check landed on the dashboard instead). Next's router turns
// Back/Forward into a popstate event just before it renders the page, so a page mounting within a
// moment of one arrived that way.
let lastPop = 0;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => { lastPop = Date.now(); });
}

// The first page of a visit can also be a Back/Forward arrival, from another site or after a full
// page load; the browser's navigation entry says so.
let firstCheck = true;

export function arrivedByBackForward(): boolean {
  if (firstCheck) {
    firstCheck = false;
    const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === 'back_forward') return true;
  }
  return Date.now() - lastPop < 2000;
}
