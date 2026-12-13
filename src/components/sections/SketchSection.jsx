import React, { useState } from 'react';
import { MdArrowForward, MdCheck } from 'react-icons/md';

import WindowDrawing from '../WindowDrawing';

// width and height are [min, default, max] in inches.
const TYPES = [
  { id: 'casement', label: 'Casement', service: 'Windows', width: [36, 72, 120], height: [24, 48, 72] },
  { id: 'slider', label: 'Slider', service: 'Windows', width: [36, 60, 96], height: [24, 42, 60] },
  { id: 'bay', label: 'Bay', service: 'Windows', width: [60, 96, 144], height: [36, 54, 72] },
  { id: 'egress', label: 'Basement egress', service: 'Egress Windows & Concrete Cutting', width: [24, 36, 48], height: [20, 32, 48] },
  { id: 'patio', label: 'Patio door', service: 'Patio Doors', width: [60, 72, 192], height: [78, 80, 96] },
  { id: 'entry', label: 'Entry door', service: 'Entry Doors', width: [36, 60, 72], height: [80, 96, 108] },
];

const COLOURS = [
  { label: 'White', value: '#F4F5F7' },
  { label: 'Black', value: '#1B1D21' },
  { label: 'Grey', value: '#7D828A' },
  { label: 'Slate blue', value: '#546B7E' },
];

const Slider = ({ label, value, range: [min, , max], onChange }) => (
  <label className="block">
    <span className="flex justify-between font-semibold">
      {label} <span>{value}″</span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-2 h-6 w-full accent-[#7BE08A]"
    />
  </label>
);

const Chip = ({ selected, onClick, children }) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={`state inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold ${
      selected ? 'border-accent bg-accent text-ink' : 'border-white/40 text-white'
    }`}
  >
    {selected && <MdCheck size={18} aria-hidden="true" />}
    {children}
  </button>
);

const SketchSection = ({ onUse }) => {
  const [type, setType] = useState(TYPES[2]);
  const [colour, setColour] = useState(COLOURS[0]);
  const [size, setSize] = useState({ width: TYPES[2].width[1], height: TYPES[2].height[1] });

  const pick = (next) => {
    setType(next);
    setSize({ width: next.width[1], height: next.height[1] });
  };

  const summary = `${type.label}${type.service.endsWith('Doors') ? '' : ' window'}, ${colour.label.toLowerCase()} frame, about ${size.width}″ wide × ${size.height}″ high.`;

  return (
    <section id="sketch" className="bg-primary py-20 text-white lg:py-28">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h2 className="display text-5xl sm:text-6xl">Sketch your window</h2>
          <p className="mt-4 text-lg text-white/80">
            Pick a style and a rough size, then send it with your quote request. We take the exact
            measurements on site.
          </p>

          <fieldset className="mt-8">
            <legend className="mb-3 font-semibold">Style</legend>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t) => (
                <Chip key={t.id} selected={t.id === type.id} onClick={() => pick(t)}>{t.label}</Chip>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="mb-3 font-semibold">Frame colour</legend>
            <div className="flex flex-wrap gap-2">
              {COLOURS.map((c) => (
                <Chip key={c.label} selected={c.label === colour.label} onClick={() => setColour(c)}>
                  <span className="h-4 w-4 rounded-full border border-black/30" style={{ background: c.value }} aria-hidden="true" />
                  {c.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Slider label="Width" value={size.width} range={type.width} onChange={(width) => setSize((s) => ({ ...s, width }))} />
            <Slider label="Height" value={size.height} range={type.height} onChange={(height) => setSize((s) => ({ ...s, height }))} />
          </div>
        </div>

        <div className="bg-white p-3 text-on-surface shadow-e3">
          <WindowDrawing type={type.id} frame={colour.value} width={size.width} height={size.height} label={summary} />
          <div className="flex flex-col gap-4 p-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold" aria-live="polite">{summary}</p>
            <a
              href="#contact"
              onClick={() => onUse({ service: type.service, message: summary })}
              className="state btn btn-green shrink-0"
            >
              Add to My Quote <MdArrowForward size={20} aria-hidden="true" />
            </a>
          </div>
          {type.id === 'egress' && (
            <p className="border-t border-outline-variant px-3 py-3 text-sm text-on-surface-variant">
              For a bedroom, Ontario’s building code asks for a clear opening of at least 0.35 m²
              with no side under 380 mm (15″). The clear opening is smaller than the frame, so we
              check it on site.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SketchSection;
