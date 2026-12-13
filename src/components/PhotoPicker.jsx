import React from 'react';
import { MdAddAPhoto, MdClose } from 'react-icons/md';

import { MAX_PHOTOS } from '../preparePhoto';

// The photos themselves live in the form, which has to send and clear them.
const PhotoPicker = ({ photos, busy, problem, onAdd, onRemove }) => (
  <div>
    <p className="mb-2 text-sm text-on-surface-variant">
      Photos of the window, door or wall (optional, up to {MAX_PHOTOS})
    </p>
    <div className="flex flex-wrap gap-3">
      {photos.map((photo, i) => (
        <div key={photo.id} className="relative h-20 w-20">
          <img src={photo.url} alt={`Photo ${i + 1} to send`} className="h-full w-full rounded-lg border border-outline-variant object-cover" />
          <button
            type="button"
            onClick={() => onRemove(photo.id)}
            aria-label={`Remove photo ${i + 1}`}
            className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ink text-white shadow-e2"
          >
            <MdClose size={16} aria-hidden="true" />
          </button>
        </div>
      ))}

      {photos.length < MAX_PHOTOS && (
        <label className="state grid h-20 w-20 cursor-pointer place-items-center rounded-lg border border-dashed border-outline text-primary has-[:focus-visible]:border-2 has-[:focus-visible]:border-secondary">
          <MdAddAPhoto size={24} aria-hidden="true" />
          <span className="sr-only">Add photos</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={busy}
            className="sr-only"
            onChange={(e) => {
              onAdd([...e.target.files]);
              // Lets the same file be picked again after it has been removed.
              e.target.value = '';
            }}
          />
        </label>
      )}
    </div>
    <p aria-live="polite" className={`text-sm ${problem ? 'mt-2 text-error' : 'mt-2 text-on-surface-variant empty:mt-0'}`}>
      {busy ? 'Preparing photos…' : problem}
    </p>
  </div>
);

export default PhotoPicker;
