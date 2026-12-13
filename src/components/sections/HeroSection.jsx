import React from 'react';
import { FaInstagram } from 'react-icons/fa';
import { MdCall, MdStar } from 'react-icons/md';

import { INSTAGRAM_URL, PHONE_HREF, QUALITY_SLOGAN } from '../../contact';
import useReviews from '../../useReviews';

const BASE = import.meta.env.BASE_URL;

const HeroSection = () => {
  const reviews = useReviews();

  return (
    <section id="home" className="grid pt-16 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:py-8 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pr-12">
        <p className="w-fit rounded-lg bg-secondary-container px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-on-secondary-container">
          Trusted family-owned business
        </p>
        <h1 className="display mt-5 text-[clamp(2.75rem,min(6.6vw,9.5svh),6.25rem)] text-ink">
          Custom Windows &amp; Doors <span className="text-primary">Installation &amp; Services</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
          BYzone Construction helps homeowners enhance the beauty, comfort, and energy efficiency
          of their homes through custom window and door solutions, professional installation, and
          exceptional craftsmanship.
        </p>
        <p className="display mt-6 text-4xl text-secondary sm:text-5xl">{QUALITY_SLOGAN}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="state btn btn-green !h-14 !px-6 !text-base sm:!px-8">Get a Free Quote</a>
          <a href="#work" className="state btn btn-outlined !h-14 !px-6 !text-base sm:!px-8">View Our Work</a>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-2">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="state inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold text-primary">
            <FaInstagram size={18} aria-hidden="true" /> Follow on Instagram
          </a>
          <a href={PHONE_HREF} className="state inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold text-primary">
            <MdCall size={18} aria-hidden="true" /> Call us for a free estimate
          </a>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-outline-variant pt-6 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-on-surface-variant">Experience</dt>
            <dd className="font-semibold">15+ years</dd>
          </div>
          <div>
            <dt className="text-sm text-on-surface-variant">Coverage</dt>
            <dd className="font-semibold">Fully insured, WSIB registered</dd>
          </div>
          {reviews?.rating ? (
            <div>
              <dt className="text-sm text-on-surface-variant">Google rating</dt>
              <dd className="flex items-center gap-1 font-semibold">
                <MdStar size={20} className="text-[#E8A100]" aria-hidden="true" />
                <a href="#reviews" className="underline underline-offset-4">
                  {reviews.rating.toFixed(1)} from {reviews.total} reviews
                </a>
              </dd>
            </div>
          ) : (
            <div>
              <dt className="text-sm text-on-surface-variant">Based in</dt>
              <dd className="font-semibold">Ottawa, Ontario</dd>
            </div>
          )}
        </dl>
      </div>

      <figure className="relative min-h-[26rem] sm:min-h-[34rem] lg:min-h-0">
        <img
          src={`${BASE}gallery/full/gallery-01.webp`}
          alt="White bay window with a sloped seat board on a painted brick bungalow"
          width="1050"
          height="1400"
          fetchpriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
        <figcaption className="absolute bottom-0 left-0 bg-ink px-5 py-3 text-sm font-medium text-white">
          Bay window with a sloped seat board, one of our installs
        </figcaption>
      </figure>
    </section>
  );
};

export default HeroSection;
