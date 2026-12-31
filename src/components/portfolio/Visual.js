import Image from 'next/image';
import { useEffect, useState } from 'react';

const charts = {
  latency: ['Query rewriting','Median latency','Baseline',100,'Optimized',77,'Relative to baseline'],
  cache: ['First call','Blackwell · MXFP8','Compile',330,'From disk',40,'Milliseconds'],
  tuning: ['FP8 GEMM','Kernel latency','Original',100,'Retuned',92.3,'Relative to baseline'],
};

function Chart({ values }) {
  const [title, caption, first, a, second, b, unit] = values;
  return (
    <div className="plot">
      <strong>{title}</strong><small>{caption}</small>
      {[[first,a],[second,b]].map(([name,value]) => (
        <div className="plotRow" key={name}>
          <span>{name}</span><div><i style={{ width: value / a * 100 + '%' }} /></div>
          <b>{value}{unit === 'Milliseconds' ? ' ms' : '%'}</b>
        </div>
      ))}
      <small>{unit}</small>
    </div>
  );
}

function Routing() {
  return (
    <div className="plot routing">
      <strong>Dynamic MoE</strong>
      <svg viewBox="0 0 400 108" role="img" aria-label="Schematic of a router assigning tokens to a growing set of experts">
        {[0,1,2,3].map(i => (
          <g key={i} transform={`translate(${i*84+74},0)`}>
            <path d={`M${126-i*84} 18 C${126-i*84} 53 0 35 0 72`} stroke={i===3?'#ce623a':'#b6bdc4'} fill="none" strokeWidth="2"/>
            <rect x="-26" y="72" width="52" height="27" rx="6" fill={i===3?'#f4ded1':'#dbe4ed'}/>
            <text y="90" textAnchor="middle" fontSize="13" fill="#273642">{i===3?'+1':'E'+(i+1)}</text>
          </g>
        ))}
        <rect x="167" width="66" height="26" rx="6" fill="#263849"/>
        <text x="200" y="17" fontSize="13" textAnchor="middle" fill="white">Router</text>
      </svg>
      <small>Adding capacity for unfamiliar inputs</small>
    </div>
  );
}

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
  if (charts[src]) return <Chart values={charts[src]} />;
  if (src === 'routing') return <Routing />;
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
