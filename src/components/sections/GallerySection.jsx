import React, { useRef, useState } from 'react';
import { MdCheck, MdChevronLeft, MdChevronRight, MdClose } from 'react-icons/md';

import { SIZES } from '../../imageSizes';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../contact';
import { PHOTOS } from '../../photos';

// The order the "All" view shows them in: the strongest shots first, windows
// and doors mixed.
const ORDER = [16, 6, 13, 11, 12, 2, 0, 4, 9, 17, 10, 1, 7, 15, 5, 8, 3, 14];

const FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'windows', label: 'Windows' },
  { id: 'doors', label: 'Doors' },
  { id: 'basement', label: 'Basements' },
];

const FIRST_BATCH = 9;

const GallerySection = () => {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState(0);
  const dialog = useRef(null);

  const matching = ORDER.map((i) => PHOTOS[i]).filter((p) => filter === 'all' || p.category === filter);
  const visible = showAll ? matching : matching.slice(0, FIRST_BATCH);
  const current = matching[open] ?? matching[0];
  const step = (by) => setOpen((i) => (i + by + matching.length) % matching.length);

  const show = (index) => {
    setOpen(index);
    dialog.current?.showModal();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const round = 'state grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white';

  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-5xl text-ink sm:text-6xl">Our work, photographed on site</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => {
                  setFilter(id);
                  setShowAll(false);
                }}
                className={`state inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold ${
                  filter === id ? 'border-secondary-container bg-secondary-container text-on-secondary-container' : 'border-outline text-on-surface-variant'
                }`}
              >
                {filter === id && <MdCheck size={18} aria-hidden="true" />}
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-flow-dense grid-cols-2 gap-1.5 md:grid-cols-4">
          {visible.map((photo, i) => (
            <button
              key={photo.full}
              type="button"
              onClick={() => show(i)}
              // Every seventh tile is a double, which breaks up the grid.
              className={`group relative aspect-square overflow-hidden bg-surface-high ${i % 7 === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <img
                src={i % 7 === 0 ? photo.full : photo.thumb}
                alt={photo.alt}
                width={SIZES.galleryThumb.width}
                height={SIZES.galleryThumb.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {matching.length > FIRST_BATCH && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="state btn btn-outlined">
              {showAll ? 'Show fewer' : `Show all ${matching.length} photos`}
            </button>
          )}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
            More on Instagram, {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={current.alt}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="max-h-[92svh] w-[min(56rem,94vw)] max-w-none bg-ink p-0"
      >
        <div className="flex max-h-[92svh] flex-col">
          <img src={current.full} alt={current.alt} className="min-h-0 w-full flex-1 object-contain" />
          <div className="flex items-center gap-3 p-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={round}>
              <MdChevronLeft size={28} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={round}>
              <MdChevronRight size={28} aria-hidden="true" />
            </button>
            <p className="flex-1 text-sm text-white/80">{current.alt}</p>
            <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className={round}>
              <MdClose size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
};

export default GallerySection;
