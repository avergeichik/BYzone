import React from 'react';

import useSectionHref from '../useSectionHref';
import { SERVICES } from '../services';
import { AREAS, QUALITY_SLOGAN, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_ITEMS, PHONE_DISPLAY, PHONE_HREF } from '../contact';

const link = 'underline-offset-4 hover:text-white hover:underline';

const BASE = import.meta.env.BASE_URL;

const Footer = () => {
  const href = useSectionHref();
  return (
  <footer className="bg-ink text-white/70">
    <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <p className="display text-4xl text-white">BYzone construction</p>
        <p className="mt-3 max-w-sm">
          Custom windows, entry doors and patio doors in {AREAS.slice(0, -1).join(', ')} and {AREAS.at(-1)}.
        </p>
        <p className="display mt-4 text-2xl text-accent">{QUALITY_SLOGAN}</p>
      </div>
      <ul className="space-y-2">
        {SERVICES.map(({ id, name, path }) => (
          <li key={id}>
            <a href={`${BASE}${path}/`} className={link}>{name}</a>
          </li>
        ))}
        {NAV_ITEMS.filter(({ id }) => id !== 'services').map(({ label, id }) => (
          <li key={id}>
            <a href={href(id)} className={link}>{label}</a>
          </li>
        ))}
      </ul>
      <ul className="space-y-2">
        <li><a href={PHONE_HREF} className={link}>{PHONE_DISPLAY}</a></li>
        <li><a href={`mailto:${EMAIL}`} className={`${link} break-all`}>{EMAIL}</a></li>
        <li>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
            {INSTAGRAM_HANDLE}
          </a>
        </li>
      </ul>
    </div>
    <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 py-5 text-sm">
      <span>© {new Date().getFullYear()} BYzone construction</span>
      <a href={`${BASE}privacy/`} className={link}>Privacy Policy</a>
    </div>
  </footer>
  );
};

export default Footer;