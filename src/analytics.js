// Google Analytics, and which ad or link brought a visitor who asks for a quote.
//
// Nothing a visitor types is ever sent to Google: events carry the kind of
// action and the service chosen, no names, numbers or addresses.

const GA_ID = 'G-FL6K610EMZ';

// Only the real site is counted, so that local work and the draft copy do not
// show up as visitors.
const LIVE_HOSTS = ['byzoneconstruction.ca', 'www.byzoneconstruction.ca'];

const SOURCE_KEY = 'lead-source';

export function track(event, params = {}) {
  if (typeof window !== 'undefined') window.gtag?.('event', event, params);
}

// Read on arrival, because the address loses it on the next page.
function rememberSource() {
  const query = new URLSearchParams(window.location.search);
  const source = ['gclid', 'gbraid', 'wbraid'].some((key) => query.has(key))
    ? 'Google Ads'
    : [query.get('utm_source'), query.get('utm_medium')].filter(Boolean).join(' / ');
  if (!source) return;
  try {
    sessionStorage.setItem(SOURCE_KEY, source.slice(0, 80));
  } catch {
    // Storage can be switched off; the request is just sent without it.
  }
}

export function leadSource() {
  try {
    return sessionStorage.getItem(SOURCE_KEY) || '';
  } catch {
    return '';
  }
}

// One listener for every phone and email link, wherever it is on the page.
function trackContactClicks() {
  document.addEventListener('click', (e) => {
    const href = e.target.closest?.('a[href]')?.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('phone_click');
    else if (href.startsWith('mailto:')) track('email_click');
  });
}

export function initAnalytics() {
  rememberSource();
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, so this cannot be an arrow.
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  trackContactClicks();
}
