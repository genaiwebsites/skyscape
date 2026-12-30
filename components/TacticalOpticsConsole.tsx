'use client';
import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export default function TacticalOpticsConsole() {
  const [mode, setMode] = useState<number>(0); // 0: RGB, 1: FLIR, 2: NEGATIVE

  const changeOptics = (newMode: number, modeName: string) => {
    setMode(newMode);
    trackEvent('optics_mode_changed', { mode: modeName });
    window.dispatchEvent(
      new CustomEvent('skyscape:optics', { detail: { mode: newMode } })
    );
  };

  return (
    <div className="optics-hud-wrap" role="group" aria-label="Hero lens mode">
      <div className="optics-hud-btn-group">
        <button
          type="button"
          className={`optics-btn ${mode === 0 ? 'active rgb' : ''}`}
          aria-pressed={mode === 0}
          onClick={() => changeOptics(0, 'RGB')}
          title="Natural color view"
        >
          Color
        </button>
        <button
          type="button"
          className={`optics-btn ${mode === 1 ? 'active flir' : ''}`}
          aria-pressed={mode === 1}
          onClick={() => changeOptics(1, 'FLIR')}
          title="Thermal infrared heatmap"
        >
          Thermal
        </button>
        <button
          type="button"
          className={`optics-btn ${mode === 2 ? 'active negative' : ''}`}
          aria-pressed={mode === 2}
          onClick={() => changeOptics(2, 'NEGATIVE')}
          title="Inverse monochrome infrared"
        >
          Mono IR
        </button>
      </div>
    </div>
  );
}
