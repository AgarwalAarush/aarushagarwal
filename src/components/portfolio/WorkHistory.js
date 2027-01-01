import { createContext, useContext, useEffect, useRef } from 'react';
import Link from 'next/link';

// Keep the expanded row, keyboard target and scroll offset across Next page changes.
const Trail = createContext(null);
const Base = createContext('');

export function useWorkBase() {
  return useContext(Base);
}

export function WorkHistory({ children, base = '' }) {
  const trail = useRef(null);
  return (
    <Base.Provider value={base}>
      <Trail.Provider value={trail}>{children}</Trail.Provider>
    </Base.Provider>
  );
}

export function useWorkHistory() {
  return useContext(Trail);
}

export function WorkLink({ id, origin, expanded, children, ...props }) {
  const trail = useWorkHistory();
  const base = useWorkBase();
  return (
    <Link {...props} id={origin} href={base+'/projects/'+id} data-cue={base === '/notebook' ? 'article' : 'open'}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        trail.current = { id, origin, expanded, scroll: window.scrollY, pointer: event.detail > 0 };
      }}>
      {children}
    </Link>
  );
}

export function useRestoreWork() {
  const trail = useWorkHistory();
  const previous = useRef(trail.current).current;
  useEffect(() => {
    if (!previous) return;
    trail.current = null;
    const frame = requestAnimationFrame(() => {
      window.scrollTo(0,previous.scroll);
      const target = document.getElementById(previous.origin);
      if (!target) return;
      // Escape switches the browser to keyboard modality even for a mouse-opened
      // project. Keep the tab position without drawing a ring on that return.
      if (previous.pointer) {
        target.dataset.pointerReturn = '';
        target.addEventListener('blur', () => delete target.dataset.pointerReturn, { once: true });
      }
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [previous,trail]);
  return previous;
}
