import { D } from '@/data/descent';
import { F } from '@/data/gallery';
import { HeaderNav, SkyscapeEngine, WorkGallery } from '@/components/ClientComponents';
import { ContactEmailLink, ContactInstagramLink } from '@/components/ContactLink';

export default function Home() {
  return (
    <>
      {/* ── Tactile Darkroom Atmospheric Layers (fixed, GPU-safe) ── */}
      <div className="atm-field" aria-hidden="true" />
      <div className="sky-optic-grid" aria-hidden="true" />
      <div className="sky-optic-bg" aria-hidden="true">
        <svg className="sky-optic-svg" viewBox="0 0 800 800" fill="none">
          {/* Outer azimuth degree ring (slow drift) */}
          <g className="sky-optic-dial">
            <circle cx="400" cy="400" r="356" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.4" />
            <circle cx="400" cy="400" r="342" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.5 16.5" strokeOpacity="0.55" />
            <circle cx="400" cy="400" r="300" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 10" strokeOpacity="0.28" />
            <g stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45">
              <line x1="400" y1="26" x2="400" y2="54" />
              <line x1="400" y1="746" x2="400" y2="774" />
              <line x1="26" y1="400" x2="54" y2="400" />
              <line x1="746" y1="400" x2="774" y2="400" />
            </g>
            <g stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.28">
              <line x1="148" y1="148" x2="164" y2="164" />
              <line x1="652" y1="148" x2="636" y2="164" />
              <line x1="148" y1="652" x2="164" y2="636" />
              <line x1="652" y1="652" x2="636" y2="636" />
            </g>
          </g>

          {/* Static calibrated altitude rings & nadir crosshair */}
          <circle cx="400" cy="400" r="244" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.24" />
          <circle cx="400" cy="400" r="168" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 7" strokeOpacity="0.32" />
          <circle cx="400" cy="400" r="96" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.26" />
          <line x1="400" y1="90" x2="400" y2="710" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.16" />
          <line x1="90" y1="400" x2="710" y2="400" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.16" />
          <circle cx="400" cy="400" r="3" fill="currentColor" fillOpacity="0.55" />

          {/* Pulsating radio-altimeter ping rings */}
          <circle className="sky-ping sky-ping-a" cx="400" cy="400" r="96" stroke="currentColor" strokeWidth="0.9" />
          <circle className="sky-ping sky-ping-b" cx="400" cy="400" r="96" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </div>
      <div className="earthshift" id="earthshift" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* ── Minimalist Optical Preloader ── */}
      <div className="pre" id="pre">
        <div className="pre-optic-grid" aria-hidden="true" />

        {/* Quiet top bar */}
        <div className="pre-top">
          <div className="pre-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/marks/skyscape-mark-small-white.svg"
              alt=""
              className="pre-logo"
              width={26}
              height={26}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/wordmarks/skyscape-wordmark-single-white.svg"
              alt="Skyscape Photography"
              className="pre-wordmark"
              width={228}
              height={9}
            />
          </div>
          <div className="pre-tele-status">
            <span id="preSats" className="sats-tag">Acquiring GPS</span>
          </div>
        </div>

        {/* Center optical nadir aperture & restrained live telemetry */}
        <div className="pre-flight-hud" aria-hidden="true">
          <div className="pre-hud-wing left">
            <div className="hud-metric">
              <small>Pitch</small>
              <b id="hudPitch">-15.4°</b>
            </div>
            <div className="hud-metric">
              <small>Roll</small>
              <b id="hudRoll">+0.8°</b>
            </div>
            <div className="hud-metric">
              <small>V/S</small>
              <b id="hudVS">+1.8 m/s</b>
            </div>
            <div className="hud-metric">
              <small>Wind</small>
              <b id="hudWind">3.2 m/s</b>
            </div>
          </div>

          <div className="pre-drone-stage">
            {/* Layer 1: Precision optical radar & azimuth compass (behind drone) */}
            <svg className="pre-aperture-svg" viewBox="0 0 320 320" fill="none">
              <circle cx="160" cy="160" r="146" stroke="rgba(242,241,237,0.12)" strokeWidth="0.7" />
              <g className="pre-dial">
                <circle cx="160" cy="160" r="134" stroke="rgba(200, 205, 211,0.34)" strokeWidth="3.2" strokeDasharray="0.7 13.33" />
                <circle cx="160" cy="160" r="134" stroke="rgba(242,241,237,0.42)" strokeWidth="5.5" strokeDasharray="0.9 69.26" />
                <circle cx="160" cy="160" r="126" stroke="rgba(242,241,237,0.10)" strokeWidth="0.6" />
              </g>
              <circle cx="160" cy="160" r="98" stroke="rgba(242,241,237,0.12)" strokeWidth="0.65" strokeDasharray="2 5" />
              <circle cx="160" cy="160" r="58" stroke="rgba(200, 205, 211,0.22)" strokeWidth="0.65" />
              {/* Subtle axis hairlines leaving center crisp behind fuselage */}
              <line x1="160" y1="10" x2="160" y2="92" stroke="rgba(242,241,237,0.16)" strokeWidth="0.6" />
              <line x1="160" y1="228" x2="160" y2="310" stroke="rgba(242,241,237,0.14)" strokeWidth="0.6" />
              <line x1="10" y1="160" x2="92" y2="160" stroke="rgba(242,241,237,0.14)" strokeWidth="0.6" />
              <line x1="228" y1="160" x2="310" y2="160" stroke="rgba(242,241,237,0.14)" strokeWidth="0.6" />
              {/* Cardinal index ticks */}
              <line x1="160" y1="6" x2="160" y2="18" stroke="rgba(242,241,237,0.68)" strokeWidth="1" />
              <line x1="160" y1="302" x2="160" y2="314" stroke="rgba(242,241,237,0.28)" strokeWidth="0.8" />
              <line x1="6" y1="160" x2="18" y2="160" stroke="rgba(242,241,237,0.28)" strokeWidth="0.8" />
              <line x1="302" y1="160" x2="314" y2="160" stroke="rgba(242,241,237,0.28)" strokeWidth="0.8" />
              {/* Expanding radio-altimeter ping rings */}
              <circle className="pre-ping pre-ping-a" cx="160" cy="160" r="34" stroke="rgba(200, 205, 211,0.5)" strokeWidth="0.75" />
              <circle className="pre-ping pre-ping-b" cx="160" cy="160" r="34" stroke="rgba(200, 205, 211,0.5)" strokeWidth="0.75" />
            </svg>

            {/* Layer 2: Precision top-down orthographic quadcopter (DJI Air 2S blueprint) */}
            <svg className="pre-drone-svg" viewBox="0 0 240 240" fill="none">
              {/* Rotor wash disc halos */}
              <circle cx="52" cy="64" r="34" stroke="rgba(200, 205, 211,0.24)" strokeWidth="0.6" strokeDasharray="3 4" />
              <circle cx="188" cy="64" r="34" stroke="rgba(200, 205, 211,0.24)" strokeWidth="0.6" strokeDasharray="3 4" />
              <circle cx="62" cy="176" r="32" stroke="rgba(200, 205, 211,0.20)" strokeWidth="0.6" strokeDasharray="3 4" />
              <circle cx="178" cy="176" r="32" stroke="rgba(200, 205, 211,0.20)" strokeWidth="0.6" strokeDasharray="3 4" />

              {/* Swept tapered carbon arms (front wider, rear swept back) */}
              <path d="M107 104 L55 61 L49 67 L101 114 Z" fill="#13171C" stroke="rgba(242,241,237,0.58)" strokeWidth="0.85" strokeLinejoin="round" />
              <path d="M133 104 L185 61 L191 67 L139 114 Z" fill="#13171C" stroke="rgba(242,241,237,0.58)" strokeWidth="0.85" strokeLinejoin="round" />
              <path d="M108 138 L59 173 L65 179 L111 146 Z" fill="#13171C" stroke="rgba(242,241,237,0.52)" strokeWidth="0.85" strokeLinejoin="round" />
              <path d="M132 138 L181 173 L175 179 L129 146 Z" fill="#13171C" stroke="rgba(242,241,237,0.52)" strokeWidth="0.85" strokeLinejoin="round" />

              {/* Subtle folding hinge joints on arms */}
              <line x1="94" y1="98" x2="100" y2="106" stroke="rgba(200, 205, 211,0.45)" strokeWidth="0.7" />
              <line x1="146" y1="98" x2="140" y2="106" stroke="rgba(200, 205, 211,0.45)" strokeWidth="0.7" />
              <line x1="98" y1="146" x2="104" y2="152" stroke="rgba(200, 205, 211,0.4)" strokeWidth="0.7" />
              <line x1="142" y1="146" x2="136" y2="152" stroke="rgba(200, 205, 211,0.4)" strokeWidth="0.7" />

              {/* Central sculpted fuselage (DJI Air 2S planform) */}
              <path
                d="M120 74 C128 74 134 80 135 89 L136 135 C135 149 129 162 124 166 L116 166 C111 162 105 149 104 135 L105 89 C106 80 112 74 120 74 Z"
                fill="#111519"
                stroke="rgba(242,241,237,0.82)"
                strokeWidth="1.05"
                strokeLinejoin="round"
              />
              {/* Dorsal canopy & battery bay seamlines */}
              <path d="M111 93 L129 93 L128 148 C126 151 123 153 120 153 C117 153 114 151 112 148 Z" fill="#171C22" stroke="rgba(200, 205, 211,0.34)" strokeWidth="0.7" />
              <line x1="112" y1="116" x2="128" y2="116" stroke="rgba(242,241,237,0.22)" strokeWidth="0.6" />
              {/* Forward obstacle-sensing optical pair */}
              <rect x="111" y="79" width="5.5" height="2.4" rx="1" fill="rgba(200, 205, 211,0.55)" />
              <rect x="123.5" y="79" width="5.5" height="2.4" rx="1" fill="rgba(200, 205, 211,0.55)" />
              {/* Nose 1" CMOS gimbal housing */}
              <circle cx="120" cy="87" r="3.4" fill="#0B0D0F" stroke="rgba(200, 205, 211,0.72)" strokeWidth="0.8" />
              <circle cx="120" cy="87" r="1.2" fill="var(--haze)" />
              {/* Battery charge micro-dots */}
              <circle cx="120" cy="127" r="0.9" fill="rgba(242,241,237,0.7)" />
              <circle cx="120" cy="132" r="0.9" fill="rgba(242,241,237,0.7)" />
              <circle cx="120" cy="137" r="0.9" fill="rgba(242,241,237,0.45)" />
              <circle cx="120" cy="142" r="0.9" fill="rgba(242,241,237,0.25)" />
              {/* Rear cooling vents */}
              <line x1="115" y1="158" x2="125" y2="158" stroke="rgba(242,241,237,0.28)" strokeWidth="0.6" />
              <line x1="117" y1="161" x2="123" y2="161" stroke="rgba(242,241,237,0.2)" strokeWidth="0.6" />

              {/* Spinning rotor blades: FL (CW) */}
              <g className="pre-rotor rotor-fl">
                <circle cx="52" cy="64" r="31" stroke="rgba(242,241,237,0.18)" strokeWidth="0.7" strokeDasharray="24 72" />
                <path d="M52 64 C40 61 28 60 19 63 C28 67 40 67 52 64 Z" fill="rgba(242,241,237,0.48)" />
                <path d="M52 64 C64 67 76 68 85 65 C76 61 64 61 52 64 Z" fill="rgba(242,241,237,0.48)" />
              </g>
              {/* FR (CCW) */}
              <g className="pre-rotor rotor-fr">
                <circle cx="188" cy="64" r="31" stroke="rgba(242,241,237,0.18)" strokeWidth="0.7" strokeDasharray="24 72" />
                <path d="M188 64 C176 61 164 60 155 63 C164 67 176 67 188 64 Z" fill="rgba(242,241,237,0.48)" />
                <path d="M188 64 C200 67 212 68 221 65 C212 61 200 61 188 64 Z" fill="rgba(242,241,237,0.48)" />
              </g>
              {/* RL (CCW) */}
              <g className="pre-rotor rotor-rl">
                <circle cx="62" cy="176" r="29" stroke="rgba(242,241,237,0.16)" strokeWidth="0.7" strokeDasharray="22 68" />
                <path d="M62 176 C51 173 40 172 32 175 C40 179 51 179 62 176 Z" fill="rgba(242,241,237,0.42)" />
                <path d="M62 176 C73 179 84 180 92 177 C84 173 73 173 62 176 Z" fill="rgba(242,241,237,0.42)" />
              </g>
              {/* RR (CW) */}
              <g className="pre-rotor rotor-rr">
                <circle cx="178" cy="176" r="29" stroke="rgba(242,241,237,0.16)" strokeWidth="0.7" strokeDasharray="22 68" />
                <path d="M178 176 C167 173 156 172 148 175 C156 179 167 179 178 176 Z" fill="rgba(242,241,237,0.42)" />
                <path d="M178 176 C189 179 200 180 208 177 C200 173 189 173 178 176 Z" fill="rgba(242,241,237,0.42)" />
              </g>

              {/* Machined brushless motor bells & pinpoint navigation LEDs */}
              <circle cx="52" cy="64" r="6.8" fill="#121519" stroke="rgba(242,241,237,0.72)" strokeWidth="0.85" />
              <circle cx="52" cy="64" r="3" stroke="rgba(200, 205, 211,0.5)" strokeWidth="0.6" />
              <circle cx="52" cy="64" r="1.2" fill="var(--haze)" className="pre-led" />

              <circle cx="188" cy="64" r="6.8" fill="#121519" stroke="rgba(242,241,237,0.72)" strokeWidth="0.85" />
              <circle cx="188" cy="64" r="3" stroke="rgba(200, 205, 211,0.5)" strokeWidth="0.6" />
              <circle cx="188" cy="64" r="1.2" fill="var(--haze)" className="pre-led" />

              <circle cx="62" cy="176" r="6.4" fill="#121519" stroke="rgba(242,241,237,0.65)" strokeWidth="0.85" />
              <circle cx="62" cy="176" r="2.8" stroke="rgba(201,154,107,0.5)" strokeWidth="0.6" />
              <circle cx="62" cy="176" r="1.2" fill="var(--amber)" className="pre-led pre-led-rear" />

              <circle cx="178" cy="176" r="6.4" fill="#121519" stroke="rgba(242,241,237,0.65)" strokeWidth="0.85" />
              <circle cx="178" cy="176" r="2.8" stroke="rgba(201,154,107,0.5)" strokeWidth="0.6" />
              <circle cx="178" cy="176" r="1.2" fill="var(--amber)" className="pre-led pre-led-rear" />
            </svg>

            <span className="cardinal n">N</span>
            <span className="cardinal e">E</span>
            <span className="cardinal s">S</span>
            <span className="cardinal w">W</span>
          </div>

          <div className="pre-hud-wing right">
            <div className="hud-metric">
              <small>Sensor</small>
              <b>1&quot; CMOS · D-Log</b>
            </div>
            <div className="hud-metric">
              <small>Gimbal</small>
              <b>-90.0° Nadir</b>
            </div>
            <div className="hud-metric">
              <small>Latency</small>
              <b id="hudLatency">12 ms</b>
            </div>
            <div className="hud-metric">
              <small>Ceiling</small>
              <b>299 m AGL</b>
            </div>
          </div>
        </div>

        {/* Restrained bottom altitude counter & 1px progress rule */}
        <div className="pre-bottom">
          <div className="pre-mid">
            <div className="pre-alt-unit">
              <span className="pre-alt-label">Altitude</span>
              <div className="pre-count">
                <span id="preNum">000</span><small>m AGL</small>
              </div>
            </div>

            <div className="pre-center-tele">
              <span>28.6139° N · 77.2090° E</span>
            </div>

            <div className="pre-status-box">
              <span className="pre-status" id="preStatus">Motors armed</span>
            </div>
          </div>

          <div className="pre-bar-wrap">
            <div className="pre-bar"><i id="preBar" /></div>
          </div>
        </div>
      </div>
      <div className="curtain" id="curtain" aria-hidden="true" />

      {/* ── Altimeter rail ── */}
      <aside className="alt" id="altRail" aria-hidden="true">
        <div className="tape" id="tape" />
        <div className="alt-cur">
          <div className="alt-drone" id="altDrone" role="button" tabIndex={-1} title="UAS Quadcopter Indicator">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ui/drone-hud-icon.png"
              alt="UAS Quadcopter"
              className="alt-drone-img"
              id="altDroneImg"
            />
            <span className="alt-drone-beacon" />
          </div>
          <div className="alt-read">
            <div className="alt-num-row">
              <span id="altVal">299</span><u>M</u>
            </div>
            <small id="altState">HOVER</small>
          </div>
        </div>
      </aside>
      <div className="chip" aria-hidden="true">
        <b id="chipVal">299 M</b> AGL
      </div>

      {/* ── Header Navigation & Mobile Menu ── */}
      <HeaderNav />

      {/* ════════════════════════════════════════
          MAIN
      ════════════════════════════════════════ */}
      <main id="top">

        {/* ── HERO ── */}
        <section className="hero" id="hero" aria-label="Introduction">
          <canvas id="glc" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero-fallback"
            id="heroFallback"
            src="/images/hero/mauritius-coastal-drone-photography-skyscape.jpg"
            alt="Aerial view of Macondé Peak hairpin ridge and turquoise lagoon in Mauritius"
            fetchPriority="high"
          />
          <div className="hero-tint" aria-hidden="true" />

          {/* ── Lottie Birds Animation Layer ── */}
          <div className="hero-birds-layer" id="heroBirdsLayer" aria-hidden="true" data-depth="-0.18">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ui/birds.svg"
              alt="Flock of birds aerial animation"
              className="hero-birds-img"
            />
          </div>

          {/* Subtle Viewfinder Corner Brackets */}
          <div className="h-corner tl" aria-hidden="true" data-depth="-0.15" />
          <div className="h-corner tr" aria-hidden="true" data-depth="-0.15" />
          <div className="h-corner bl" aria-hidden="true" data-depth="-0.15" />
          <div className="h-corner br" aria-hidden="true" data-depth="-0.15" />

          {/* Subtle Floating Drone Telemetry Overlay (No Box) */}
          <div className="hud" aria-hidden="true" data-depth="0.15">
            <span className="lock"><i />GPS LOCK · 12 SAT</span><br />
            <span id="hudAlt">299.0 m AGL</span><br />
            GIMBAL −90.0° · NADIR<br />
            34.15° N · 77.57° E
          </div>

          <div className="shell hero-in">
            <div className="wrap">
              <div className="hero-main-group" id="heroMainGroup" data-depth="0.04">
                <h1 className="display d1" data-split>
                  Where Volcanic Ridge<br />Meets <em>Sapphire Lagoon.</em>
                </h1>
                <div className="hero-sub">
                  <p className="lede">
                    Captured from 168 metres above Macondé Viewpoint in Baie du Cap, Mauritius: where winding coastal roads trace the razor-thin geometry of ancient land and emerald ocean.
                  </p>
                  <div className="hero-meta meta">
                    <span>Location<b>Macondé Viewpoint, Mauritius</b></span>
                    <span>Elevation<b>168 m AGL</b></span>
                    <span>Aircraft<b>DJI Air 2S</b></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-beats" id="heroBeats" aria-hidden="true">
            <div className="wrap">
              <p className="beat" id="beat1">
                <span className="beat-k">High Band · 245 m AGL · Western Coast, India</span>
                <span className="beat-l">Winding coastal tarmac ribbons trace <em>ocean-carved geology.</em></span>
              </p>
              <p className="beat" id="beat2">
                <span className="beat-k">Mid Descent · 198 m AGL · Mount Ijen, Java</span>
                <span className="beat-l">Turquoise acid caldera carved into <em>steaming volcanic peak.</em></span>
              </p>
              <p className="beat" id="beat3">
                <span className="beat-k">Plateau Band · 142 m AGL · Swarna Estuary</span>
                <span className="beat-l">Lush green meadows meet <em>winding river channels.</em></span>
              </p>
              <p className="beat" id="beat4">
                <span className="beat-k">Approach Band · 88 m AGL · Angel&apos;s Billabong</span>
                <span className="beat-l">Natural tide pools sculpted by <em>crashing ocean surf.</em></span>
              </p>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="shell about" id="about" data-alt="245">
          <div className="wrap g12">
            <div className="col-main">
              <h2 className="display d2" data-split>
                The unseen earth. <em>Felt from the sky.</em>
              </h2>
              <p className="prose" data-anim="fade">
                By profession, I am a <strong>software engineer</strong>, but at heart, a full-time, obsessive <strong>dronegrapher</strong>. Wherever I walk, I am already flying in my mind: mapping unseen lines across the terrain, exploring how an ordinary stretch of earth transforms when viewed from the heavens. The drone is an extension of my curiosity, offering the rare, quiet privilege of witnessing untouched beauty that remains forever hidden at eye level.
              </p>
              <p className="prose" data-anim="fade">
                I don&apos;t launch into the sky simply because I have wings. I look for hidden geometries, delicate symmetries, and living patterns that escape ordinary sight. More than dramatic landscapes, I seek thought-provoking frames that induce emotion and stillness. There is no greater joy than witnessing the sheer shock and awe on someone&apos;s face when they see our world as they have never seen it before.
              </p>
              <p className="prose" data-anim="fade">
                My flights have spanned diverse Indian states, anchored by strict discipline, airspace legalities, and deep advocacy for responsible drone aviation. As my lens continues to ascend, I carry a lingering dream: to journey into the sacred, mist-veiled frontiers of <strong>North East India</strong> and unveil its untouched wonder to the world.
              </p>
              <blockquote className="quote" data-anim="fade">
                <p>&ldquo;Long before the propellers turn, I am already flying in my head, searching for the symmetries the earth only whispers to the sky.&rdquo;</p>
                <footer>
                  <span className="quote-author">Kshitiz Bathwal</span>
                  <span className="quote-sep">·</span>
                  <span className="quote-role">Aerial Photographer &amp; Software Engineer</span>
                </footer>
              </blockquote>
            </div>
            <div className="col-side portrait">
              <div className="p-frame" data-clip>
                <div className="p-parallax-track">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/pilot.jpg"
                    alt="Kshitiz Bathwal | Aerial Landscape Photographer"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="p-veil" aria-hidden="true" />
                <div className="p-badge" aria-hidden="true">
                  <span>PILOT · 34.15° N 77.57° E</span>
                </div>
                <div className="reticle" aria-hidden="true">
                  <i /><i /><i /><i />
                </div>
              </div>
              <div className="p-cap" data-anim="fade">
                <span>Pre-flight checks</span>
                <span>05:40 · Wind 7 kt</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── FLIGHT LOG ── */}
        <section className="shell log" data-alt="215" aria-label="Flight log">
          <div className="wrap">
            <div className="log-head" data-anim="fade">
              <span className="note">Verified telemetric flight records</span>
            </div>
            <div className="log-grid" id="logGrid">
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--states" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" />
                    <g className="ico-needle">
                      <polygon className="ico-accent-fill" points="12,7.2 14.3,12 12,16.8 9.7,12" />
                      <line x1="12" y1="7.2" x2="12" y2="12" className="ico-accent" />
                    </g>
                  </svg>
                  <span className="log-idx">01</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="14">0</span><sup>+</sup>
                  </div>
                  <div className="log-lab">Indian states<br />photographed</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--flights" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3.5" y1="19.5" x2="20.5" y2="19.5" opacity="0.45" />
                    <path className="ico-path" d="M5 16.5C8.5 15.8 11.8 13.4 17.6 7.4" pathLength="100" />
                    <g className="ico-head">
                      <polyline className="ico-accent" points="13.4,7 18,7 18,11.6" />
                    </g>
                    <circle cx="5" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="log-idx">02</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="342">0</span>
                  </div>
                  <div className="log-lab">Flights<br />completed</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--time" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8.5" opacity="0.55" />
                    <circle cx="12" cy="12" r="6" strokeDasharray="1.5 3.2" />
                    <g className="ico-rotor">
                      <line x1="12" y1="5.8" x2="12" y2="18.2" />
                      <line x1="5.8" y1="12" x2="18.2" y2="12" />
                    </g>
                    <circle className="ico-accent-dot" cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="log-idx">03</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="118">0</span><u>h</u>
                  </div>
                  <div className="log-lab">Time with the<br />props turning</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--dist" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <path className="ico-route" d="M6.2 17.2C8.6 11.4 15.4 12.6 17.8 6.8" strokeDasharray="2.4 2.4" />
                    <circle cx="5.2" cy="18.2" r="2.1" />
                    <circle className="ico-dest" cx="18.8" cy="5.8" r="2.1" />
                  </svg>
                  <span className="log-idx">04</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="1624">0</span><u>km</u>
                  </div>
                  <div className="log-lab">Distance flown<br />over ground</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--ceil" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <line className="ico-bar" x1="4.5" y1="5" x2="19.5" y2="5" />
                    <line x1="8.5" y1="19.5" x2="15.5" y2="19.5" opacity="0.4" />
                    <g className="ico-lift">
                      <line x1="12" y1="19" x2="12" y2="9" />
                      <polyline points="8.5,12.2 12,8.7 15.5,12.2" />
                    </g>
                  </svg>
                  <span className="log-idx">05</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="299">0</span><u>m</u>
                  </div>
                  <div className="log-lab">Ceiling reached<br />and held</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--range" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <circle className="ico-ring-outer" cx="12" cy="12" r="8.5" opacity="0.45" />
                    <circle className="ico-ring-mid" cx="12" cy="12" r="5" opacity="0.72" />
                    <line className="ico-sweep" x1="12" y1="12" x2="18" y2="6" opacity="0.65" />
                    <circle className="ico-accent-dot" cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="log-idx">06</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="2.4" data-dec="1">0</span><u>km</u>
                  </div>
                  <div className="log-lab">Furthest from<br />the home point</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--airtime" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="7" y="5.5" width="10" height="15" rx="1.6" />
                    <path d="M10 3.5h4" />
                    <line className="ico-cell ico-cell-1" x1="9.6" y1="17.5" x2="14.4" y2="17.5" />
                    <line className="ico-cell ico-cell-2" x1="9.6" y1="14.7" x2="14.4" y2="14.7" />
                    <line className="ico-cell ico-cell-3" x1="9.6" y1="11.9" x2="14.4" y2="11.9" />
                    <line className="ico-cell ico-cell-4" x1="9.6" y1="9.1" x2="14.4" y2="9.1" />
                  </svg>
                  <span className="log-idx">07</span>
                </div>
                <div className="log-body">
                  <div className="log-num">
                    <span data-num="31">0</span><u>min</u>
                  </div>
                  <div className="log-lab">Longest single<br />airtime</div>
                </div>
              </div>
              <div className="log-cell">
                <div className="log-top" aria-hidden="true">
                  <svg className="log-ico log-ico--craft" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <g className="ico-drone">
                      <line x1="6.4" y1="6.4" x2="10.2" y2="10.2" />
                      <line x1="17.6" y1="6.4" x2="13.8" y2="10.2" />
                      <line x1="6.4" y1="17.6" x2="10.2" y2="13.8" />
                      <line x1="17.6" y1="17.6" x2="13.8" y2="13.8" />
                      <rect x="9.7" y="8.2" width="4.6" height="7.6" rx="1.8" />
                      <circle className="ico-prop" cx="5.6" cy="5.6" r="2.6" strokeDasharray="3.2 1.8" />
                      <circle className="ico-prop-rev" cx="18.4" cy="5.6" r="2.6" strokeDasharray="3.2 1.8" />
                      <circle className="ico-prop-rev" cx="5.6" cy="18.4" r="2.6" strokeDasharray="3.2 1.8" />
                      <circle className="ico-prop" cx="18.4" cy="18.4" r="2.6" strokeDasharray="3.2 1.8" />
                      <circle className="ico-accent-dot" cx="12" cy="10.2" r="0.9" fill="currentColor" stroke="none" />
                    </g>
                  </svg>
                  <span className="log-idx">08</span>
                </div>
                <div className="log-body">
                  <div className="log-num" style={{ fontSize: 'clamp(22px,2.3vw,34px)' }}>Air 2S</div>
                  <div className="log-lab">One aircraft,<br />every frame</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SCROLLYTELLING DESCENT ── */}
        <section className="sc shell" id="descent" data-alt="180" aria-label="What changes as the aircraft descends">
          <div className="sc-in wrap" id="scIn">
            <div className="sc-copy">
              <h2 className="display d3" data-split>
                Altitude defines <em>perspective.</em>
              </h2>
              <div className="sc-steps" id="scSteps">
                {D.map((d, i) => (
                  <article className="sc-step" key={i}>
                    <span className="sc-band">{d.band} · {d.a} m AGL</span>
                    <h3 className="display d4">{d.h}</h3>
                    <p>{d.p}</p>
                  </article>
                ))}
              </div>
              <div className="sc-rail" id="scRail" aria-hidden="true">
                {D.map((_, i) => (
                  <i key={i} className={i === 0 ? 'on' : ''} />
                ))}
              </div>
            </div>
            <div className="sc-media" id="scMedia">
              {D.map((d, i) => (
                <div className="sc-frame" key={i}>
                  <img
                    src={d.img}
                    alt={`${d.h} | aerial frame at ${d.a} metres above ground level`}
                    loading="lazy"
                  />
                </div>
              ))}
              <div className="sc-hud" aria-hidden="true">
                <b id="scAlt">299</b>
                <span>m AGL · gimbal −90°</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORK ── */}
        <WorkGallery />

        {/* ── PLATE ── */}
        <section className="plate" data-alt="85" aria-label="Featured frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-par="0.22"
            src="/images/nusa-penida-featured.jpeg"
            alt="Volcanic sea stacks and azure ocean surf in Nusa Penida, Bali, Indonesia seen from 198 metres above ground level"
            loading="lazy"
            decoding="async"
          />
          <div className="veil" />
          <div className="txt">
            <h3 className="display d3" data-split>
              Volcanic sea stacks &amp; azure surf of <em>Nusa Penida.</em>
            </h3>
            <div className="tele" data-anim="fade">
              Nusa Penida, Bali, Indonesia<br />
              198 m AGL · 8.72° S · 115.54° E · 07:10 WITA
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="shell contact" id="contact" data-alt="0">
          <div className="wrap g12">
            <div className="col-main">
              <h2 className="display d2" data-split>
                Assignments &amp; <em>commissions.</em>
              </h2>
              <p className="lede" data-anim="fade">
                Available for fine art prints, editorial commissions, commercial licensing, and survey mapping across India.
              </p>
              <ContactEmailLink />
              <div className="c-meta meta" data-anim="fade">
                <span>Based in<b>India · Travels nationwide</b></span>
                <span>Specialization<b>Aerial Landscape Photography</b></span>
                <span>Social<b><ContactInstagramLink /></b></span>
                <span>Response<b>Within 24 hours</b></span>
              </div>
            </div>

            {/* Pilot Profile Card in Contact Section (Right Side) */}
            <div className="col-side contact-pilot-card" data-anim="fade">
              <div className="contact-pilot-frame">
                <div className="reticle" aria-hidden="true">
                  <i /><i /><i /><i />
                </div>
                <div className="pilot-hud-crosshair" aria-hidden="true">
                  <div className="ch-center-target">
                    <span className="ch-ring" />
                    <span className="ch-dot" />
                  </div>
                  <div className="ch-telemetry">
                    <span className="ch-rec"><i />REC</span>
                  </div>
                </div>
                <span className="p-badge">UAS PILOT · IN FIELD</span>
                <div className="p-parallax-track">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/skyscape-drone-pilot-profile.jpg"
                    alt="Kshitiz Bathwal · Aerial Landscape Photographer overlooking ocean ridge"
                    loading="lazy"
                  />
                </div>
                <div className="contact-pilot-caption">
                  <b>KSHITIZ BATHWAL</b>
                  <small>FOUNDER &amp; LEAD UAS CINEMATOGRAPHER</small>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="foot">
        <div className="foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/marks/skyscape-mark-small-white.svg"
            alt=""
            className="foot-logo"
            width={22}
            height={22}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/wordmarks/skyscape-wordmark-single-white.svg"
            alt="Skyscape Photography"
            className="foot-wordmark"
            width={215}
            height={9}
          />
        </div>

        <small className="foot-copy">© 2026 Kshitiz Bathwal · All rights reserved</small>

        <div className="foot-actions">
          <a
            href="https://www.instagram.com/skyscape_photography/"
            target="_blank"
            rel="noopener noreferrer"
            className="foot-insta-icon"
            aria-label="Skyscape Photography Instagram Profile"
            title="Follow @skyscape_photography on Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          <a className="rth" href="#top">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Return to home point
          </a>
        </div>
      </footer>

      {/* ── LIGHTBOX ── */}
      <div className="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photograph viewer">
        <div className="lb-bg" id="lbBg" />
        <div className="lb-bar">
          <span id="lbCount">01 / 12</span>
          <button className="lb-x" id="lbX">Close · Esc</button>
        </div>
        <div className="lb-stage" id="lbStage" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lb-img" id="lbImg" alt="" />
        <div className="lb-foot">
          <div>
            <div className="lb-t" id="lbT" />
            <div className="lb-l" id="lbL" />
          </div>
          <div className="lb-tele" id="lbTele" />
          <div className="lb-nav">
            <button id="lbPrev" aria-label="Previous photograph">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button id="lbNext" aria-label="Next photograph">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── Client Engine Initialization ── */}
      <SkyscapeEngine />
    </>
  );
}
