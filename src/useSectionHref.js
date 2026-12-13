import { useLocation } from 'react-router-dom';

import { SERVICES } from './services';

const BASE = import.meta.env.BASE_URL;

// Section links on the home page are plain anchors. Service pages have the
// quote form but not the other sections, and the remaining pages have neither,
// so from there the link has to go home.
export default function useSectionHref() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const hasForm = onHome || SERVICES.some(({ path }) => pathname.replace(/\/$/, '') === `/${path}`);
  return (id) => (onHome || (hasForm && id === 'contact') ? `#${id}` : `${BASE}#${id}`);
}
