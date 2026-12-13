import React, { useRef, useState } from 'react';
import { MdCheckCircle, MdChevronLeft, MdChevronRight } from 'react-icons/md';

import { SIZES } from '../../imageSizes';

const BASE = import.meta.env.BASE_URL;

const POINTS = [
  'Over 15 years of professional industry experience',
  'Specialists in windows, entry doors, and patio doors',
  'Fully insured and WSIB registered',
  'Custom solutions tailored to your home',
  'Exceptional craftsmanship and attention to detail',
  'Honest communication and transparent pricing',
];

const PHOTOS = [
  'Owner of BYzone construction standing in front of a finished job',
  'Brick two-storey home with new windows and a rebuilt front porch',
  'White bay window with a sloped seat board on a stone and siding bungalow',
  'White sliding patio door in a stucco wall opening onto a deck',
].map((alt, i) => ({ alt, src: `${BASE}about/portrait-${i + 1}.webp` }));

const AboutSection = () => {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  const go = (by) => track.current?.scrollBy({ left: by * track.current.clientWidth, behavior: 'smooth' });
  const onScroll = (e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth));
  const round = 'state grid h-11 w-11 place-items-center rounded-full bg-ink/55 text-white';

  return (
    <section id="about" className="bg-surface-container">
      <div className="mx-auto grid max-w-[100rem] md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[36rem]">
          <div
            ref={track}
            onScroll={onScroll}
            className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PHOTOS.map((photo, i) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={SIZES.portrait.width}
                height={SIZES.portrait.height}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full shrink-0 snap-center object-cover object-top"
              />
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-0 left-0 bg-secondary px-6 py-3 text-white">
            <p className="display text-3xl">Local</p>
            <p className="text-sm font-medium">&amp; Trusted</p>
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={round}>
              <MdChevronLeft size={26} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={round}>
              <MdChevronRight size={26} aria-hidden="true" />
            </button>
          </div>
          <p className="absolute right-3 top-3 rounded bg-ink/55 px-2 py-1 text-xs font-semibold text-white" aria-hidden="true">
            {current + 1} / {PHOTOS.length}
          </p>
        </div>

        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16 xl:px-20">
          <h2 className="display max-w-3xl text-4xl text-ink sm:text-5xl lg:text-6xl">
            BYzone Construction — Your Trusted Window &amp; Door Specialists
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-on-surface-variant">
            <p>
              BYzone Construction is a family-owned business specializing in custom windows, entry
              doors, and patio doors. With over 15 years of professional experience, we are
              committed to delivering exceptional craftsmanship, precise installation, and
              long-lasting results.
            </p>
            <p>
              We understand that every home is unique. Our personalized approach ensures that
              every window and door solution complements your home’s architecture, enhances energy
              efficiency, improves security, and provides lasting comfort.
            </p>
            <p>
              From the initial consultation to the final installation, we are dedicated to
              quality, attention to detail, and customer satisfaction.
            </p>
          </div>
          <ul className="mt-8 grid max-w-2xl gap-x-8 gap-y-3 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-medium">
                <MdCheckCircle size={22} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
