import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Visual from './Visual';
import { useCue } from './Preferences';
import { useWorkBase, useWorkHistory } from './WorkHistory';

export function CloseWork({ project, bottom=false }) {
  const router = useRouter();
  const trail = useWorkHistory();
  const play = useCue();
  const href = (useWorkBase() || '/') + '#work-' + project.id;

  function leave(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (trail.current?.id === project.id && !location.hash) {
      event.preventDefault();
      router.back();
    }
  }

  useEffect(() => {
    if (bottom) return;
    function escape(event) {
      if (event.key !== 'Escape' || event.defaultPrevented || document.fullscreenElement) return;
      play('close');
      if (trail.current?.id === project.id && !location.hash) router.back();
      else router.push(href);
    }
    document.addEventListener('keydown',escape);
    return () => document.removeEventListener('keydown',escape);
  }, [bottom,href,play,project.id,router,trail]);

  return (
    <Link href={href} onClick={leave} data-cue="close"
      className={bottom ? 'workReturn' : 'workExit round'} aria-label="Back to portfolio">
      {bottom ? '← Back to portfolio' : <X size={16} />}
    </Link>
  );
}

export default function Gallery({ project }) {
  const { title, gallery } = project;
  const [slide, setSlide] = useState(0);
  const start = useRef(null);
  const area = useRef(null);
  const play = useCue();
  const count = gallery.length;
  const concept = slide === 0 && project.conceptAlt;
  const step = delta => setSlide(i => (i + delta + count) % count);

  useEffect(() => {
    if (count < 2) return;
    function keys(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
          !['ArrowLeft','ArrowRight'].includes(event.key) ||
          area.current.getBoundingClientRect().bottom < 80 ||
          event.target.closest('input,textarea,video,pre,[contenteditable]')) return;
      event.preventDefault();
      play('glass');
      setSlide(i => (i + count + (event.key === 'ArrowLeft' ? -1 : 1)) % count);
    }
    window.addEventListener('keydown',keys);
    return () => window.removeEventListener('keydown',keys);
  }, [count,play]);

  function swipe(event) {
    const origin = start.current;
    start.current = null;
    if (!origin || count < 2) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)*1.5) {
      play('glass');
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section className="workGallery" aria-label={title+' gallery'} aria-roledescription="carousel" ref={area}>
      <div className="workStage"
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { start.current = null; }} onTouchEnd={swipe}>
        <div key={slide} className="workSlide">
          <Visual src={gallery[slide]} title={concept || title+' · '+(slide+1)+' of '+count} />
        </div>
        {count > 1 && <>
          <button aria-label="Previous image" data-cue="glass" className="round previous" onClick={() => step(-1)}><ChevronLeft size={17}/></button>
          <button aria-label="Next image" data-cue="glass" className="round next" onClick={() => step(1)}><ChevronRight size={17}/></button>
        </>}
      </div>
      <div className="workCaption" aria-live="polite">
        {title}{concept && <span className="conceptLabel"> · Interface concept</span>}
        <span className="sr-only"> · Image {slide+1} of {count}</span>
      </div>
      {count > 1 && <div className="workDots">
        {gallery.map((item,i) => <button key={item} aria-current={i===slide} data-cue="glass"
          aria-label={'Show image '+(i+1)} onClick={() => setSlide(i)} />)}
      </div>}
      <a className="skipGallery" href="#article">Read the case study ↓</a>
    </section>
  );
}
