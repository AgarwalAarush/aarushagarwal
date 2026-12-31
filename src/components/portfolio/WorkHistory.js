import { createContext, useContext, useEffect, useRef } from 'react';
import Link from 'next/link';

// Keep the expanded row, keyboard target and scroll offset across Next page changes.
const Trail = createContext(null);
export function WorkHistory({ children }) {
  const trail = useRef(null);
  return <Trail.Provider value={trail}>{children}</Trail.Provider>;
}

export function useWorkHistory() {
  return useContext(Trail);
}

export function WorkLink({ id, origin, expanded, children, ...props }) {
  const trail = useWorkHistory();
  return (
    <Link {...props} id={origin} href={'/projects/'+id} data-cue="open"
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        trail.current = { id, origin, expanded, scroll: window.scrollY };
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
      document.getElementById(previous.origin)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [previous,trail]);
  return previous?.expanded;
}
