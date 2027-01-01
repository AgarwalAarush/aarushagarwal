import { createContext, useContext, useEffect, useState } from 'react';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from 'next-themes';
import { playCue, unlockAudio } from '../../lib/interfaceSounds.mjs';

const AudioPreference = createContext(null);
const key = 'portfolio:sound';

export function Preferences({ children }) {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    try { setEnabled(localStorage.getItem(key) !== 'off'); } catch {}
  }, []);
  useEffect(() => {
    if (!enabled) return;
    let last = -Infinity;
    function audibleTarget(event) {
      const target = event.target.closest?.('.portfolio a, .portfolio button');
      return target?.closest('[data-silent]') ? null : target;
    }
    function activationCue(target) {
      if (target.dataset.cue !== undefined) return target.dataset.cue;
      if (!target.matches('a')) return '';
      return target.closest('.notebook') ? 'open' : 'link';
    }
    function over(event) {
      if (event.pointerType !== 'mouse') return;
      const target = audibleTarget(event);
      if (!target || target.contains(event.relatedTarget) || performance.now()-last < 60) return;
      // One quiet tick per text link or disclosure, never on nested icons or gallery controls.
      if (!target.matches('.preferences button, .workLine button, .workTitle, nav a, p a, .sourceLinks a, .caseStudy li a')) return;
      last = performance.now();
      playCue('hover');
    }
    function activate(event) {
      const target = audibleTarget(event);
      if (!target || target.disabled || event.metaKey || event.ctrlKey) {
        unlockAudio();
        return;
      }
      const cue = activationCue(target);
      if (cue) playCue(cue);
      else unlockAudio();
    }
    let pressed;
    function press(event) {
      pressed = event.pointerType === 'mouse' && event.button === 0;
      if (pressed) activate(event);
    }
    function click(event) {
      if (!pressed || event.detail === 0) activate(event);
      pressed = false;
    }
    const events = { pointerover: over, pointerdown: press, click, keydown: unlockAudio, touchend: unlockAudio };
    for (const [name, listener] of Object.entries(events)) document.addEventListener(name,listener,true);
    return () => {
      for (const [name, listener] of Object.entries(events)) document.removeEventListener(name,listener,true);
    };
  }, [enabled]);
  function toggle() {
    playCue(enabled ? 'close' : 'open');
    try { localStorage.setItem(key, enabled ? 'off' : 'on'); } catch {}
    setEnabled(!enabled);
  }
  return <AudioPreference.Provider value={{ enabled, toggle }}>{children}</AudioPreference.Provider>;
}

export function useCue() {
  const { enabled } = useContext(AudioPreference);
  return (cue) => { if (enabled) playCue(cue); };
}

export function Controls() {
  const { enabled,toggle } = useContext(AudioPreference);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted,setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === 'dark';
  const Speaker = enabled ? Volume2 : VolumeX;
  return (
    <div className="preferences">
      <button aria-pressed={enabled} aria-label="Sound effects" title={enabled ? 'Mute sound' : 'Enable sound'} onClick={toggle}>
        <Speaker size={16} />
      </button>
      <div className="schemes" role="group" aria-label="Appearance">
        {[['light',Sun],['dark',Moon]].map(([theme,Icon]) => (
          <button key={theme} aria-label={theme + ' mode'} aria-pressed={dark === (theme==='dark')}
            data-cue={dark === (theme==='dark') ? '' : theme} onClick={() => setTheme(theme)}>
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}
