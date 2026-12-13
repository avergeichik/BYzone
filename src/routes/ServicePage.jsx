import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MdArrowForward, MdCall, MdExpandMore } from 'react-icons/md';

import ContactSection from '../components/sections/ContactSection';
import { AREAS, EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../contact';
import { SERVICES, servicePhotos, photoOf } from '../services';

const BASE = import.meta.env.BASE_URL;
const SITE = 'https://byzoneconstruction.ca';

const ServicePage = ({ id }) => {
  const service = SERVICES.find((s) => s.id === id);
  const others = SERVICES.filter((s) => s.id !== id);
  const hero = photoOf(service.hero);
  const strip = servicePhotos(service.strip);
  const url = `${SITE}/${service.path}/`;
  const title = `${service.seo.title} | BYzone construction`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={service.seo.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={service.seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.name,
          description: service.seo.description,
          url,
          provider: {
            '@type': 'LocalBusiness',
            name: 'BYzone construction',
            url: `${SITE}/`,
            telephone: '+1 587-998-6760',
            email: EMAIL,
          },
          areaServed: AREAS.map((name) => ({ '@type': 'City', name })),
        })}</script>
      </Helmet>

      <section className="grid pt-16 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-16 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pr-12">
          <nav aria-label="Breadcrumb" className="text-sm text-on-surface-variant">
            <a href={BASE} className="underline underline-offset-4">BYzone construction</a>
            <span aria-hidden="true"> / </span>
            <a href={`${BASE}#services`} className="underline underline-offset-4">Services</a>
          </nav>
          <h1 className="display mt-5 text-[clamp(2.75rem,min(7vw,11svh),6.5rem)] text-ink">{service.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant sm:text-xl">{service.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="state btn btn-green !h-14 !px-8 !text-base">Get a Free Quote</a>
            <a href={PHONE_HREF} className="state btn btn-outlined !h-14 !px-8 !text-base">
              <MdCall size={20} aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <img
          src={hero.full}
          alt={hero.alt}
          fetchpriority="high"
          className="h-full max-h-[40rem] min-h-80 w-full object-cover lg:max-h-none"
        />
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="display text-4xl text-ink sm:text-5xl">What we do</h2>
            <p className="mt-5 text-lg text-on-surface-variant">{service.tagline}</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {service.items.map((item) => (
              <li key={item} className="border-b border-outline-variant py-3.5 text-lg">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {strip.length > 0 && (
        <section aria-label={`${service.name} projects`} className="bg-surface-container py-16">
          <div className="wrap">
            <h2 className="display text-3xl text-ink sm:text-4xl">Recent work</h2>
            <div className={`mt-8 grid grid-cols-2 gap-1.5 ${strip.length > 2 ? 'md:grid-cols-4' : 'md:grid-cols-2'}`}>
              {strip.map((photo) => (
                <img
                  key={photo.full}
                  src={photo.full}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="display text-4xl text-ink sm:text-5xl">Good to know</h2>
          <div className="border-t border-outline-variant">
            {service.faq.map(([question, answer]) => (
              <details key={question} className="group border-b border-outline-variant">
                <summary className="state flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold">
                  {question}
                  <MdExpandMore size={26} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-on-surface-variant">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant py-12">
        <div className="wrap">
          <p className="font-semibold text-on-surface-variant">Also from BYzone construction</p>
          <ul className="mt-3 grid gap-x-8 md:grid-cols-3">
            {others.map((other) => (
              <li key={other.id}>
                <a
                  href={`${BASE}${other.path}/`}
                  className="state flex items-center justify-between border-b border-outline-variant py-4 text-lg font-semibold text-primary"
                >
                  {other.name} <MdArrowForward size={22} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection defaultService={service.contactLabel} />
    </>
  );
};

export default ServicePage;
