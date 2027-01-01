import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkLink } from './WorkHistory';
import { useCue } from './Preferences';

const plates = [
  {
    id: 'FastGraph', src: '/generated/portfolio/detector.webp',
    name: 'The CMS detector at CERN',
    alt: 'A watercolor of the CMS detector with particle tracks radiating from the beam pipe',
  },
  {
    id: 'FlashInfer', src: '/generated/notebook/gpu.webp',
    name: 'Inside a graphics card',
    alt: 'An exploded view of a graphics card, from the cooling fins to the GPU die',
  },
  {
    id: 'ProVision', src: '/generated/notebook/tennis.webp',
    name: 'Anatomy of a forehand',
    alt: 'A table tennis player mid-swing with sketches of the movement and ball trajectory',
  },
];

// The traces originate at the bore in the detector illustration.
function Tracks() {
  return (
    <svg aria-hidden="true" className="beam" viewBox="0 0 465 465" fill="none">
      {[
        'M163 261 Q71 258 8 187',
        'M163 261 Q62 237 17 297',
        'M163 261 Q93 232 63 165',
        'M163 261 Q72 270 48 351',
        'M163 261 Q65 253 2 248',
      ].map((d,i) => (
        <path key={d} d={d} pathLength={100} stroke="currentColor" strokeWidth={1.65}
          strokeLinecap="round" strokeDasharray="3 104" strokeDashoffset="4"
          style={{ animationDelay: (0.32 + i*.105)+'s' }}/>
      ))}
    </svg>
  );
}

export default function NotebookFigures({ expanded, initial }) {
  const [index, setIndex] = useState(() => Math.max(0, plates.findIndex(p => p.id === initial)));
  const plate = plates[index];
  const cue = useCue();
  const start = useRef(null);
  const change = delta => setIndex(i => (i + delta + plates.length) % plates.length);

  function keys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      cue('glass');
      change(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  function swipe(event) {
    const from = start.current;
    start.current = null;
    if (!from) return;
    const dx = event.changedTouches[0].clientX - from.clientX;
    const dy = event.changedTouches[0].clientY - from.clientY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      cue('glass');
      change(dx < 0 ? 1 : -1);
    }
  }

  return (
    <figure className="plates" aria-label="Project illustrations" aria-roledescription="carousel"
      onKeyDown={keys} onTouchStart={event => {
        start.current = event.touches.length === 1 ? event.touches[0] : null;
      }} onTouchEnd={swipe} onTouchCancel={() => { start.current = null; }}>
      <WorkLink className="plateLink" origin="illustration" id={plate.id} expanded={expanded}
        aria-label={'Read about '+plate.id}>
        <span className="plateArt" key={plate.id}>
          <Image src={plate.src} width={1120} height={1120} alt={plate.alt} priority={index === 0}
            unoptimized draggable={false} />
          {index === 0 && <Tracks/>}
        </span>
      </WorkLink>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <span className="plateNumber">Fig. {index+1}</span> {plate.name}
        </span>
        <span className="plateControls">
          <button type="button" aria-label="Previous illustration" onClick={() => change(-1)} data-cue="glass">
            <ChevronLeft size={16}/>
          </button>
          <button type="button" aria-label="Next illustration" onClick={() => change(1)} data-cue="glass">
            <ChevronRight size={16}/>
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
