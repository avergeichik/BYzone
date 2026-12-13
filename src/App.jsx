import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MdCall } from 'react-icons/md';

import Home from './routes/Home';
import ServicePage from './routes/ServicePage';
import PrivacyPage from './routes/PrivacyPage';
import NavigationBar from './components/NavigationBar';
import Footer from './components/Footer';
import { PHONE_HREF } from './contact';
import { SERVICES } from './services';
import useSectionHref from './useSectionHref';

// Material ripple for anything carrying the `state` class.
function useRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const onPointerDown = (e) => {
      const target = e.target.closest?.('.state');
      if (!target) return;
      const box = target.getBoundingClientRect();
      const size = Math.hypot(box.width, box.height) * 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - box.left - size / 2}px;top:${e.clientY - box.top - size / 2}px`;
      ripple.addEventListener('animationend', () => ripple.remove());
      target.appendChild(ripple);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);
}

function App() {
  useRipple();
  const href = useSectionHref();

  return (
    <div className="flex min-h-screen flex-col pb-[4.5rem] md:pb-0">
      <NavigationBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          {SERVICES.map((s) => (
            <Route key={s.id} path={`/${s.path}`} element={<ServicePage id={s.id} />} />
          ))}
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />

      {/* Phones get the two things people actually do, always under the thumb. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-outline-variant bg-surface-container p-3 md:hidden">
        <a href={PHONE_HREF} className="state btn btn-outlined">
          <MdCall size={20} aria-hidden="true" /> Call
        </a>
        <a href={href('contact')} className="state btn btn-green">Get a Free Quote</a>
      </div>
    </div>
  );
}

export default App;
