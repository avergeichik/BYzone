import React, { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    title: 'Cut',
    text: 'The new size is marked out and the wall is opened. Enlarging an old window, or adding one where there was none, starts here.',
  },
  {
    title: 'Frame',
    text: 'A header takes over the load the missing wall used to carry. Studs and a rough sill give the window a square, solid opening.',
  },
  {
    title: 'Fit',
    text: 'The window goes in level and plumb, then gets shimmed, insulated and sealed against water and drafts.',
  },
  {
    title: 'Finish',
    text: 'Interior and exterior finishing, including exterior aluminum capping, and a clean site. The window opens, closes and locks the way it should.',
  },
];

// A drawing part that is only there for some of the steps, and slides in from
// `from` when it arrives.
const Part = ({ show, from = '0px, 0px', delay = 0, children }) => (
  <g
    className="part"
    style={{
      opacity: show ? 1 : 0,
      transform: `translate(${show ? '0px, 0px' : from})`,
      transitionDelay: show ? `${delay}ms` : '0ms',
    }}
  >
    {children}
  </g>
);

const lumber = { fill: '#E2B878', stroke: '#7A5526', strokeWidth: 1.5 };

const Label = ({ x, y, to, anchor = 'start', children }) => (
  <g>
    <line x1={x + (anchor === 'start' ? -6 : 6)} y1={y - 6} x2={to[0]} y2={to[1]} stroke="#fff" strokeWidth="1.5" />
    <circle cx={to[0]} cy={to[1]} r="3.5" fill="#fff" />
    <text x={x} y={y} textAnchor={anchor} fill="#fff" fontSize="20" fontWeight="600">
      {children}
    </text>
  </g>
);

const Drawing = ({ step }) => {
  const framing = step === 1 || step === 2;

  return (
    <svg
      viewBox="0 0 640 520"
      role="img"
      aria-label={`Wall drawing, step ${step + 1} of ${STEPS.length}: ${STEPS[step].title}`}
      className="h-full w-full"
    >
      <defs>
        <pattern id="brick" width="52" height="40" patternUnits="userSpaceOnUse">
          <rect width="52" height="40" fill="#C9BDB0" />
          <rect x="1" y="1" width="50" height="18" fill="#A65240" />
          <rect x="-25" y="21" width="50" height="18" fill="#9B4A3A" />
          <rect x="27" y="21" width="50" height="18" fill="#AE5A45" />
        </pattern>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFE6F7" />
          <stop offset="0.55" stopColor="#6E9CC4" />
          <stop offset="1" stopColor="#3C6690" />
        </linearGradient>
      </defs>

      <rect width="640" height="520" fill="url(#brick)" />

      {/* Veneer stripped back so the framing can be seen */}
      <Part show={framing}>
        <rect x="112" y="44" width="416" height="476" fill="#2A3140" />
      </Part>

      <rect x="200" y="150" width="240" height="210" fill="#0A0F1A" />

      <Part show={framing} from="0px, -50px">
        {[240, 313, 386].map((x) => <rect key={x} x={x} y="62" width="14" height="52" {...lumber} />)}
        <rect x="140" y="44" width="360" height="18" {...lumber} />
      </Part>
      <Part show={framing} from="-60px, 0px" delay={80}>
        <rect x="160" y="62" width="22" height="440" {...lumber} />
        <rect x="182" y="150" width="18" height="352" {...lumber} />
      </Part>
      <Part show={framing} from="60px, 0px" delay={160}>
        <rect x="458" y="62" width="22" height="440" {...lumber} />
        <rect x="440" y="150" width="18" height="352" {...lumber} />
      </Part>
      <Part show={framing} from="0px, -70px" delay={260}>
        <rect x="182" y="114" width="276" height="36" {...lumber} />
        <line x1="182" y1="132" x2="458" y2="132" stroke="#7A5526" strokeWidth="1.5" />
      </Part>
      <Part show={framing} from="0px, 60px" delay={340}>
        <rect x="200" y="360" width="240" height="18" {...lumber} />
        {[236, 313, 390].map((x) => <rect key={x} x={x} y="378" width="14" height="124" {...lumber} />)}
        <rect x="140" y="502" width="360" height="18" {...lumber} />
      </Part>

      {/* The window unit */}
      <Part show={step >= 2} from="0px, -36px" delay={120}>
        <rect x="205" y="155" width="230" height="200" fill="#F4F5F7" stroke="#222831" strokeWidth="2" />
        <rect x="219" y="169" width="95" height="172" fill="url(#glass)" stroke="#222831" strokeWidth="2" />
        <rect x="326" y="169" width="95" height="172" fill="url(#glass)" stroke="#222831" strokeWidth="2" />
      </Part>

      {/* Shims, seen only while the unit is being set */}
      <Part show={step === 2} delay={600}>
        {[[250, 351], [390, 351], [200, 200], [435, 200], [200, 300], [435, 300]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={x === 200 || x === 435 ? 5 : 16} height={x === 200 || x === 435 ? 16 : 9} fill="#7BE08A" />
        ))}
      </Part>

      {/* Lintel, capping, sill, and the right sash swung open */}
      <Part show={step === 3} delay={150}>
        <rect x="180" y="132" width="280" height="12" fill="#262B33" />
        <path d="M192 144 H448 V368 H192 Z M205 155 V355 H435 V155 Z" fill="#171B22" fillRule="evenodd" />
        <path d="M178 368 H462 L470 386 H170 Z" fill="#D5D7DC" stroke="#8A8F99" />
        <rect x="326" y="169" width="95" height="172" fill="#0A0F1A" />
        <polygon points="421,169 478,150 478,362 421,341" fill="url(#glass)" fillOpacity="0.85" stroke="#F4F5F7" strokeWidth="9" strokeLinejoin="round" />
      </Part>

      {/* Layout lines */}
      <Part show={step === 0}>
        <rect className="cut-line" x="200" y="150" width="240" height="210" fill="none" stroke="#7BE08A" strokeWidth="4" strokeDasharray="14 8" />
        <g stroke="#fff" strokeWidth="2">
          <path d="M200 118 H440 M200 108 V128 M440 108 V128" />
          <path d="M168 150 V360 M158 150 H178 M158 360 H178" />
        </g>
        <g fill="#fff" fontSize="22" fontWeight="600" textAnchor="middle">
          <text x="320" y="104">new width</text>
          <text transform="translate(150 255) rotate(-90)">new height</text>
        </g>
      </Part>

      <Part show={step === 1} delay={550}>
        <Label x={526} y={100} to={[420, 126]}>Header</Label>
        <Label x={526} y={250} to={[470, 262]}>King stud</Label>
        <Label x={114} y={300} to={[190, 312]} anchor="end">Jack stud</Label>
        <Label x={526} y={420} to={[420, 370]}>Rough sill</Label>
      </Part>
    </svg>
  );
};

const OpeningSection = () => {
  const [step, setStep] = useState(0);
  const items = useRef([]);

  // The step whose text crosses the lower-middle of the screen drives the
  // drawing. That line sits below the pinned drawing on phones too.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setStep(Number(entry.target.dataset.step));
        });
      },
      { rootMargin: '-68% 0px -31% 0px' }
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="bg-ink text-white">
      <div className="wrap pb-6 pt-20 lg:pt-28">
        <h2 className="display max-w-3xl text-5xl sm:text-6xl">What goes into a new opening</h2>
        <p className="mt-4 max-w-xl text-lg text-white/70">
          Most of a good window install ends up hidden in the wall. Scroll to build one.
        </p>
      </div>

      <div className="wrap grid lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="sticky top-16 z-10 aspect-[64/55] max-h-[46svh] w-full self-start lg:aspect-auto lg:max-h-none bg-ink py-3 lg:order-1 lg:h-[calc(100svh-4rem)] lg:py-10">
          <Drawing step={step} />
        </div>

        <ol className="lg:order-2">
          {STEPS.map(({ title, text }, i) => (
            <li
              key={title}
              ref={(el) => { items.current[i] = el; }}
              data-step={i}
              className="flex min-h-[52svh] items-center py-8 lg:min-h-[72svh]"
            >
              <div className={`border-l-4 pl-6 transition-colors duration-300 ${step === i ? 'border-accent' : 'border-white/15'}`}>
                <h3 className="display text-4xl sm:text-5xl">
                  <span className={step === i ? 'text-accent' : 'text-white/40'}>{i + 1}.</span> {title}
                </h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-white/80">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default OpeningSection;
