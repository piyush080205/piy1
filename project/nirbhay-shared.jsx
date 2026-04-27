// Nirbhay — shared brand tokens, icons, map mock
// "निर्भय" — fearless. Modern Indian palette, warm with restraint.

const N = {
  // Surfaces
  ink:        '#0F1115',   // deep ink — primary surface
  inkSoft:    '#171A21',   // raised surface
  inkLine:    '#22262F',   // hairlines, dividers
  inkMute:    '#2A2F3A',
  ivory:      '#F5EFE3',   // off-white text on ink
  ivoryDim:   '#BFB7A6',   // secondary text
  ivoryFaint: '#7A7466',

  // Light surfaces (admin / guardian web)
  paper:      '#F8F4EC',
  paperSoft:  '#EFE8DA',
  paperLine:  '#DCD3C0',
  inkOnPaper: '#1A1A1F',
  mutedOnPaper:'#5A574E',

  // Brand accents (warm Indian palette — share chroma)
  marigold:   '#E8A53A',   // primary accent — saffron-marigold
  marigoldHi: '#F2BC5B',
  henna:      '#9C3B2C',   // depth, secondary accent
  teal:       '#2E7D75',   // safe / verified
  tealSoft:   '#3FA095',
  // Alert red — RESERVED. Used only in admin/guardian views and post-SOS confirm.
  // The user's covert SOS NEVER goes red.
  siren:      '#C8392E',
};

const FONT_UI = '"Inter Tight", "Inter", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", "Fraktion Mono", ui-monospace, monospace';
const FONT_DEVA = '"Tiro Devanagari Hindi", "Inter Tight", serif';
const FONT_SERIF = '"Fraunces", "Tiro Devanagari Hindi", serif';

// ─────────────────────────────────────────────────────────────
// Logo / wordmark — "निर्भय" with a small filled diamond glyph
// ─────────────────────────────────────────────────────────────
function NirbhayMark({ size = 28, color, hindi = true }) {
  const c = color || N.ivory;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 28 28">
        {/* Diamond shield — geometric, kolam-inspired */}
        <path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke={c} strokeWidth="1.5"/>
        <path d="M14 7 L21 14 L14 21 L7 14 Z" fill={c} opacity="0.18"/>
        <circle cx="14" cy="14" r="2" fill={c}/>
      </svg>
      <span style={{
        fontFamily: FONT_UI, fontWeight: 600, fontSize: size * 0.62,
        letterSpacing: '0.02em', color: c,
      }}>
        Nirbhay
      </span>
      {hindi && (
        <span style={{
          fontFamily: FONT_DEVA, fontSize: size * 0.5,
          color: c, opacity: 0.55, marginLeft: 2,
        }}>
          निर्भय
        </span>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Iconography — minimal, single-stroke
// ─────────────────────────────────────────────────────────────
const Icon = {
  Pin: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  ),
  Dot: ({size=14,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill={c}/></svg>
  ),
  Shield: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>
    </svg>
  ),
  Bell: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/>
      <path d="M10 19a2 2 0 0 0 4 0"/>
    </svg>
  ),
  ArrowR: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="m13 5 7 7-7 7"/>
    </svg>
  ),
  ArrowL: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5"/><path d="m11 5-7 7 7 7"/>
    </svg>
  ),
  Search: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
    </svg>
  ),
  User: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>
    </svg>
  ),
  Plus: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  Power: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v9"/><path d="M5.5 8a8 8 0 1 0 13 0"/>
    </svg>
  ),
  Menu: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  ),
  Check: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 5 5L20 6"/>
    </svg>
  ),
  X: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6 6 18"/>
    </svg>
  ),
  Phone: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>
    </svg>
  ),
  Settings: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>
    </svg>
  ),
  Clock: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
    </svg>
  ),
  Map: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6v14l6-3 6 3 6-3V3l-6 3-6-3-6 3Z"/>
      <path d="M9 3v15"/><path d="M15 6v15"/>
    </svg>
  ),
  Lock: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2"/>
      <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
    </svg>
  ),
  Eye: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Sparkle: ({size=18,c='currentColor'}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// Map mock — stylized OSM-look without external tiles.
// Renders streets, water, parks, hotspot heat, route polyline.
// ─────────────────────────────────────────────────────────────
function NirbhayMap({
  width = 380,
  height = 600,
  dark = true,
  showRoute = true,
  showHotspots = true,
  showSafeZones = true,
  routeProgress = 0.45,    // 0..1 along the route
  routeDanger = false,     // when SOS active, route turns siren
  pulseAt,                 // {x,y} animated user dot
  centerLabel = 'Andheri E',
}) {
  const palette = dark ? {
    bg: '#0E141A', land: '#141C24', road: '#22303D', roadHi: '#2C3D4D',
    park: '#16241E', water: '#0F2030', label: '#7A8B97',
    routeBase: N.marigold, routeShade: N.marigoldHi,
  } : {
    bg: '#EAE3D2', land: '#F1EBDB', road: '#FFFFFF', roadHi: '#F6E8C8',
    park: '#C9D8B6', water: '#B6CFD9', label: '#6E6655',
    routeBase: N.henna, routeShade: N.marigold,
  };

  const routeColor = routeDanger ? N.siren : palette.routeBase;

  // Street grid — straight horizontals + verticals so the route can follow them.
  // Slight curvature only on outer roads to feel like a real city, not a grid.
  const streets = [
    { d: 'M 0 110 L 380 110', w: 14 },
    { d: 'M 0 220 L 380 220', w: 12 },
    { d: 'M 0 330 L 380 330', w: 16 },
    { d: 'M 0 440 L 380 440', w: 10 },
    { d: 'M 0 540 L 380 540', w: 12 },
    { d: 'M 60 0 L 60 600',   w: 12 },
    { d: 'M 180 0 L 180 600', w: 14 },
    { d: 'M 300 0 L 300 600', w: 10 },
    // diagonals for visual interest (not used by route)
    { d: 'M 0 380 L 380 280', w: 8 },
  ];

  // Route polyline — follows the street grid exactly.
  // Start (50,540) → up vertical x=60 → right horizontal y=440 →
  // up x=180 → right y=220 → up x=300 → right to dest (320, 110→70 short hop).
  // Small radius on each corner so it reads as a smooth turn, not a sharp 90°.
  const routePath = [
    'M 50 540',           // origin (just off x=60 to read as a pin)
    'L 60 540',           // join the grid
    'L 60 450',           // up x=60 to corner
    'Q 60 440 70 440',    // round corner
    'L 170 440',          // east on y=440
    'Q 180 440 180 430',  // round corner
    'L 180 230',          // up x=180
    'Q 180 220 190 220',  // round corner
    'L 290 220',          // east on y=220
    'Q 300 220 300 210',  // round corner
    'L 300 120',          // up x=300
    'Q 300 110 310 110',  // round corner
    'L 320 110',          // last bit east
    'L 320 70',           // hop up to destination off-grid pin
  ].join(' ');

  return (
    <svg viewBox={`0 0 380 600`} width={width} height={height}
      style={{ display: 'block', borderRadius: 'inherit' }}
      preserveAspectRatio="xMidYMid slice">
      <rect width="380" height="600" fill={palette.bg}/>
      {/* land mass */}
      <path d="M 0 0 L 380 0 L 380 480 C 280 490 200 470 120 500 C 60 520 20 510 0 530 Z" fill={palette.land}/>
      {/* water bottom-left */}
      <path d="M 0 530 C 20 510 60 520 120 500 C 200 470 280 490 380 480 L 380 600 L 0 600 Z" fill={palette.water}/>
      {/* park */}
      <path d="M 240 80 C 290 70 340 90 350 140 C 360 190 310 220 270 200 C 220 180 220 110 240 80 Z" fill={palette.park}/>
      <path d="M 30 250 C 70 240 110 260 100 300 C 90 330 40 330 30 300 Z" fill={palette.park}/>

      {/* streets — wide casing */}
      {streets.map((s, i) => (
        <path key={'sc-'+i} d={s.d} stroke={palette.roadHi} strokeWidth={s.w + 2} fill="none" strokeLinecap="round" opacity="0.5"/>
      ))}
      {streets.map((s, i) => (
        <path key={'s-'+i} d={s.d} stroke={palette.road} strokeWidth={s.w} fill="none" strokeLinecap="round"/>
      ))}

      {/* hotspot heat — radial-gradient ovals */}
      {showHotspots && (
        <g style={{ mixBlendMode: dark ? 'screen' : 'multiply' }}>
          <defs>
            <radialGradient id="heatA"><stop offset="0%" stopColor={N.siren} stopOpacity="0.55"/><stop offset="100%" stopColor={N.siren} stopOpacity="0"/></radialGradient>
            <radialGradient id="heatB"><stop offset="0%" stopColor={N.henna} stopOpacity="0.5"/><stop offset="100%" stopColor={N.henna} stopOpacity="0"/></radialGradient>
            <radialGradient id="heatC"><stop offset="0%" stopColor={N.marigold} stopOpacity="0.45"/><stop offset="100%" stopColor={N.marigold} stopOpacity="0"/></radialGradient>
          </defs>
          <ellipse cx="240" cy="280" rx="80" ry="55" fill="url(#heatA)"/>
          <ellipse cx="120" cy="160" rx="60" ry="50" fill="url(#heatB)"/>
          <ellipse cx="320" cy="430" rx="55" ry="45" fill="url(#heatC)"/>
        </g>
      )}

      {/* safe zones — small + glyphs */}
      {showSafeZones && (
        <g>
          <circle cx="160" cy="430" r="14" fill={N.teal} opacity="0.18"/>
          <circle cx="160" cy="430" r="6" fill={N.teal}/>
          <text x="160" y="433" textAnchor="middle" fontSize="7" fontFamily={FONT_MONO} fill={dark? '#fff':'#fff'} fontWeight="700">+</text>
          <circle cx="280" cy="180" r="14" fill={N.teal} opacity="0.18"/>
          <rect x="276" y="176" width="8" height="8" fill={N.teal}/>
        </g>
      )}

      {/* route */}
      {showRoute && (
        <g>
          {/* shadow halo */}
          <path d={routePath} stroke={routeColor} strokeOpacity="0.25" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          {/* casing */}
          <path d={routePath} stroke={dark? '#0E141A' : '#FFFFFF'} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          {/* core */}
          <path d={routePath} stroke={routeColor} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          {/* progress dashes for upcoming */}
          <path d={routePath} stroke={palette.routeShade} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="2 6" opacity={routeDanger? 0 : 0.7}/>

          {/* origin pin */}
          <circle cx="50" cy="540" r="5" fill={N.ivory} stroke={N.ink} strokeWidth="2"/>
          {/* destination pin */}
          <g transform="translate(320,70)">
            <path d="M 0 -14 L 12 0 L 0 14 L -12 0 Z" fill={routeColor}/>
            <circle cx="0" cy="0" r="4" fill={N.ivory}/>
          </g>

          {/* live user dot — placed along path via routeProgress */}
          {(() => {
            const t = Math.max(0, Math.min(1, routeProgress));
            // Waypoints along the on-grid route (mirror of routePath corners)
            const kp = [
              [50,540],[60,540],[60,440],[180,440],[180,220],[300,220],[300,110],[320,110],[320,70]
            ];
            // segment lengths for proper progress along total path
            let total = 0;
            const lens = [];
            for (let i = 0; i < kp.length-1; i++) {
              const dx = kp[i+1][0]-kp[i][0], dy = kp[i+1][1]-kp[i][1];
              const L = Math.hypot(dx, dy); lens.push(L); total += L;
            }
            let target = t * total;
            let x = kp[0][0], y = kp[0][1];
            for (let i = 0; i < lens.length; i++) {
              if (target <= lens[i]) {
                const f = lens[i] === 0 ? 0 : target/lens[i];
                x = kp[i][0] + (kp[i+1][0]-kp[i][0]) * f;
                y = kp[i][1] + (kp[i+1][1]-kp[i][1]) * f;
                break;
              }
              target -= lens[i];
              x = kp[i+1][0]; y = kp[i+1][1];
            }
            return (
              <g>
                <circle cx={x} cy={y} r="14" fill={routeColor} opacity="0.18">
                  <animate attributeName="r" values="10;20;10" dur="2.2s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="0.4;0;0.4" dur="2.2s" repeatCount="indefinite"/>
                </circle>
                <circle cx={x} cy={y} r="8" fill={routeColor}/>
                <circle cx={x} cy={y} r="3" fill={N.ivory}/>
              </g>
            );
          })()}
        </g>
      )}

      {/* labels */}
      <text x="200" y="100" fontFamily={FONT_MONO} fontSize="9" fill={palette.label} letterSpacing="0.1em">SAKINAKA</text>
      <text x="80" y="220" fontFamily={FONT_MONO} fontSize="9" fill={palette.label} letterSpacing="0.1em">JB NAGAR</text>
      <text x="260" y="380" fontFamily={FONT_MONO} fontSize="9" fill={palette.label} letterSpacing="0.1em">MAROL</text>
      <text x="40" y="490" fontFamily={FONT_MONO} fontSize="9" fill={palette.label} letterSpacing="0.1em">CHAKALA</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Kolam-style dotted divider (cultural cue, tasteful)
// ─────────────────────────────────────────────────────────────
function KolamDivider({ color = N.inkLine, dots = 24, w = '100%' }) {
  return (
    <div style={{
      width: w, height: 8, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', opacity: 0.7,
    }}>
      {Array.from({length: dots}).map((_, i) => (
        <span key={i} style={{
          width: 2, height: 2, borderRadius: 2, background: color,
          opacity: i % 4 === 0 ? 1 : 0.4,
        }}/>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Status pill
// ─────────────────────────────────────────────────────────────
function Pill({ children, tone = 'ivory', size = 'sm', style }) {
  const tones = {
    ivory:    { bg: 'rgba(245,239,227,0.08)', fg: N.ivory, bd: 'rgba(245,239,227,0.15)' },
    marigold: { bg: 'rgba(232,165,58,0.14)',  fg: N.marigold, bd: 'rgba(232,165,58,0.35)' },
    teal:     { bg: 'rgba(46,125,117,0.18)',  fg: N.tealSoft, bd: 'rgba(63,160,149,0.35)' },
    siren:    { bg: 'rgba(200,57,46,0.18)',   fg: '#F4A199', bd: 'rgba(200,57,46,0.45)' },
    paper:    { bg: 'rgba(26,26,31,0.06)',    fg: N.inkOnPaper, bd: 'rgba(26,26,31,0.12)' },
    paperWarn:{ bg: 'rgba(232,165,58,0.18)',  fg: '#7A4F0A', bd: 'rgba(232,165,58,0.5)' },
    paperSiren:{bg: 'rgba(200,57,46,0.10)',   fg: N.henna, bd: 'rgba(200,57,46,0.35)' },
  };
  const t = tones[tone] || tones.ivory;
  const pad = size === 'sm' ? '4px 10px' : '6px 14px';
  const fs  = size === 'sm' ? 11 : 13;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: pad, borderRadius: 999,
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`,
      fontFamily: FONT_MONO, fontSize: fs, fontWeight: 500,
      letterSpacing: '0.04em', textTransform: 'uppercase',
      ...style,
    }}>{children}</span>
  );
}

Object.assign(window, {
  N, FONT_UI, FONT_MONO, FONT_DEVA, FONT_SERIF,
  NirbhayMark, Icon, NirbhayMap, KolamDivider, Pill,
});
