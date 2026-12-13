// What search engines are told about the company. Keep it the same as the
// Google Business Profile: hours, areas, phone and website should agree. No
// street address on purpose, since the work is done at the customer's home.

import { AREAS, EMAIL, INSTAGRAM_URL, PHONE_DISPLAY } from './contact';

const SITE = 'https://byzoneconstruction.ca';

export const BUSINESS = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE}/#business`,
  name: 'BYzone Construction',
  url: `${SITE}/`,
  description: 'Custom windows, entry doors, patio doors, egress windows and concrete cutting',
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  image: `${SITE}/og.jpg`,
  logo: `${SITE}/logo-transparent-bg.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ottawa',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  areaServed: AREAS.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '20:00',
  },
  sameAs: [INSTAGRAM_URL],
};
