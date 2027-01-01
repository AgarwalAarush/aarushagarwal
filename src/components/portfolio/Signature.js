import { useEffect, useRef } from 'react';

// Pen width, travel time in milliseconds, centerline, optional pen lift before the stroke.
const strokes = [
  [2.613, 255, 'M0 85 Q21 61 48 14'],
  [4.087, 200, 'M48 14 C44 51 44 88 61 69'],
  [2.345, 170, 'M0 66 Q47 55 80 57', 72],
  [3.35, 225, 'M61 69 C67 61 77 54 81 60 C74 52 59 75 67 76 Q73 77 83 57 C76 79 82 80 92 69', 44],
  [3.35, 180, 'M92 69 L101 57 L98 76 Q106 54 113 59 Q114 64 122 59 L117 69'],
  [3.35, 155, 'M117 69 Q113 87 135 58 C128 84 141 76 149 69'],
  [3.35, 175, 'M149 69 L161 56 Q160 63 163 68 C168 77 155 79 152 74 Q159 80 173 69'],
  [3.35, 355, 'M173 69 Q188 50 196 25 L177 76 C195 52 204 51 198 67 Q192 83 218 69'],
  [2.613, 255, 'M243 85 Q264 61 291 14', 180],
  [4.087, 200, 'M291 14 C287 51 287 88 304 69'],
  [2.345, 170, 'M243 66 Q290 55 323 57', 72],
  [3.35, 400, 'M304 69 Q318 52 324 59 C314 54 301 80 311 76 Q318 73 327 56 Q320 93 305 105 Q293 113 306 99 L339 69', 44],
  [3.35, 225, 'M339 69 C345 61 355 54 359 60 C352 52 337 75 345 76 Q351 77 361 57 C354 79 360 80 370 69'],
  [3.35, 180, 'M370 69 L379 57 L376 76 Q384 54 391 59 Q392 64 400 59 L395 69'],
  [3.35, 200, 'M395 69 C390 80 400 79 410 58 C404 83 415 81 426 56 Q425 71 437 69'],
  [3.35, 225, 'M437 69 C443 61 453 54 457 60 C450 52 435 75 443 76 Q449 77 459 57 C452 79 458 80 468 69'],
  [3.35, 305, 'M468 69 Q484 48 490 26 C477 58 457 87 513 69'],
];

export default function Signature() {
  const pen = useRef(null);
  useEffect(() => {
    const svg = pen.current;
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    svg.dataset.ink = 'waiting';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= .55)) return;
      svg.dataset.ink = 'writing';
      observer.disconnect();
    }, { threshold: .55 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  let elapsed = 0;
  return (
    <svg className="signature" ref={pen} viewBox="0 0 534 128" aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(34 0) skewX(-17)">
        {strokes.map(([width, duration, d, pause = 0]) => {
          const delay = elapsed + pause;
          elapsed = delay + duration;
          return (
            <path key={d} d={d} pathLength="100" strokeWidth={width}
              style={{ animationDelay: delay+'ms', animationDuration: duration+'ms' }} />
          );
        })}
      </g>
    </svg>
  );
}
