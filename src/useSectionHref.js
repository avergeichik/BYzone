import { useLocation } from 'react-router-dom';

const BASE = import.meta.env.BASE_URL;

// Section links on the home page are plain anchors. Service pages have the
// quote form but not the other sections, so for those the link has to go home.
export default function useSectionHref() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  return (id) => (onHome || id === 'contact' ? `#${id}` : `${BASE}#${id}`);
}
