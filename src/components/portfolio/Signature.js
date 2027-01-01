import { useEffect, useRef } from 'react';

// Pen width, travel time in milliseconds, centerline, optional pen lift before the stroke.
const strokes = [
  [2.65, 310, 'M18 71 C-6 99 -8 70 14 65 C34 60 42 11 60 16 C69 19 62 35 60 42'],
  [3.6, 190, 'M60 42 C56 53 50 72 54 83'],
  [2.35, 260, 'M54 83 C52 69 21 62 19 71 C17 81 55 55 75 63'],
  [3.25, 220, 'M75 63 C65 54 51 90 66 82 C71 79 78 67 80 62 C72 84 77 88 91 69'],
  [3.3, 190, 'M91 69 C98 55 88 57 87 64 C86 70 101 63 104 64 C100 72 95 90 114 71'],
  [3.25, 245, 'M114 71 Q123 53 117 71 C108 98 130 77 136 62 C128 86 134 87 145 74'],
  [3, 200, 'M145 74 C153 64 158 55 153 59 C148 64 159 81 147 84 C137 86 136 79 147 79'],
  [2.3, 255, 'M147 79 C170 76 202 19 185 25 C173 29 168 58 159 83'],
  [3.45, 220, 'M159 83 C168 65 190 51 179 73 C169 92 188 82 196 74'],
  [2.65, 340, 'M209 84 C227 80 251 11 265 16 C273 19 263 43 260 51', 180],
  [3.65, 160, 'M260 51 C257 62 255 75 258 83'],
  [2.35, 230, 'M258 83 C255 68 211 82 214 70 C218 58 250 59 279 62'],
  [3.25, 200, 'M279 62 C266 57 253 90 270 81 C276 78 282 68 285 62'],
  [3.55, 200, 'M285 62 C278 81 278 93 265 109'],
  [2.45, 210, 'M265 109 C236 143 212 118 261 96 C287 86 292 59 307 63'],
  [3.25, 205, 'M307 63 C295 56 280 93 298 81 Q305 77 312 62 C304 89 314 86 325 68'],
  [3, 175, 'M325 68 C335 50 318 60 322 65 Q324 69 338 63 C332 79 332 89 349 70'],
  [3.15, 195, 'M349 70 C355 57 352 66 350 73 C344 95 362 76 366 64 C354 99 380 72 378 61 C377 57 369 73 396 63'],
  [3.25, 190, 'M396 63 C390 55 372 88 386 82 Q392 79 401 62 C393 90 405 82 415 70'],
  [2.7, 260, 'M415 70 C438 45 445 12 432 23 C420 33 400 82 418 83 C428 84 443 70 455 75'],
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
    <svg className="signature" ref={pen} viewBox="0 0 470 164" aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(22 14) skewX(-10)">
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
