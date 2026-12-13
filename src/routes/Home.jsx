import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';

import HeroSection from '../components/sections/HeroSection';
import OpeningSection from '../components/sections/OpeningSection';
import ServicesSection from '../components/sections/ServicesSection';
import SketchSection from '../components/sections/SketchSection';
import GallerySection from '../components/sections/GallerySection';
import AboutSection from '../components/sections/AboutSection';
import ReviewsSection from '../components/sections/ReviewsSection';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  // What the sketch tool hands to the quote form.
  const [draft, setDraft] = useState(null);

  return (
    <>
      <Helmet>
        <title>BYzone construction — Custom Windows &amp; Doors in Ottawa</title>
        <meta
          name="description"
          content="Custom windows, entry doors and patio doors, installed in Ottawa, Kanata, Stittsville and Barrhaven. Egress windows and concrete cutting. Fully insured, WSIB registered. Free quotes."
        />
        <meta name="keywords" content="window installation, window replacement, entry doors, patio doors, egress windows, concrete cutting, bay windows, Ottawa, Kanata, Stittsville" />
        <meta property="og:title" content="BYzone construction — Custom Windows &amp; Doors in Ottawa" />
        <meta
          property="og:description"
          content="Custom windows, entry doors and patio doors. Quality your home deserves."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://byzoneconstruction.ca/" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://byzoneconstruction.ca/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'BYzone construction',
          description: 'Custom windows, entry doors, patio doors, egress windows and concrete cutting',
          telephone: '+1 587-998-6760',
          email: 'byzoneconstruction@gmail.com',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Ottawa',
            addressRegion: 'ON',
          },
          sameAs: ['https://www.instagram.com/BYZONE_CONSTRUCTION/'],
        })}</script>
      </Helmet>

      <HeroSection />
      <OpeningSection />
      <ServicesSection onUse={setDraft} />
      <SketchSection onUse={setDraft} />
      <GallerySection />
      <AboutSection />
      <ReviewsSection />
      <ContactSection draft={draft} />
    </>
  );
};

export default Home;
