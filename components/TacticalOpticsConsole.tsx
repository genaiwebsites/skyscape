'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const MODES = [
  { id: 0, key: 'rgb', event: 'RGB', label: 'Color', title: 'Natural color view' },
  { id: 1, key: 'flir', event: 'FLIR', label: 'Thermal', title: 'FLIR Ironbow thermal infrared' },
  { id: 2, key: 'negative', event: 'NEGATIVE', label: 'Mono IR', title: '720nm near-infrared monochrome' },
] as const;

export default function TacticalOpticsConsole() {
  const [mode, setMode] = useState<number>(0);
  const [snapping, setSnapping] = useState<boolean>(false);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [thumb, setThumb] = useState<{ x: number; w: number; ready: boolean }>({
    x: 0,
    w: 0,
    ready: false,
  });

  const measureThumb = useCallback((activeMode: number) => {
    const el = btnRefs.current[activeMode];
    if (!el) return;
    setThumb({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
  }, []);

  useLayoutEffect(() => {
    measureThumb(mode);
  }, [mode, measureThumb]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const update = () => measureThumb(mode);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    ro?.observe(group);
    window.addEventListener('resize', update);
    if (document.fonts?.ready) {
      document.fonts.ready.then(update);
    }
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [mode, measureThumb]);

  useEffect(() => {
    return () => {
      if (snapTimer.current) clearTimeout(snapTimer.current);
    };
  }, []);

  const changeOptics = (newMode: number, modeName: string) => {
    if (newMode === mode) return;
    const prevMode = mode;
    setMode(newMode);
    setSnapping(false);
    requestAnimationFrame(() => setSnapping(true));
    if (snapTimer.current) clearTimeout(snapTimer.current);
    snapTimer.current = setTimeout(() => setSnapping(false), 440);
    trackEvent('optics_mode_changed', { mode: modeName });
    window.dispatchEvent(
      new CustomEvent('skyscape:optics', { detail: { mode: newMode, prevMode } })
    );
  };

  const activeKey = MODES[mode]?.key ?? 'rgb';

  return (
    <div className={`optics-hud-wrap mode-${activeKey}`} role="group" aria-label="Hero lens mode">
      <span className={`optics-iris ${snapping ? 'snap' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.2" opacity="0.65" />
          <g className="iris-blades" style={{ transform: `rotate(${mode * 60}deg)` }}>
            <path d="M12 2.8v6.2M20 7.4l-5.4 3.1M20 16.6l-5.4-3.1M12 21.2V15M4 16.6l5.4-3.1M4 7.4l5.4 3.1" opacity="0.85" />
            <circle cx="12" cy="12" r="3.4" />
          </g>
        </svg>
      </span>
      <div className="optics-hud-btn-group" ref={groupRef}>
        <span
          className={`optics-thumb mode-${activeKey} ${thumb.ready ? 'ready' : ''}`}
          style={{
            transform: `translate3d(${thumb.x}px, 0, 0)`,
            width: thumb.w > 0 ? `${thumb.w}px` : undefined,
          }}
          aria-hidden="true"
        />
        {MODES.map((m, idx) => (
          <button
            key={m.key}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            className={`optics-btn ${mode === m.id ? `active ${m.key}` : ''}`}
            aria-pressed={mode === m.id}
            onClick={() => changeOptics(m.id, m.event)}
            title={m.title}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
