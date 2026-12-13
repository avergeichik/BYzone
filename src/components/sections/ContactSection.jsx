import React, { useEffect, useRef, useState } from 'react';

import PhotoPicker from '../PhotoPicker';
import { leadSource, track } from '../../analytics';
import preparePhoto, { MAX_PHOTOS } from '../../preparePhoto';
import { SERVICE_OPTIONS } from '../../services';
import { AREAS, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF } from '../../contact';

// Mirrors the caps the endpoint enforces. The server is the one that counts;
// these just stop someone pasting a novel into the box by accident.
const LIMITS = {
  name: 100,
  phone: 40,
  email: 150,
  message: 2000,
};

const ContactSection = ({ draft, defaultService = '' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState('phone');
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  // Honeypot: a field no person can see, so anything in it came from a bot.
  const [company, setCompany] = useState('');
  const [photos, setPhotos] = useState([]);
  const [addingPhotos, setAddingPhotos] = useState(false);
  const [photoProblem, setPhotoProblem] = useState('');

  // Previews hold memory until released, including on leaving the page.
  const previews = useRef(new Set());
  useEffect(() => () => previews.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const releasePhoto = ({ url }) => {
    URL.revokeObjectURL(url);
    previews.current.delete(url);
  };

  const addPhotos = async (files) => {
    const room = MAX_PHOTOS - photos.length;
    let problem = files.length > room ? `Only ${MAX_PHOTOS} photos fit in one request.` : '';
    setAddingPhotos(true);
    setPhotoProblem('');

    const added = [];
    for (const file of files.slice(0, room)) {
      try {
        const blob = await preparePhoto(file);
        const url = URL.createObjectURL(blob);
        previews.current.add(url);
        added.push({ id: url, url, blob });
      } catch {
        problem = `We could not read ${file.name}. Please try a JPG or PNG.`;
      }
    }

    setPhotos((current) => [...current, ...added]);
    setPhotoProblem(problem);
    setAddingPhotos(false);
  };

  const removePhoto = (id) => {
    photos.filter((photo) => photo.id === id).forEach(releasePhoto);
    setPhotos((current) => current.filter((photo) => photo.id !== id));
    setPhotoProblem('');
  };

  // A sketch sent over from the drawing tool. It replaces an earlier sketch
  // but never anything the visitor typed themselves.
  const lastSketch = useRef('');
  useEffect(() => {
    if (!draft) return;
    setService(draft.service);
    setMessage((typed) => {
      const own = typed.replace(lastSketch.current, '').trim();
      lastSketch.current = draft.message;
      return [draft.message, own].filter(Boolean).join('\n');
    });
    setSubmitStatus(null);
  }, [draft]);

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setService(defaultService);
    setMessage('');
    setPreferredContact('phone');
    photos.forEach(releasePhoto);
    setPhotos([]);
    setPhotoProblem('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Bots fill every field they find, including the hidden one. Show them the
    // same success they would get otherwise, so they have nothing to tune.
    if (company) {
      setSubmitStatus('success');
      resetForm();
      return;
    }

    const api = import.meta.env.VITE_API_URL;
    if (!api) {
      // Without this the form used to post to a relative path that no static
      // host answers, and every enquiry was quietly lost.
      console.error('VITE_API_URL is not set — the quote form has nowhere to post.');
      setSubmitStatus('error');
      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    const fields = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service,
      message: message.trim(),
      preferredContact,
      source: leadSource(),
    };

    // Plain JSON unless there are files to carry.
    let request = { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields) };
    if (photos.length) {
      const body = new FormData();
      Object.entries(fields).forEach(([key, value]) => body.append(key, value));
      photos.forEach(({ blob }, i) => body.append('photos', blob, `photo-${i + 1}.jpg`));
      // No Content-Type here: the browser adds it, with the multipart boundary.
      request = { body };
    }

    try {
      const response = await fetch(`${api}/quote`, { method: 'POST', ...request });
      if (response.ok) {
        const result = await response.json().catch(() => ({}));
        setSubmitStatus(result.photos === false ? 'no-photos' : 'success');
        // GA4's own name for an enquiry. The service is all that goes with it.
        track('generate_lead', { service: fields.service || 'not chosen' });
        resetForm();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
    setIsLoading(false);
  };

  return (
    <section id="contact" className="bg-ink py-20 text-white lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="display text-6xl sm:text-7xl">Get a Free Quote</h2>
          <p className="mt-5 max-w-md text-lg text-white/75">
            Tell us what you want opened, replaced or built. A neighbourhood and a rough size help.
          </p>
          <a href={PHONE_HREF} className="display mt-10 block text-5xl text-accent underline-offset-8 hover:underline">
            {PHONE_DISPLAY}
          </a>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-white/60">Email</dt>
              <dd><a href={`mailto:${EMAIL}`} className="break-all text-lg underline underline-offset-4">{EMAIL}</a></dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Instagram</dt>
              <dd>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-lg underline underline-offset-4">
                  {INSTAGRAM_HANDLE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Service area</dt>
              <dd className="text-lg">{AREAS.join(', ')}</dd>
            </div>
          </dl>
        </div>

        <div className="self-start rounded-[28px] bg-white p-6 text-on-surface shadow-e3 sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Hidden from people and from screen readers; only bots fill it. */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: 1,
                height: 1,
                margin: -1,
                padding: 0,
                border: 0,
                overflow: 'hidden',
                clip: 'rect(0 0 0 0)',
                whiteSpace: 'nowrap',
              }}
            >
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <input id="name" type="text" autoComplete="name" maxLength={LIMITS.name} value={name} onChange={(e) => setName(e.target.value)} required placeholder=" " />
                <label htmlFor="name">Full name *</label>
              </div>
              <div className="field">
                <input id="phone" type="tel" autoComplete="tel" maxLength={LIMITS.phone} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder=" " />
                <label htmlFor="phone">Phone</label>
              </div>
            </div>

            <div className="field">
              <input id="email" type="email" autoComplete="email" maxLength={LIMITS.email} value={email} onChange={(e) => setEmail(e.target.value)} required placeholder=" " />
              <label htmlFor="email">Email *</label>
            </div>

            <div className="field">
              <select id="service" value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Choose one</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <label htmlFor="service">What do you need?</label>
            </div>

            <div className="field">
              <textarea id="message" rows={4} maxLength={LIMITS.message} value={message} onChange={(e) => setMessage(e.target.value)} required placeholder=" " />
              <label htmlFor="message">About your project *</label>
            </div>

            <PhotoPicker
              photos={photos}
              busy={addingPhotos}
              problem={photoProblem}
              onAdd={addPhotos}
              onRemove={removePhoto}
            />

            <fieldset>
              <legend className="mb-2 text-sm text-on-surface-variant">Best way to reach you</legend>
              {/* Material segmented button */}
              <div className="inline-flex overflow-hidden rounded-full border border-outline">
                {['phone', 'email'].map((method) => (
                  <label
                    key={method}
                    className={`state cursor-pointer px-7 py-2.5 text-sm font-semibold capitalize has-[:focus-visible]:underline ${
                      preferredContact === method ? 'bg-secondary-container text-on-secondary-container' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferredContact"
                      value={method}
                      checked={preferredContact === method}
                      onChange={(e) => setPreferredContact(e.target.value)}
                      className="sr-only"
                    />
                    {method}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" disabled={isLoading || addingPhotos} className="state btn btn-green !h-14 w-full !text-base disabled:opacity-60">
              {isLoading ? 'Sending…' : 'Send request'}
            </button>
            <p className="text-center text-sm text-on-surface-variant">
              This is a request for a quote, not a booked appointment. We will contact you to arrange the next step.{' '}
              <a href={`${import.meta.env.BASE_URL}privacy/`} className="underline underline-offset-4">Privacy Policy</a>
            </p>
          </form>

          <div aria-live="polite">
            {submitStatus === 'success' && (
              <p className="mt-4 rounded bg-secondary-container p-4 font-medium text-on-secondary-container">
                Sent. We’ll be in touch shortly.
              </p>
            )}
            {submitStatus === 'no-photos' && (
              <p className="mt-4 rounded bg-error-container p-4 text-error">
                Your request was sent, but the photos did not go through. Please email them to{' '}
                <a href={`mailto:${EMAIL}`} className="break-all font-semibold underline">{EMAIL}</a>.
              </p>
            )}
            {submitStatus === 'error' && (
              <p className="mt-4 rounded bg-error-container p-4 text-error">
                We could not send that. Please try again, or call us at{' '}
                <a href={PHONE_HREF} className="font-semibold underline">{PHONE_DISPLAY}</a>.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
