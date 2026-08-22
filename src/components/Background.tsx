import React from 'react';

/**
 * Ambient page background.
 *
 * Stacking order (back to front), matching the site's depth model:
 *   1. Flat ink base
 *   2. Cinematic fog — large, very softly blurred drifting glows
 *   3. Faint engineering grid
 *   4. Vignette, to keep edges dark and content contrast high
 *
 * Everything here is `aria-hidden` and `pointer-events-none`: it never
 * intercepts clicks/scroll and never sits above real content.
 */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink" />

      {/* Fog: 5 layers on desktop, first 3 remain on mobile for performance */}
      <div className="fog-field">
        <div
          className="fog-layer fog-layer--1 absolute -left-[15%] -top-[10%] h-[42vw] w-[60vw] min-h-[320px] min-w-[420px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(150,160,178,0.16), rgba(150,160,178,0.05) 50%, transparent 72%)',
          }}
        />
        <div
          className="fog-layer fog-layer--2 absolute left-[18%] -top-[16%] h-[36vw] w-[46vw] min-h-[280px] min-w-[360px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(232,135,60,0.13), rgba(232,135,60,0.04) 50%, transparent 72%)',
          }}
        />
        <div
          className="fog-layer fog-layer--3 absolute right-[-16%] top-[22%] h-[40vw] w-[55vw] min-h-[300px] min-w-[400px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(130,140,158,0.15), rgba(130,140,158,0.04) 50%, transparent 72%)',
          }}
        />
        <div
          className="fog-layer fog-layer--4 absolute bottom-[-18%] right-[2%] hidden h-[36vw] w-[48vw] min-h-[260px] min-w-[360px] md:block"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(94,122,182,0.14), rgba(94,122,182,0.04) 50%, transparent 72%)',
          }}
        />
        <div
          className="fog-layer fog-layer--5 absolute -bottom-[22%] left-[8%] hidden h-[38vw] w-[52vw] min-h-[280px] min-w-[380px] md:block"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(150,150,160,0.12), rgba(150,150,160,0.03) 50%, transparent 72%)',
          }}
        />
      </div>

      <div className="grid-field absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
    </div>);

}