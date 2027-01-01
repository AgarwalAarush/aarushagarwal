import Image from 'next/image';
import { useEffect, useState } from 'react';
import ResearchFigure from './ResearchFigure';

function PreviewVideo({ src, title }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAnimate(!query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return <video key={String(animate)} aria-label={title} src={src} muted playsInline autoPlay={animate} loop preload="metadata" />;
}

export default function Visual({ src, title, preview=false, active=true }) {
  if (src === 'cover') return (
    <div className="paperCover">
      <div><strong>FastGraph</strong><span>Exact nearest-neighbor graphs on GPUs</span></div>
      <Image width={900} height={900} alt="Watercolor of the CMS particle detector" src="/generated/portfolio/detector.webp" unoptimized />
    </div>
  );
  if (['routing','latency','cache'].includes(src)) return <ResearchFigure kind={src} />;
  if (/\.(mp4|webm|ogg)$/i.test(src)) return active ? <PreviewVideo src={src} title={title}/> : null;
  return (
    <Image src={src} width={1600} height={900} alt={title} unoptimized
      sizes={preview?'280px':'(max-width: 960px) 90vw, 780px'} />
  );
}

export function Sources({ links }) {
  return links.map(([label,href]) => (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
  ));
}
