import { useEffect, useRef } from 'react';

// Pen width, travel time in milliseconds, centerline, optional pen lift before the stroke.
const strokes = [
  [2.6, 310, 'M6 94 C27 73 44 25 55 21 Q59 20 57 33'],
  [4.1, 190, 'M57 33 Q50 66 55 82'],
  [2.6, 260, 'M55 82 C40 71 1 73 7 69 C13 65 49 63 72 61'],
  [3.25, 220, 'M72 61 C69 54 54 74 62 78 Q66 80 78 60 C75 67 68 85 81 74 Q88 68 91 60'],
  [3.55, 190, 'M91 60 Q86 82 91 73 Q99 56 105 60 C103 71 110 65 115 61'],
  [3.25, 245, 'M115 61 C111 71 111 86 122 72 L133 59 C128 69 121 85 139 70'],
  [3, 200, 'M139 70 Q156 50 151 60 C144 64 156 76 141 79 Q130 80 147 73'],
  [2.45, 255, 'M147 73 C174 61 189 16 172 42 Q165 52 157 76'],
  [3.6, 220, 'M157 76 C169 62 179 50 174 67 Q167 84 195 65'],
  [2.5, 340, 'M200 90 Q260 -11 252 32', 180],
  [4.2, 160, 'M252 32 Q244 66 249 81'],
  [2.4, 230, 'M249 81 C250 57 223 65 201 69 Q190 73 264 62'],
  [3.35, 200, 'M264 62 C262 55 248 80 256 78 Q261 77 270 61 C264 80 266 84 284 66'],
  [3.35, 200, 'M288 62 C281 57 267 79 278 76 Q284 74 293 59 L283 89'],
  [2.45, 210, 'M283 89 C269 127 229 123 283 89 L314 60'],
  [3.25, 205, 'M314 60 C307 57 292 78 300 78 Q305 77 317 60 C313 84 320 75 331 60'],
  [3, 175, 'M331 60 L326 75 Q350 42 343 65 Q352 60 353 61'],
  [3.5, 195, 'M353 61 C339 97 358 64 363 61 C351 94 371 67 375 59 Q375 69 383 63'],
  [3.2, 190, 'M389 61 C382 57 366 81 378 76 Q381 75 392 60 C386 82 390 83 407 65'],
  [2.65, 260, 'M407 65 C431 36 420 23 411 46 C395 87 399 82 444 63'],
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
      <g transform="translate(6 27) rotate(-7 195 70) translate(41 0) skewX(-26)">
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
