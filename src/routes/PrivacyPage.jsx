import React from 'react';
import { Helmet } from 'react-helmet-async';

import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../contact';

const URL = 'https://byzoneconstruction.ca/privacy/';
const TITLE = 'Privacy Policy | BYzone construction';
const DESCRIPTION = 'What BYzone construction collects when you ask for a quote, what it is used for and how to have it removed.';

// Keep this true to what the site and worker/ actually do. A new tracker, form
// field or service that receives data needs a line here.
const SECTIONS = [
  {
    title: 'What we collect',
    body: ['When you send a quote request we receive what you put in the form:'],
    list: [
      'your name and email address',
      'your phone number, if you give it',
      'the service you chose, your message and how you prefer to be contacted',
      'the ad or link that brought you to the site, when the web address shows it',
      'any photos you attach. They are resized in your browser before they are sent, which removes the location and camera details stored in them.',
    ],
    after: ['If you call, email or message us, we receive what you tell us that way.'],
  },
  {
    title: 'What we use it for',
    body: [
      'To answer your request, prepare a quote, arrange a visit and do the work. We do not sell your information, rent it or use it for advertising.',
    ],
  },
  {
    title: 'Who handles it for us',
    body: ['These services carry or store information so that the site and our replies work:'],
    list: [
      'Cloudflare receives the form and passes it on. It also counts visits to the site without using cookies.',
      'Google Analytics measures how the site is used: pages viewed, the device and rough location, and actions such as tapping the phone number or sending the form. It does not receive what you type into the form.',
      'Telegram delivers the request to our team.',
      'Resend and Google (Gmail) deliver and store the email copy.',
      'GitHub hosts the website and may log visitors’ IP addresses.',
      'Google serves the fonts the site uses, so your browser contacts Google when a page loads.',
    ],
    after: ['Some of these companies store data outside Canada, where the laws of that country apply to it.'],
  },
  {
    title: 'Cookies',
    body: [
      'Google Analytics stores cookies in your browser to tell visits apart. You can block or delete them in your browser settings, or install Google’s opt-out add-on from tools.google.com/dlpage/gaoptout. The site works without them.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep your request for as long as we need it to deal with your project, provide any follow-up service and meet our record-keeping obligations.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask what we hold about you, ask us to correct it or ask us to delete it. Contact us using the details below. If you are not satisfied with our answer, you can complain to the Office of the Privacy Commissioner of Canada.',
    ],
  },
];

const PrivacyPage = () => (
  <>
    <Helmet>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={URL} />
    </Helmet>

    <article className="wrap max-w-3xl pb-20 pt-28">
      <h1 className="display text-6xl text-ink sm:text-7xl">Privacy Policy</h1>
      <p className="mt-4 text-on-surface-variant">Last updated December 13, 2026</p>
      <p className="mt-8 text-lg leading-relaxed">
        This policy explains what BYzone construction, a window and door business in Ottawa, Ontario,
        does with the information you give us through this website.
      </p>

      {SECTIONS.map(({ title, body, list, after }) => (
        <section key={title} className="mt-10">
          <h2 className="display text-3xl text-ink">{title}</h2>
          {body.map((text) => (
            <p key={text} className="mt-3 leading-relaxed">{text}</p>
          ))}
          {list && (
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
              {list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {after?.map((text) => (
            <p key={text} className="mt-3 leading-relaxed">{text}</p>
          ))}
        </section>
      ))}

      <section className="mt-10">
        <h2 className="display text-3xl text-ink">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          Email <a href={`mailto:${EMAIL}`} className="break-all text-primary underline underline-offset-4">{EMAIL}</a>{' '}
          or call <a href={PHONE_HREF} className="text-primary underline underline-offset-4">{PHONE_DISPLAY}</a>.
        </p>
      </section>
    </article>
  </>
);

export default PrivacyPage;
