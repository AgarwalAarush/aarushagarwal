import Image from 'next/image';
import { WorkLink } from './WorkHistory';

const plates = {
  bio: {
    number: 1,
    id: 'FlashInfer', src: '/generated/notebook/accelerator-study.webp',
    night: '/generated/notebook/accelerator-night.webp',
    name: 'Inside an AI accelerator',
    alt: 'Exploded GPU package with a silver lid, two orange compute dies, stacked memory and a substrate traced in gold',
  },
  research: {
    number: 2,
    id: 'FastGraph', src: '/generated/portfolio/detector.webp',
    name: 'The CMS detector at CERN',
    alt: 'A watercolor of the CMS detector with particle tracks radiating from the beam pipe',
  },
  projects: {
    number: 3,
    id: 'AutoReflex', src: '/generated/notebook/autoreflex-study.webp',
    night: '/generated/notebook/autoreflex-night.webp',
    name: 'The AutoReflex setup',
    alt: 'A global shutter camera on a cardboard box connects to a Jetson in a second box. A servo guides one mouse while a Raspberry Pi, breadboard and solenoid control clicks on another.',
  },
};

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

export default function NotebookFigure({ section, expanded }) {
  const plate = plates[section];
  const first = plate.number === 1;

  return (
    <figure className={'plate plate-' + section}>
      <WorkLink className="plateLink" origin={'illustration-' + plate.id} id={plate.id}
        expanded={expanded} aria-label={'Read about ' + plate.id}>
        <span className="plateArt">
          <Image className={plate.night ? 'dayArt' : undefined} src={plate.src}
            width={1120} height={1120} alt={plate.alt} unoptimized draggable={false}
            fetchPriority={first ? 'high' : 'auto'} />
          {plate.night && <Image className="nightArt" src={plate.night}
            width={1120} height={1120} alt={plate.alt} unoptimized draggable={false}
            fetchPriority={first ? 'high' : 'auto'} />}
          {plate.id === 'FastGraph' && <Tracks />}
        </span>
      </WorkLink>
      <figcaption>
        <span className="plateNumber">Fig. {plate.number}</span> {plate.name}
      </figcaption>
    </figure>
  );
}
