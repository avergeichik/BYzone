import React, { useState } from 'react';
import { MdArrowForward, MdCheck, MdExpandLess, MdExpandMore } from 'react-icons/md';

import { SERVICES, photoOf } from '../../services';

const BASE = import.meta.env.BASE_URL;
const [WINDOWS, ENTRY, PATIO, EGRESS] = SERVICES;

// The first few items show; the rest stay in the page, folded away, so the
// prerendered HTML still carries the full list.
const Column = ({ service }) => {
  const [open, setOpen] = useState(false);
  const photo = photoOf(service.hero);
  const shown = service.items.slice(0, service.popular);
  const rest = service.items.slice(service.popular);

  return (
    <article className="flex flex-col">
      <a href={`${BASE}${service.path}/`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={photo.full}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </a>
      <h3 className="display mt-6 text-4xl text-ink">{service.name}</h3>
      <p className="mt-3 text-on-surface-variant">{service.tagline}</p>

      <ul className="mt-5">
        {shown.map((item) => (
          <li key={item} className="border-b border-outline-variant py-3">{item}</li>
        ))}
      </ul>
      <ul id={`more-${service.id}`} hidden={!open}>
        {rest.map((item) => (
          <li key={item} className="border-b border-outline-variant py-3">{item}</li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`more-${service.id}`}
          onClick={() => setOpen((v) => !v)}
          className="state -ml-3 inline-flex h-10 items-center gap-1 rounded-full px-3 font-semibold text-primary"
        >
          {open ? 'Show Fewer' : 'View All Options'}
          {open ? <MdExpandLess size={22} aria-hidden="true" /> : <MdExpandMore size={22} aria-hidden="true" />}
        </button>
        <a
          href={`${BASE}${service.path}/`}
          className="state inline-flex h-10 items-center gap-1 rounded-full px-3 font-semibold text-secondary"
        >
          {service.name} details <MdArrowForward size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

const ServicesSection = ({ onUse }) => {
  const egressPhoto = photoOf(EGRESS.hero);

  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="display text-5xl text-ink sm:text-6xl">Our Services</h2>
          <p className="text-lg text-on-surface-variant">
            Custom window and door solutions designed to enhance your home’s beauty, comfort,
            security, and energy efficiency. Professionally installed with exceptional attention
            to detail.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {[WINDOWS, ENTRY, PATIO].map((service) => (
            <Column key={service.id} service={service} />
          ))}
        </div>

        {/* The featured service */}
        <div className="mt-20 grid bg-primary-container text-on-primary-container md:grid-cols-[0.8fr_1.2fr]">
          <img
            src={egressPhoto.full}
            alt={egressPhoto.alt}
            loading="lazy"
            decoding="async"
            className="h-full max-h-[34rem] min-h-72 w-full object-cover md:max-h-none"
          />
          <div className="p-7 sm:p-10 lg:p-14">
            <h3 className="display text-4xl sm:text-5xl">{EGRESS.name}</h3>
            <p className="mt-4 max-w-xl text-lg">{EGRESS.tagline}</p>
            <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
              {EGRESS.items.map((item) => (
                <li key={item} className="flex items-start gap-2 border-b border-primary/20 py-3 font-medium">
                  <MdCheck size={20} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                onClick={() => onUse?.({ service: EGRESS.contactLabel, message: '' })}
                className="state btn btn-green"
              >
                Get a Free Quote
              </a>
              <a href={`${BASE}${EGRESS.path}/`} className="state btn btn-outlined !border-primary/50">
                Egress details <MdArrowForward size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 border-t border-outline-variant pt-10 md:flex-row md:items-center md:justify-between">
          <p className="display max-w-2xl text-3xl text-ink sm:text-4xl">
            Looking for a custom window or door solution? Let’s discuss your project.
          </p>
          <a href="#contact" className="state btn btn-green !h-14 !px-8 !text-base shrink-0">Get a Free Quote</a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
