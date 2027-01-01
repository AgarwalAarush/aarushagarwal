import Image from 'next/image';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkLink } from './WorkHistory';

const plates = [
  {
    id: 'FastGraph', src: '/generated/portfolio/detector.webp',
    name: 'The CMS detector at CERN',
    alt: 'A watercolor of the CMS detector with particle tracks radiating from the beam pipe',
  },
  {
    id: 'AutoReflex', src: '/generated/notebook/autoreflex-study.webp',
    night: '/generated/notebook/autoreflex-night.webp',
    name: 'The AutoReflex setup',
    alt: 'A global shutter camera on a cardboard box connects to a Jetson in a second box. A servo guides one mouse while a Raspberry Pi, breadboard and solenoid control clicks on another.',
  },
  {
    id: 'FlashInfer', src: '/generated/notebook/accelerator-study.webp',
    night: '/generated/notebook/accelerator-night.webp',
    name: 'Inside an AI accelerator',
    alt: 'Exploded GPU package with a silver lid, two orange compute dies, stacked memory and a substrate traced in gold',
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

export function hasIllustration(id) {
  return plates.some(plate => plate.id === id);
}

export default function NotebookFigures({ expanded, selected, onSelect }) {
  const index = Math.max(0, plates.findIndex(p => p.id === selected));
  const plate = plates[index];
  const start = useRef(null);
  const change = delta => onSelect(plates[(index + delta + plates.length) % plates.length].id);

  function keys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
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
        {plates.map((item, i) => (
          <span className="plateArt" key={item.id} aria-hidden={index !== i}>
            <Image className={item.night ? 'dayArt' : undefined} src={item.src}
              width={1120} height={1120} alt={item.alt} priority={i === 0}
              fetchPriority={i === 0 ? 'high' : 'low'} unoptimized draggable={false} />
            {item.night && <Image className="nightArt" src={item.night} width={1120} height={1120}
              alt={item.alt} fetchPriority="low" unoptimized draggable={false} />}
            {i === 0 && index === 0 && <Tracks/>}
          </span>
        ))}
      </WorkLink>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <span className="plateNumber">Fig. {index+1}</span> {plate.name}
        </span>
        <span className="plateControls" data-silent="">
          <button type="button" aria-label="Previous illustration" onClick={() => change(-1)}>
            <ChevronLeft size={16}/>
          </button>
          <button type="button" aria-label="Next illustration" onClick={() => change(1)}>
            <ChevronRight size={16}/>
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
