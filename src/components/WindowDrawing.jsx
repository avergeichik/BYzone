import React from 'react';

// Front elevation of a window or door, to scale, with the usual drafting
// marks: dashed lines meet at the hinge side, arrows show which way it slides.

const EDGE = '#10151F';
const MARK = '#10335F';

const Glass = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#A9CBE6" stroke={EDGE} strokeWidth="1.5" />
    <path d={`M${x + w * 0.12} ${y + h * 0.45} L${x + w * 0.45} ${y + h * 0.08}`} stroke="#fff" strokeOpacity="0.7" strokeWidth="4" />
  </g>
);

const Hinge = ({ x, y, w, h, side }) => {
  const tip = side === 'left' ? x : x + w;
  const base = side === 'left' ? x + w : x;
  return <path d={`M${base} ${y} L${tip} ${y + h / 2} L${base} ${y + h}`} fill="none" stroke={MARK} strokeWidth="1.5" strokeDasharray="7 5" />;
};

const Arrow = ({ x, y, length }) => {
  const head = Math.sign(length) * 9;
  return (
    <path
      d={`M${x - length / 2} ${y} H${x + length / 2} m${-head} -7 l${head} 7 l${-head} 7`}
      fill="none"
      stroke={MARK}
      strokeWidth="2.5"
    />
  );
};

function body(type, { x, y, w, h }, frame) {
  const t = Math.max(7, Math.min(w, h) * 0.045); // frame thickness
  const shell = <rect x={x} y={y} width={w} height={h} fill={frame} stroke={EDGE} strokeWidth="2" />;
  const inner = { x: x + t, y: y + t, w: w - t * 2, h: h - t * 2 };

  // Splits the inside of the frame into panes with the given width ratios.
  const panes = (ratios) => {
    const total = ratios.reduce((a, b) => a + b, 0);
    const free = inner.w - t * (ratios.length - 1);
    let at = inner.x;
    return ratios.map((r) => {
      const pane = { x: at, y: inner.y, w: (free * r) / total, h: inner.h };
      at += pane.w + t;
      return pane;
    });
  };

  if (type === 'casement') {
    const [a, b, c] = panes([1, 1.3, 1]);
    return (
      <>
        {shell}
        {[a, b, c].map((p) => <Glass key={p.x} {...p} />)}
        <Hinge {...a} side="left" />
        <Hinge {...c} side="right" />
      </>
    );
  }

  if (type === 'slider' || type === 'patio') {
    const [a, b] = panes([1, 1]);
    return (
      <>
        {shell}
        <Glass {...a} />
        <Glass {...b} />
        <Arrow x={a.x + a.w / 2} y={a.y + a.h / 2} length={a.w * 0.5} />
        {type === 'patio' && <rect x={a.x + a.w - 10} y={a.y + a.h * 0.48} width="5" height={a.h * 0.1} fill={EDGE} />}
      </>
    );
  }

  if (type === 'bay') {
    const side = w * 0.2;
    const drop = h * 0.07;
    const left = `${x},${y + drop} ${x + side},${y} ${x + side},${y + h} ${x},${y + h - drop}`;
    const right = `${x + w},${y + drop} ${x + w - side},${y} ${x + w - side},${y + h} ${x + w},${y + h - drop}`;
    const flank = (outer, towards) =>
      `${outer + towards * t},${y + drop + t} ${outer + towards * (side - t)},${y + t * 1.4} ${outer + towards * (side - t)},${y + h - t * 1.4} ${outer + towards * t},${y + h - drop - t}`;
    return (
      <>
        {/* The sloped seat board under the unit */}
        <polygon points={`${x},${y + h - drop} ${x + side},${y + h} ${x + w - side},${y + h} ${x + w},${y + h - drop} ${x + w - side},${y + h + h * 0.16} ${x + side},${y + h + h * 0.16}`} fill={frame} stroke={EDGE} strokeWidth="2" />
        <polygon points={left} fill={frame} stroke={EDGE} strokeWidth="2" />
        <polygon points={right} fill={frame} stroke={EDGE} strokeWidth="2" />
        <polygon points={flank(x, 1)} fill="#8FB6D6" stroke={EDGE} strokeWidth="1.5" />
        <polygon points={flank(x + w, -1)} fill="#8FB6D6" stroke={EDGE} strokeWidth="1.5" />
        <rect x={x + side} y={y} width={w - side * 2} height={h} fill={frame} stroke={EDGE} strokeWidth="2" />
        <Glass x={x + side + t} y={y + t} w={w - side * 2 - t * 2} h={h - t * 2} />
      </>
    );
  }

  if (type === 'egress') {
    return (
      <>
        {/* Window well */}
        <path d={`M${x - 24} ${y + h * 0.45} V${y + h + 26} H${x + w + 24} V${y + h * 0.45}`} fill="none" stroke="#6E7887" strokeWidth="9" />
        {shell}
        <Glass {...inner} />
        <Hinge {...inner} side="left" />
      </>
    );
  }

  // Entry door with a sidelight and a transom
  const transom = h * 0.15;
  const sidelight = w * 0.24;
  const slab = { x: x + t, y: y + transom + t, w: w - sidelight - t * 2, h: h - transom - t * 2 };
  return (
    <>
      {shell}
      <Glass x={x + t} y={y + t} w={w - t * 2} h={transom - t} />
      <Glass x={x + w - sidelight} y={slab.y} w={sidelight - t} h={slab.h} />
      <rect x={slab.x} y={slab.y} width={slab.w} height={slab.h} fill={frame} stroke={EDGE} strokeWidth="2" />
      {[0.1, 0.31, 0.52].map((at) => (
        <Glass key={at} x={slab.x + slab.w * 0.22} y={slab.y + slab.h * at} w={slab.w * 0.56} h={slab.h * 0.14} />
      ))}
      <circle cx={slab.x + slab.w - 12} cy={slab.y + slab.h * 0.6} r="5" fill="#C9CDD4" stroke={EDGE} />
    </>
  );
}

const WindowDrawing = ({ type, frame, width, height, label }) => {
  const scale = Math.min(450 / width, 330 / height);
  const w = width * scale;
  const h = height * scale;
  const x = 340 - w / 2;
  const y = 220 - h / 2;
  const below = y + h + (type === 'bay' ? h * 0.16 : type === 'egress' ? 26 : 0) + 34;

  return (
    <svg viewBox="0 0 640 480" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 H0 V24" fill="none" stroke="#C9D5E8" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="480" fill="#F3F6FB" />
      <rect width="640" height="480" fill="url(#grid)" />
      {body(type, { x, y, w, h }, frame)}
      <g stroke={MARK} strokeWidth="1.5">
        <path d={`M${x} ${below} H${x + w} M${x} ${below - 9} v18 M${x + w} ${below - 9} v18`} />
        <path d={`M${x - 40} ${y} V${y + h} M${x - 49} ${y} h18 M${x - 49} ${y + h} h18`} />
      </g>
      <g fill={MARK} fontSize="20" fontWeight="700" textAnchor="middle">
        <text x="340" y={below + 24}>{width}″ wide</text>
        <text transform={`translate(${x - 50} ${y + h / 2}) rotate(-90)`}>{height}″ high</text>
      </g>
    </svg>
  );
};

export default WindowDrawing;
