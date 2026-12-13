import React, { useEffect, useRef, useState } from 'react';
import { MdCall, MdClose, MdMenu } from 'react-icons/md';

import { SIZES } from '../imageSizes';
import { NAV_ITEMS, PHONE_DISPLAY, PHONE_HREF } from '../contact';
import useSectionHref from '../useSectionHref';

const Brand = ({ href }) => (
  <a href={href('home')} className="flex shrink-0 items-center gap-2.5">
    <img
      src={`${import.meta.env.BASE_URL}logo-transparent-bg.png`}
      alt=""
      width={SIZES.logo.width}
      height={SIZES.logo.height}
      className="h-9 w-auto"
    />
    <span className="display text-xl text-primary min-[360px]:text-2xl">
      BYzone <span className="font-medium text-on-surface">construction</span>
    </span>
  </a>
);

const NavigationBar = () => {
  const drawer = useRef(null);
  const href = useSectionHref();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = () => drawer.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] ${
        scrolled ? 'bg-surface-container shadow-e2' : 'bg-surface'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Brand href={href} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ label, id }) => (
            <a key={id} href={href(id)} className="state rounded-full px-4 py-2 text-[15px] font-medium text-on-surface-variant">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={PHONE_HREF} className="state btn btn-filled !hidden !h-10 md:!inline-flex">
            <MdCall size={18} aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            aria-label="Open menu"
            className="state grid h-12 w-12 place-items-center rounded-full lg:hidden"
          >
            <MdMenu size={26} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Material modal navigation drawer. <dialog> brings Escape and focus
          handling with it. */}
      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => e.target === drawer.current && closeDrawer()}
        className="m-0 ml-auto h-full max-h-none w-80 max-w-[85vw] rounded-l-2xl bg-surface p-0 text-on-surface"
      >
        <div className="flex h-full flex-col p-3">
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close menu"
            className="state mb-2 grid h-12 w-12 place-items-center self-end rounded-full"
          >
            <MdClose size={24} aria-hidden="true" />
          </button>
          {NAV_ITEMS.map(({ label, id }) => (
            <a key={id} href={href(id)} onClick={closeDrawer} className="state rounded-full px-5 py-4 text-base font-medium">
              {label}
            </a>
          ))}
          <a href={PHONE_HREF} className="state btn btn-filled mt-auto">
            <MdCall size={18} aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </dialog>
    </header>
  );
};

export default NavigationBar;
