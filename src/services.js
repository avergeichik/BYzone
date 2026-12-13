import { PHOTOS } from './photos';

// Everything the home page and the four service pages say about a service
// lives here. Items run from the most popular down: the home page shows the
// first `popular` of them and tucks the rest behind "View All Options".

export const SERVICES = [
  {
    id: 'windows',
    path: 'windows',
    name: 'Windows',
    contactLabel: 'Windows',
    tagline: 'Custom window solutions for residential and commercial properties.',
    popular: 6,
    items: [
      'Casement Windows',
      'Awning Windows',
      'Single & Double Slider Windows',
      'Single & Double Hung Windows',
      'Fixed & Picture Windows',
      'Bay & Bow Windows',
      'Tilt & Turn Windows',
      'Basement Windows',
      'Egress Windows',
      'Custom Shape & Architectural Windows',
      'Window Replacement & Installation',
      'Full-Frame & Retrofit Installation',
      'New Construction Installation',
      'Custom Window Openings',
      'Interior & Exterior Finishing',
      'Exterior Aluminum Capping',
    ],
    hero: 13,
    strip: [16, 0, 7, 8],
    seo: {
      title: 'Window Installation & Replacement in Ottawa',
      description:
        'Custom windows installed in Ottawa, Kanata, Stittsville and Barrhaven: casement, slider, bay and bow, egress and architectural windows. Free quotes from BYzone construction.',
    },
    intro:
      'Custom window solutions designed to enhance your home’s beauty, comfort, security and energy efficiency, for residential and commercial properties. Professionally installed with exceptional attention to detail.',
    faq: [
      [
        'What is the difference between full-frame and retrofit installation?',
        'A full-frame replacement takes out the old window together with its frame, so the opening can be inspected, repaired, insulated and flashed before the new window goes in. A retrofit (insert) replacement keeps the existing frame and fits the new window inside it. Which one is right depends on the condition of the frame and the wall around it, which we check on site.',
      ],
      [
        'What is exterior aluminum capping?',
        'Aluminum capping wraps the exterior trim around a window or door in a coating of aluminum. It protects the trim from rain and sun and needs very little upkeep.',
      ],
      [
        'Can you make a window bigger, or add a new one?',
        'Yes. Custom window openings and opening enlargements are part of our work. The wall is opened, a header is framed to carry the load above, and the window is fitted into the new opening.',
      ],
    ],
  },
  {
    id: 'entry-doors',
    path: 'entry-doors',
    name: 'Entry Doors',
    contactLabel: 'Entry Doors',
    tagline: 'Beautiful, secure, and energy-efficient entry door systems tailored to your property.',
    popular: 6,
    items: [
      'Steel Entry Doors',
      'Fiberglass Entry Doors',
      'Single Entry Doors',
      'Double Entry Doors',
      'Doors with Single or Double Sidelights',
      'Doors with Transoms',
      'Custom Entry Door Systems',
      'Decorative Glass Options',
      'French Doors',
      'Storm Doors',
      'Custom Door Openings',
      'Entry Door Replacement & Installation',
      'New Construction Installation',
      'Interior & Exterior Finishing',
      'Exterior Aluminum Capping',
    ],
    hero: 6,
    strip: [4, 5, 10, 15],
    seo: {
      title: 'Entry Door Installation & Replacement in Ottawa',
      description:
        'Steel and fiberglass entry doors, sidelights, transoms and double doors, installed in Ottawa, Kanata and Stittsville. Free quotes from BYzone construction.',
    },
    intro:
      'Beautiful, secure and energy-efficient entry door systems tailored to your property, professionally installed with exceptional attention to detail.',
    faq: [
      [
        'Should I choose a steel or a fiberglass door?',
        'Steel doors are strong and generally the more economical choice. Fiberglass resists dents and moisture and can be finished to look like wood. We will help you choose for your home and your budget.',
      ],
      [
        'What are sidelights and transoms?',
        'Sidelights are the narrow glass panels beside a door, and a transom is the glass panel above it. Both bring daylight into the entry, and we frame and fit them together with the door.',
      ],
      [
        'Do you replace existing doors and install them in new builds?',
        'Both. We do entry door replacement and installation, new construction installation, and custom door openings when the existing opening needs to change.',
      ],
    ],
  },
  {
    id: 'patio-doors',
    path: 'patio-doors',
    name: 'Patio Doors',
    contactLabel: 'Patio Doors',
    tagline:
      'Functional and elegant patio door solutions that connect indoor and outdoor living spaces.',
    popular: 6,
    items: [
      'Sliding Patio Doors',
      'Two-Panel Patio Doors',
      'Three-Panel Patio Doors',
      'Four-Panel Patio Doors',
      'French Patio Doors',
      'Swinging Patio Doors',
      'Custom-Sized Patio Doors',
      'Energy-Efficient Glass Options',
      'Patio Door Replacement & Installation',
      'New Construction Installation',
      'Window-to-Patio-Door Conversions',
      'Custom Patio Door Openings',
      'Interior & Exterior Finishing',
      'Exterior Aluminum Capping',
    ],
    hero: 1,
    strip: [2, 3],
    seo: {
      title: 'Patio Door Installation & Replacement in Ottawa',
      description:
        'Sliding, French and swinging patio doors in two, three and four panels, installed in Ottawa, Kanata and Stittsville. Free quotes from BYzone construction.',
    },
    intro:
      'Functional and elegant patio door solutions that connect indoor and outdoor living spaces, professionally installed with exceptional attention to detail.',
    faq: [
      [
        'Sliding, French or swinging: which patio door should I pick?',
        'Sliding doors glide on a track and need no room to swing. French and swinging patio doors open on hinges and give a wider clear opening. The right one depends on the room and on what is outside the door.',
      ],
      [
        'Can a window be turned into a patio door?',
        'Yes. Window-to-patio-door conversions are part of our work: the opening is enlarged and framed to suit the new door.',
      ],
      [
        'Can you fit a custom-sized patio door?',
        'Yes. We work with custom sizes, and with custom patio door openings when the wall has to be altered to take the door.',
      ],
    ],
  },
  {
    id: 'egress',
    path: 'egress-windows',
    name: 'Egress Windows & Concrete Cutting',
    contactLabel: 'Egress Windows & Concrete Cutting',
    tagline:
      'Professional basement window installations, custom opening enlargements, and concrete cutting solutions.',
    popular: 7,
    items: [
      'Basement Egress Window Installation',
      'Concrete Foundation Cutting',
      'Existing Window Opening Enlargement',
      'New Window Openings',
      'Window Well Installation',
      'Window-to-Door Conversions',
      'Custom Opening Solutions',
    ],
    hero: 11,
    strip: [14, 17],
    seo: {
      title: 'Egress Windows & Concrete Cutting in Ottawa',
      description:
        'Basement egress window installation, foundation cutting, window wells and opening enlargements in Ottawa and area. Free quotes from BYzone construction.',
    },
    intro:
      'Professional basement window installations, custom opening enlargements and concrete cutting solutions, from the first cut in the foundation to the finished window and well.',
    faq: [
      [
        'What is an egress window?',
        'An egress window is a basement window large enough to climb out of in an emergency. For a bedroom, Ontario’s building code asks for a clear opening of at least 0.35 m² with no side under 380 mm (15″). The clear opening is smaller than the frame, so we check it on site.',
      ],
      [
        'Do you cut through the concrete foundation?',
        'Yes. Concrete foundation cutting is part of this service, whether the opening is new or an existing window opening is being enlarged.',
      ],
      [
        'What is a window well?',
        'A window well is the dug-out area, with a retaining wall, that keeps soil away from a basement window and leaves room to climb out. We install window wells together with the window.',
      ],
    ],
  },
];

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.contactLabel), 'Other / Not sure'];

export const servicePhotos = (indexes) => indexes.map((i) => PHOTOS[i]);
export const photoOf = (index) => PHOTOS[index];
