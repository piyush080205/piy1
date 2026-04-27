// Nirbhay — mobile screens (Android-style, dark, covert SOS)
// Each screen is a function returning the *screen content only*
// (the AndroidDevice frame wraps it in nirbhay-app.jsx).

const SCREEN_W = 412;       // device width
const SCREEN_H = 892;       // device height
// Inner content height after status (40) + nav handle (~24) ≈ 828, but we let it scroll.

const screenStyles = {
  base: {
    width: SCREEN_W, minHeight: 828, background: N.ink, color: N.ivory,
    fontFamily: FONT_UI, position: 'relative', overflow: 'hidden',
  },
  basePaper: {
    width: SCREEN_W, minHeight: 828, background: N.paper, color: N.inkOnPaper,
    fontFamily: FONT_UI, position: 'relative', overflow: 'hidden',
  },
  pad: { padding: '20px 22px' },
  h1: { fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.05 },
  h2: { fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.15 },
  h3: { fontSize: 16, fontWeight: 600 },
  body: { fontSize: 14, lineHeight: 1.5, color: N.ivoryDim },
  micro: { fontSize: 11, fontFamily: FONT_MONO, letterSpacing: '0.08em', textTransform: 'uppercase', color: N.ivoryFaint },
};

// ─────────────────────────────────────────────────────────────
// Reusable: bottom tab bar (4 tabs)
// ─────────────────────────────────────────────────────────────
function TabBar({ active = 'home', onNav }) {
  const tabs = [
    { id: 'home', label: 'Home', hindi: 'मुख्य', I: Icon.Shield },
    { id: 'map',  label: 'Map',  hindi: 'नक्शा', I: Icon.Map },
    { id: 'history', label: 'Trips', hindi: 'यात्राएँ', I: Icon.Clock },
    { id: 'settings', label: 'Settings', hindi: 'सेटिंग्स', I: Icon.Settings },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      background: 'rgba(15,17,21,0.92)',
      backdropFilter: 'blur(12px)',
      borderTop: `1px solid ${N.inkLine}`,
      padding: '10px 8px 14px', display: 'flex',
    }}>
      {tabs.map(t => {
        const on = t.id === active;
        return (
          <button key={t.id} onClick={() => onNav?.(t.id)} style={{
            flex: 1, background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '6px 0', color: on ? N.marigold : N.ivoryFaint,
          }}>
            <t.I size={20} c="currentColor"/>
            <span style={{ fontSize: 10, fontFamily: FONT_MONO, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1) ONBOARDING — language + consent + guardian setup
// ─────────────────────────────────────────────────────────────
function Screen_Onboarding({ step = 0, lang = 'en', setLang, onNext }) {
  const tx = lang === 'hi' ? {
    welcome: 'स्वागत है', sub: 'आपका साथी, हर सफ़र में।',
    cta: 'शुरू करें', skip: 'छोड़ें',
  } : {
    welcome: 'Welcome', sub: 'Your fearless travel companion.',
    cta: 'Get started', skip: 'Skip',
  };

  return (
    <div style={{ ...screenStyles.base, display: 'flex', flexDirection: 'column' }}>
      {/* Marigold gradient hero */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 360,
        background: `radial-gradient(120% 90% at 50% 0%, ${N.marigold}55 0%, ${N.henna}22 35%, transparent 65%)`,
        pointerEvents: 'none',
      }}/>
      {/* Decorative diamond mark */}
      <svg width="220" height="220" viewBox="0 0 280 280" style={{ position: 'absolute', top: 60, left: 96, opacity: 0.08, pointerEvents: 'none' }}>
        <path d="M140 10 L270 140 L140 270 L10 140 Z" fill="none" stroke={N.ivory} strokeWidth="1"/>
        <path d="M140 50 L230 140 L140 230 L50 140 Z" fill="none" stroke={N.ivory} strokeWidth="1"/>
        <path d="M140 90 L190 140 L140 190 L90 140 Z" fill="none" stroke={N.ivory} strokeWidth="1"/>
      </svg>

      <div style={{ ...screenStyles.pad, paddingTop: 40, position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Lang toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 170 }}>
          <NirbhayMark size={26} hindi={false}/>
          <div style={{
            display: 'flex', background: N.inkSoft, border: `1px solid ${N.inkLine}`,
            borderRadius: 999, padding: 3, fontSize: 11, fontFamily: FONT_MONO,
          }}>
            {['en','hi'].map(l => (
              <button key={l} onClick={() => setLang?.(l)} style={{
                padding: '5px 11px', borderRadius: 999,
                background: lang === l ? N.marigold : 'transparent',
                color: lang === l ? N.ink : N.ivoryDim,
                border: 'none', cursor: 'pointer', fontFamily: FONT_MONO,
                letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>{l === 'en' ? 'EN' : 'हिं'}</button>
            ))}
          </div>
        </div>

        <Pill tone="marigold">v1.0 · safety co-processor</Pill>
        <h1 style={{ ...screenStyles.h1, fontSize: 44, marginTop: 18, marginBottom: 8 }}>
          {tx.welcome}<br/>
          <span style={{
            fontFamily: FONT_DEVA, fontWeight: 400,
            color: N.marigold, fontSize: 36,
          }}>{lang === 'hi' ? '' : 'निर्भय'}</span>
        </h1>
        <p style={{ ...screenStyles.body, fontSize: 15, marginBottom: 38, maxWidth: 320 }}>
          {tx.sub}
        </p>

        <KolamDivider/>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { t: 'Autonomous SOS', d: 'Detects panic, route deviation. No tap needed.' },
            { t: 'Trusted guardians', d: 'Notified instantly via SMS — no app required.' },
            { t: 'Offline ready', d: 'Works without internet, via Fast2SMS fallback.' },
          ].map(f => (
            <div key={f.t} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                width: 6, height: 6, borderRadius: 6, background: N.marigold,
                marginTop: 8, flexShrink: 0,
              }}/>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{f.t}</div>
                <div style={{ ...screenStyles.body, fontSize: 13 }}>{f.d}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 28 }}>
          <button onClick={onNext} style={{
            width: '100%', padding: '18px 22px', borderRadius: 14,
            background: N.marigold, border: 'none', color: N.ink,
            fontFamily: FONT_UI, fontSize: 16, fontWeight: 600, letterSpacing: '-0.005em',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>
            {tx.cta} <Icon.ArrowR size={18} c={N.ink}/>
          </button>
          <div style={{
            textAlign: 'center', fontSize: 11, color: N.ivoryFaint,
            fontFamily: FONT_MONO, letterSpacing: '0.08em', marginTop: 12,
          }}>
            BY CONTINUING, YOU AGREE TO LOCATION ACCESS DURING TRIPS ONLY.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2) GUARDIAN SETUP — add trusted contacts
// ─────────────────────────────────────────────────────────────
function Screen_Guardians({ guardians = [], onAdd, onBack, onDone }) {
  return (
    <div style={screenStyles.base}>
      <div style={{ ...screenStyles.pad, paddingTop: 28 }}>
        <button onClick={onBack} style={{
          background: 'none', border: `1px solid ${N.inkLine}`, color: N.ivory,
          width: 40, height: 40, borderRadius: 12, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon.ArrowL size={18}/></button>

        <div style={{ marginTop: 28 }}>
          <Pill tone="ivory">Step 2 of 3</Pill>
          <h2 style={{ ...screenStyles.h1, fontSize: 30, marginTop: 14, marginBottom: 6 }}>
            Who should we<br/>tell, if anything<br/>happens?
          </h2>
          <p style={{ ...screenStyles.body, fontSize: 14, marginTop: 10 }}>
            Guardians get an SMS with your live location. They don't need the app.
          </p>
        </div>

        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {guardians.map((g, i) => (
            <div key={i} style={{
              padding: '14px 16px', borderRadius: 14,
              background: N.inkSoft, border: `1px solid ${N.inkLine}`,
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `linear-gradient(135deg, ${N.marigold}, ${N.henna})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: N.ink, fontWeight: 700, fontSize: 16,
              }}>{g.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{g.name}</div>
                <div style={{ fontSize: 12, color: N.ivoryDim, fontFamily: FONT_MONO }}>{g.phone} · {g.relation}</div>
              </div>
              {g.primary && <Pill tone="marigold" size="sm">Primary</Pill>}
            </div>
          ))}
          <button onClick={onAdd} style={{
            padding: '16px', borderRadius: 14, background: 'transparent',
            border: `1.5px dashed ${N.inkMute}`, color: N.ivoryDim,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontFamily: FONT_UI, fontSize: 14, cursor: 'pointer',
          }}>
            <Icon.Plus size={16}/> Add guardian
          </button>
        </div>

        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 36 }}>
          <button onClick={onDone} style={{
            width: '100%', padding: '18px', borderRadius: 14,
            background: N.marigold, border: 'none', color: N.ink,
            fontFamily: FONT_UI, fontSize: 16, fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>Continue <Icon.ArrowR size={18} c={N.ink}/></button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3) HOME — set destination, start a trip
// ─────────────────────────────────────────────────────────────
function Screen_Home({ onStartTrip, onNav, recents = [] }) {
  const [dest, setDest] = React.useState('');
  return (
    <div style={screenStyles.base}>
      {/* Hero with gradient + small map peek */}
      <div style={{ position: 'relative', height: 320 }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(70% 80% at 75% 15%, ${N.marigold}33, transparent 65%), 
                       radial-gradient(60% 60% at 20% 90%, ${N.henna}33, transparent 55%)`,
        }}/>
        <div style={{ ...screenStyles.pad, paddingTop: 22, position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
            <NirbhayMark size={22} hindi={false}/>
            <div style={{
              width: 38, height: 38, borderRadius: 12, background: N.inkSoft,
              border: `1px solid ${N.inkLine}`, display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: N.ivoryDim,
            }}><Icon.User size={18}/></div>
          </div>

          <div style={screenStyles.micro}>WED, 27 APR · 21:08</div>
          <h1 style={{ ...screenStyles.h1, marginTop: 10, fontSize: 30 }}>
            Evening, <span style={{ color: N.marigold }}>Priya</span>.
          </h1>
          <p style={{ ...screenStyles.body, marginTop: 6, fontSize: 14 }}>
            <span style={{ fontFamily: FONT_DEVA, color: N.ivory }}>निर्भय</span> is watching. Where to?
          </p>
        </div>
      </div>

      {/* Destination card — sits over hero edge */}
      <div style={{ ...screenStyles.pad, paddingTop: 0, marginTop: -52, position: 'relative' }}>
        <div style={{
          padding: '18px 18px', borderRadius: 18,
          background: N.inkSoft, border: `1px solid ${N.inkLine}`,
          boxShadow: '0 20px 40px -20px rgba(0,0,0,0.6)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ width: 8, height: 8, borderRadius: 8, background: N.tealSoft, boxShadow: `0 0 0 4px ${N.tealSoft}33` }}/>
            <input value="Home · Andheri E" readOnly style={{
              flex: 1, background: 'none', border: 'none', color: N.ivory,
              fontFamily: FONT_UI, fontSize: 14, outline: 'none',
            }}/>
            <Pill tone="teal" size="sm">Now</Pill>
          </div>
          <div style={{ height: 1, background: N.inkLine, margin: '4px -18px' }}/>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
            <div style={{
              width: 12, height: 12, transform: 'rotate(45deg)',
              border: `2px solid ${N.marigold}`,
            }}/>
            <input
              value={dest}
              onChange={e => setDest(e.target.value)}
              placeholder="Add destination — e.g. BKC office"
              style={{
                flex: 1, background: 'none', border: 'none', color: N.ivory,
                fontFamily: FONT_UI, fontSize: 14, outline: 'none',
                '::placeholder': { color: N.ivoryFaint },
              }}/>
          </div>
        </div>

        {/* Start trip CTA */}
        <button onClick={onStartTrip} style={{
          width: '100%', marginTop: 14, padding: '16px',
          borderRadius: 14, background: N.marigold, color: N.ink,
          border: 'none', fontFamily: FONT_UI, fontSize: 15, fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <Icon.Power size={16} c={N.ink}/> Start protected trip
        </button>

        <KolamDivider w="100%"/>

        {/* Quick saves */}
        <div style={{ marginTop: 22 }}>
          <div style={{ ...screenStyles.micro, marginBottom: 10 }}>SAVED PLACES</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', marginRight: -22 }}>
            {[
              { t: 'Home', s: 'Andheri E', I: '◆' },
              { t: 'Office', s: 'BKC', I: '▲' },
              { t: 'Mom', s: 'Pune', I: '●' },
              { t: 'Add', s: '+', I: '+' },
            ].map((p,i) => (
              <div key={i} style={{
                minWidth: 110, padding: '14px 14px', borderRadius: 14,
                background: N.inkSoft, border: `1px solid ${N.inkLine}`,
                fontSize: 13,
              }}>
                <div style={{ color: N.marigold, fontFamily: FONT_MONO, fontSize: 14, marginBottom: 6 }}>{p.I}</div>
                <div style={{ fontWeight: 600 }}>{p.t}</div>
                <div style={{ color: N.ivoryDim, fontSize: 11 }}>{p.s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Status strip — guardians, hotspots, fallback */}
        <div style={{
          marginTop: 22, padding: 14, borderRadius: 14,
          background: 'rgba(63,160,149,0.08)', border: `1px solid ${N.teal}33`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon.Shield size={14} c={N.tealSoft}/>
              <span style={{ fontSize: 12, fontFamily: FONT_MONO, letterSpacing: '0.04em', color: N.tealSoft }}>
                ALL SYSTEMS ARMED
              </span>
            </div>
            <span style={{ fontSize: 11, color: N.ivoryFaint, fontFamily: FONT_MONO }}>3 GUARDIANS · OFFLINE OK</span>
          </div>
        </div>
      </div>

      <TabBar active="home" onNav={onNav}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4) LIVE TRIP — map + risk meter + bottom sheet
// ─────────────────────────────────────────────────────────────
function Screen_LiveTrip({ progress = 0.4, riskScore = 18, danger = false, onSimulateSOS, onNav }) {
  return (
    <div style={{ ...screenStyles.base, background: '#0E141A' }}>
      <NirbhayMap width={SCREEN_W} height={892 - 240} routeProgress={progress} routeDanger={danger}/>

      {/* Top floating chip */}
      <div style={{
        position: 'absolute', top: 24, left: 22, right: 22,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{
          padding: '10px 14px', borderRadius: 999,
          background: 'rgba(15,17,21,0.78)', backdropFilter: 'blur(10px)',
          border: `1px solid ${N.inkLine}`, display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: 8,
            background: danger ? N.siren : N.tealSoft,
            boxShadow: `0 0 0 4px ${(danger?N.siren:N.tealSoft)}33`,
          }}/>
          <span style={{ fontSize: 12, fontFamily: FONT_MONO, letterSpacing: '0.04em', color: N.ivory }}>
            {danger ? 'DEVIATION DETECTED' : 'ON ROUTE · 8 MIN'}
          </span>
        </div>
        <button style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(15,17,21,0.78)', backdropFilter: 'blur(10px)',
          border: `1px solid ${N.inkLine}`, color: N.ivory,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}><Icon.Eye size={18}/></button>
      </div>

      {/* Risk meter — left edge vertical strip */}
      <div style={{
        position: 'absolute', top: 100, left: 22, width: 56,
        padding: '12px 10px', borderRadius: 14,
        background: 'rgba(15,17,21,0.82)', backdropFilter: 'blur(10px)',
        border: `1px solid ${N.inkLine}`,
      }}>
        <div style={{ ...screenStyles.micro, fontSize: 9, textAlign: 'center' }}>RISK</div>
        <div style={{ height: 100, position: 'relative', margin: '8px auto', width: 6, background: N.inkMute, borderRadius: 6 }}>
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: `${riskScore}%`, borderRadius: 6,
            background: riskScore > 60 ? N.siren : riskScore > 30 ? N.marigold : N.tealSoft,
          }}/>
          {/* threshold tick */}
          <div style={{ position: 'absolute', left: -4, right: -4, top: '40%', height: 1, background: N.ivoryFaint, opacity: 0.5 }}/>
        </div>
        <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: riskScore > 60 ? N.siren : riskScore > 30 ? N.marigold : N.tealSoft }}>
          {riskScore}
        </div>
      </div>

      {/* Bottom sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: N.ink, borderTop: `1px solid ${N.inkLine}`,
        borderRadius: '20px 20px 0 0', padding: '14px 22px 24px',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: N.inkMute, margin: '0 auto 14px' }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div>
            <div style={screenStyles.micro}>EN ROUTE TO</div>
            <div style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>Home · Andheri E</div>
            <div style={{ fontSize: 12, color: N.ivoryDim, fontFamily: FONT_MONO, marginTop: 2 }}>
              ETA 21:24 · 8 MIN · 2.4 KM
            </div>
          </div>
          <Pill tone={danger ? 'siren' : 'teal'} size="sm">
            {danger ? 'AT RISK' : 'SAFE'}
          </Pill>
        </div>

        {/* Tiny status grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8, marginTop: 6,
        }}>
          {[
            { l: 'GUARDIANS', v: '3 ARMED', tone: 'teal' },
            { l: 'GPS', v: 'STRONG · 4M', tone: 'teal' },
            { l: 'MOTION', v: danger ? 'JERK 3.2g' : 'NORMAL', tone: danger ? 'siren' : 'ivory' },
          ].map(s => (
            <div key={s.l} style={{
              padding: '10px 12px', borderRadius: 10,
              background: N.inkSoft, border: `1px solid ${N.inkLine}`,
            }}>
              <div style={{ ...screenStyles.micro, fontSize: 9 }}>{s.l}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, marginTop: 4,
                color: s.tone === 'teal' ? N.tealSoft : s.tone === 'siren' ? '#F4A199' : N.ivory }}>{s.v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button onClick={onSimulateSOS} style={{
            flex: 1, padding: '14px', borderRadius: 12,
            background: N.inkSoft, border: `1px solid ${N.henna}`,
            color: N.marigoldHi, fontFamily: FONT_UI, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <Icon.Bell size={14}/> Trigger SOS
          </button>
          <button style={{
            flex: 1, padding: '14px', borderRadius: 12,
            background: 'transparent', border: `1px solid ${N.inkLine}`,
            color: N.ivoryDim, fontFamily: FONT_UI, fontSize: 14,
            cursor: 'pointer',
          }}>
            End trip
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5) SOS — COVERT MODE
// The defining moment. The screen looks like a mundane utility
// (a fake weather/clock widget). A small subtle indicator only
// the user knows about confirms the alert silently dispatched.
// ─────────────────────────────────────────────────────────────
function Screen_SOS_Covert({ countdown = 12, onCancel, onNav }) {
  // The disguise: a "simple clock + weather" lockscreen-like view.
  // Nothing reads as alarming. The cancellation control is hidden
  // in plain sight — the tiny diamond becomes the cancel handle.
  return (
    <div style={{ ...screenStyles.base, background: '#0A0C10' }}>
      {/* Minimal weather/clock disguise */}
      <div style={{ padding: '40px 22px 0', position: 'relative' }}>

        {/* Subtle covert indicator — only the user knows.
            It's a small filled diamond pulsing once per 2s in the
            far top-right corner; reads as a status icon. */}
        <div style={{
          position: 'absolute', top: 14, right: 22,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{
            width: 6, height: 6, transform: 'rotate(45deg)',
            background: N.marigold, display: 'inline-block',
            animation: 'covertPulse 1.6s ease-in-out infinite',
          }}/>
          <span style={{ fontSize: 9, fontFamily: FONT_MONO, color: N.ivoryFaint, letterSpacing: '0.1em' }}>
            ●
          </span>
        </div>

        <div style={{ marginTop: 80, fontFamily: FONT_SERIF, fontSize: 96, fontWeight: 300, lineHeight: 1, color: N.ivory, letterSpacing: '-0.04em' }}>
          21:14
        </div>
        <div style={{ ...screenStyles.body, fontSize: 14, marginTop: 8 }}>
          Wed, 27 April · Andheri E
        </div>

        <div style={{ marginTop: 56, display: 'flex', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 60, fontWeight: 300, color: N.ivory, lineHeight: 1 }}>28°</div>
          <div style={{ fontSize: 13, color: N.ivoryDim, paddingBottom: 10 }}>
            Clear<br/>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: N.ivoryFaint }}>HUMIDITY 72%</span>
          </div>
        </div>

        <div style={{ marginTop: 24, height: 1, background: N.inkLine }}/>

        <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
          {['THU','FRI','SAT','SUN'].map((d,i) => (
            <div key={d} style={{
              flex: 1, padding: '12px 10px', textAlign: 'center', borderRadius: 10,
              background: i === 0 ? '#11161D' : 'transparent',
            }}>
              <div style={{ fontSize: 10, fontFamily: FONT_MONO, color: N.ivoryFaint, letterSpacing: '0.1em' }}>{d}</div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 22, color: N.ivory, marginTop: 6 }}>
                {[27,28,30,29][i]}°
              </div>
            </div>
          ))}
        </div>

        {/* Hidden-in-plain-sight cancellation row.
            From a stranger's view this reads as a music or info widget. */}
        <div style={{ marginTop: 38 }}>
          <div style={{
            padding: '14px 16px', borderRadius: 14,
            background: '#11161D', border: `1px solid ${N.inkLine}`,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, #1A2330, #11161D)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ width: 12, height: 12, transform: 'rotate(45deg)', background: N.marigold, display: 'inline-block' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: N.ivory }}>Reading mode</div>
              <div style={{ fontSize: 11, color: N.ivoryFaint, fontFamily: FONT_MONO }}>
                Auto-pause in {countdown}s
              </div>
            </div>
            <button onClick={onCancel} style={{
              padding: '8px 14px', borderRadius: 999,
              background: 'transparent', border: `1px solid ${N.inkMute}`,
              color: N.ivoryDim, fontFamily: FONT_MONO, fontSize: 11,
              letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
            }}>HOLD</button>
          </div>
        </div>

        {/* Bottom hint — tiny copy only the user notices */}
        <div style={{
          position: 'absolute', left: 22, right: 22, bottom: 50,
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 10, color: N.ivoryFaint, fontFamily: FONT_MONO, letterSpacing: '0.16em' }}>
            ◆ &nbsp;HOLD TO STOP READING&nbsp; ◆
          </div>
        </div>
      </div>

      <style>{`
        @keyframes covertPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5b) Post-SOS confirmation — once safe, surfaces the truth
// ─────────────────────────────────────────────────────────────
function Screen_SOS_Confirmed({ caseId = 'SOS-7B3F92', onClose }) {
  return (
    <div style={screenStyles.base}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(80% 60% at 50% 0%, ${N.henna}66, transparent 65%)`,
      }}/>
      <div style={{ ...screenStyles.pad, paddingTop: 64, position: 'relative' }}>
        <Pill tone="siren">SOS · DISPATCHED</Pill>
        <h1 style={{ ...screenStyles.h1, fontSize: 30, marginTop: 14, marginBottom: 8 }}>
          Help is on the way.
        </h1>
        <p style={{ ...screenStyles.body, fontSize: 14 }}>
          Your guardians have been notified. Stay calm, stay where you are if safe.
        </p>

        <div style={{
          marginTop: 28, padding: 18, borderRadius: 14,
          background: N.inkSoft, border: `1px solid ${N.henna}55`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ ...screenStyles.micro }}>CASE ID</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: N.marigold }}>{caseId}</span>
          </div>
          <div style={{ height: 1, background: N.inkLine, margin: '12px 0' }}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { t: 'SMS sent to Ramesh (Dad)', s: '21:14:08 · Delivered', ok: true },
              { t: 'SMS sent to Anjali (Sister)', s: '21:14:08 · Delivered', ok: true },
              { t: 'SMS sent to Meera (Friend)', s: '21:14:09 · Delivered', ok: true },
              { t: 'Live link active', s: 'guardian.nirbhay.in/SOS-7B3F92', ok: true },
            ].map((r,i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 22,
                  background: N.teal + '33', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: N.tealSoft,
                }}><Icon.Check size={12} c={N.tealSoft}/></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{r.t}</div>
                  <div style={{ fontSize: 11, color: N.ivoryFaint, fontFamily: FONT_MONO }}>{r.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 36 }}>
          <button onClick={onClose} style={{
            width: '100%', padding: '16px', borderRadius: 14,
            background: N.ivory, color: N.ink, border: 'none',
            fontFamily: FONT_UI, fontSize: 15, fontWeight: 600, cursor: 'pointer',
          }}>I'm safe now</button>
          <button style={{
            width: '100%', marginTop: 10, padding: '14px', borderRadius: 14,
            background: 'transparent', color: N.marigoldHi, border: `1px solid ${N.henna}55`,
            fontFamily: FONT_UI, fontSize: 14, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <Icon.Phone size={14}/> Call 112 (Police)
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 6) HOTSPOTS / SAFE ROUTES MAP — full screen explore
// ─────────────────────────────────────────────────────────────
function Screen_Hotspots({ onNav }) {
  return (
    <div style={{ ...screenStyles.base }}>
      <NirbhayMap width={SCREEN_W} height={892 - 240}/>

      <div style={{
        position: 'absolute', top: 24, left: 22, right: 22,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          flex: 1, padding: '12px 16px', borderRadius: 999,
          background: 'rgba(15,17,21,0.82)', backdropFilter: 'blur(10px)',
          border: `1px solid ${N.inkLine}`, display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon.Search size={16} c={N.ivoryDim}/>
          <span style={{ color: N.ivoryDim, fontSize: 13 }}>Plan a safe route…</span>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{
        position: 'absolute', top: 76, left: 22, right: 0,
        display: 'flex', gap: 8, overflowX: 'auto',
      }}>
        {[
          { l: 'Hotspots', on: true, tone: 'marigold' },
          { l: 'Safe zones', on: true, tone: 'teal' },
          { l: 'Police', on: false },
          { l: 'Hospitals', on: false },
          { l: 'Lit streets', on: false },
        ].map((c,i) => (
          <span key={i} style={{
            padding: '7px 13px', borderRadius: 999,
            background: c.on ? (c.tone === 'marigold' ? N.marigold : N.teal) : 'rgba(15,17,21,0.8)',
            color: c.on ? N.ink : N.ivoryDim,
            fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.04em',
            border: c.on ? 'none' : `1px solid ${N.inkLine}`,
            textTransform: 'uppercase', whiteSpace: 'nowrap',
          }}>{c.l}</span>
        ))}
      </div>

      {/* Bottom sheet — incident summary */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: N.ink, borderTop: `1px solid ${N.inkLine}`,
        borderRadius: '20px 20px 0 0', padding: '14px 22px 22px',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: N.inkMute, margin: '0 auto 14px' }}/>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <Pill tone="paperWarn" size="sm" style={{ background: 'rgba(232,165,58,0.15)', color: N.marigold, borderColor: N.marigold + '55' }}>
              ELEVATED · TIER 2
            </Pill>
            <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8 }}>Sakinaka Junction</div>
            <div style={{ fontSize: 12, color: N.ivoryDim, fontFamily: FONT_MONO }}>
              19.099°N · 72.889°E · 220m radius
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 38, color: N.marigold, lineHeight: 1 }}>72</div>
            <div style={{ ...screenStyles.micro, fontSize: 9, marginTop: 2 }}>RISK SCORE</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 14 }}>
          {[
            { l: 'INCIDENTS / 12 MO', v: '38' },
            { l: 'PEAK', v: '21:00–23:00' },
            { l: 'SOURCE', v: 'NCRB+MUM' },
          ].map(s => (
            <div key={s.l} style={{
              padding: '10px 12px', borderRadius: 10,
              background: N.inkSoft, border: `1px solid ${N.inkLine}`,
            }}>
              <div style={{ ...screenStyles.micro, fontSize: 9 }}>{s.l}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12, marginTop: 4, color: N.ivory }}>{s.v}</div>
            </div>
          ))}
        </div>

        <button style={{
          width: '100%', marginTop: 14, padding: '14px',
          borderRadius: 12, background: N.marigold, color: N.ink,
          border: 'none', fontFamily: FONT_UI, fontSize: 14, fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <Icon.Shield size={14} c={N.ink}/> Suggest a safer route around
        </button>
      </div>

      <TabBar active="map" onNav={onNav}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 7) TRIP HISTORY
// ─────────────────────────────────────────────────────────────
function Screen_History({ onNav }) {
  const trips = [
    { d: 'Today, 21:08', from: 'BKC', to: 'Home · Andheri E', dur: '34m', risk: 'LOW', km: '12.3', sos: false, deviated: false },
    { d: 'Today, 09:42', from: 'Home', to: 'BKC office', dur: '46m', risk: 'LOW', km: '12.1', sos: false, deviated: false },
    { d: 'Tue, 22:18', from: 'Phoenix Mall', to: 'Home', dur: '28m', risk: 'MED', km: '8.7', sos: false, deviated: true },
    { d: 'Mon, 21:34', from: 'Powai Lake', to: 'Home', dur: '52m', risk: 'HIGH', km: '14.4', sos: true, deviated: true },
    { d: 'Sun, 11:00', from: 'Home', to: 'Pune (train)', dur: '3h 12m', risk: 'LOW', km: '149.0', sos: false, deviated: false },
  ];
  const tone = (r) => r === 'HIGH' ? N.siren : r === 'MED' ? N.marigold : N.tealSoft;
  return (
    <div style={{ ...screenStyles.base }}>
      <div style={{ ...screenStyles.pad, paddingTop: 28, paddingBottom: 110 }}>
        <div style={screenStyles.micro}>HISTORY</div>
        <h1 style={{ ...screenStyles.h1, fontSize: 30, marginTop: 6 }}>Your trips</h1>
        <p style={{ ...screenStyles.body, marginTop: 4 }}>
          Last 30 days · <span style={{ color: N.tealSoft }}>97% safe arrivals</span>
        </p>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 22 }}>
          {[
            { l: 'TRIPS', v: '47' },
            { l: 'KM', v: '612' },
            { l: 'SOS', v: '1' },
          ].map(s => (
            <div key={s.l} style={{
              padding: '14px 12px', borderRadius: 14,
              background: N.inkSoft, border: `1px solid ${N.inkLine}`,
            }}>
              <div style={screenStyles.micro}>{s.l}</div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 28, color: N.ivory, marginTop: 6 }}>{s.v}</div>
            </div>
          ))}
        </div>

        <KolamDivider/>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {trips.map((t, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 14,
              background: t.sos ? 'rgba(200,57,46,0.06)' : N.inkSoft,
              border: `1px solid ${t.sos ? 'rgba(200,57,46,0.4)' : N.inkLine}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.ivoryFaint, letterSpacing: '0.08em' }}>
                  {t.d.toUpperCase()}
                </span>
                <span style={{
                  fontSize: 10, fontFamily: FONT_MONO, color: tone(t.risk),
                  letterSpacing: '0.1em',
                }}>
                  {t.sos && '◆ SOS · '}{t.deviated && !t.sos && '◇ DEVIATION · '}{t.risk}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: 6, background: N.ivoryDim }}/>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{t.from}</div>
                <Icon.ArrowR size={14} c={N.ivoryFaint}/>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{t.to}</div>
              </div>
              <div style={{ fontSize: 11, color: N.ivoryDim, fontFamily: FONT_MONO, marginTop: 6 }}>
                {t.dur} · {t.km} km
              </div>
            </div>
          ))}
        </div>
      </div>
      <TabBar active="history" onNav={onNav}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 8) SETTINGS & PRIVACY
// ─────────────────────────────────────────────────────────────
function Screen_Settings({ onNav, lang, setLang, sosMode, setSosMode }) {
  return (
    <div style={screenStyles.base}>
      <div style={{ ...screenStyles.pad, paddingTop: 28, paddingBottom: 110 }}>
        <div style={screenStyles.micro}>SETTINGS</div>
        <h1 style={{ ...screenStyles.h1, fontSize: 30, marginTop: 6 }}>Preferences</h1>

        {/* Profile card */}
        <div style={{
          marginTop: 22, padding: 18, borderRadius: 14,
          background: N.inkSoft, border: `1px solid ${N.inkLine}`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: `linear-gradient(135deg, ${N.marigold}, ${N.henna})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: N.ink, fontWeight: 700, fontSize: 20,
          }}>P</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Priya Sharma</div>
            <div style={{ fontSize: 12, color: N.ivoryDim, fontFamily: FONT_MONO }}>+91 98XXX 4421 · Mumbai</div>
          </div>
          <Icon.ArrowR size={16} c={N.ivoryFaint}/>
        </div>

        {/* SOS mode — covert vs alarm */}
        <div style={{ marginTop: 22 }}>
          <div style={{ ...screenStyles.micro, marginBottom: 8 }}>WHEN SOS FIRES</div>
          <div style={{
            background: N.inkSoft, border: `1px solid ${N.inkLine}`, borderRadius: 14, overflow: 'hidden',
          }}>
            {[
              { id: 'covert', t: 'Covert', d: 'Phone looks normal. Silent dispatch.', I: Icon.Eye },
              { id: 'alarm',  t: 'Alarm',  d: 'Loud siren + flashing screen.', I: Icon.Bell },
              { id: 'choose', t: 'Ask each time', d: 'Confirm SOS mode at trip start.', I: Icon.Sparkle },
            ].map((m, i, arr) => {
              const on = m.id === sosMode;
              return (
                <button key={m.id} onClick={() => setSosMode?.(m.id)} style={{
                  width: '100%', padding: '14px 16px',
                  background: on ? 'rgba(232,165,58,0.06)' : 'transparent',
                  border: 'none', borderBottom: i < arr.length-1 ? `1px solid ${N.inkLine}` : 'none',
                  display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
                  color: N.ivory, textAlign: 'left',
                }}>
                  <m.I size={18} c={on ? N.marigold : N.ivoryDim}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: on ? N.marigold : N.ivory }}>{m.t}</div>
                    <div style={{ fontSize: 12, color: N.ivoryDim }}>{m.d}</div>
                  </div>
                  <div style={{
                    width: 16, height: 16, borderRadius: 16, border: `1.5px solid ${on ? N.marigold : N.inkMute}`,
                    background: on ? N.marigold : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {on && <span style={{ width: 6, height: 6, borderRadius: 6, background: N.ink }}/>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Privacy */}
        <div style={{ marginTop: 22 }}>
          <div style={{ ...screenStyles.micro, marginBottom: 8 }}>PRIVACY</div>
          <div style={{ background: N.inkSoft, border: `1px solid ${N.inkLine}`, borderRadius: 14, overflow: 'hidden' }}>
            {[
              { t: 'Share anonymized hotspots', d: 'Helps cities improve safety', on: true },
              { t: 'Background motion sensing', d: 'Required for autonomous SOS', on: true },
              { t: 'Off-trip location', d: 'Disabled — only tracks during trips', on: false },
            ].map((row, i, arr) => (
              <div key={i} style={{
                padding: '14px 16px',
                borderBottom: i < arr.length-1 ? `1px solid ${N.inkLine}` : 'none',
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{row.t}</div>
                  <div style={{ fontSize: 12, color: N.ivoryDim }}>{row.d}</div>
                </div>
                <div style={{
                  width: 36, height: 22, borderRadius: 999,
                  background: row.on ? N.marigold : N.inkMute,
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute', top: 2, left: row.on ? 16 : 2,
                    width: 18, height: 18, borderRadius: 18, background: N.ivory,
                    transition: 'left 0.2s ease',
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Language */}
        <div style={{ marginTop: 22 }}>
          <div style={{ ...screenStyles.micro, marginBottom: 8 }}>LANGUAGE · भाषा</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { id: 'en', l: 'English' },
              { id: 'hi', l: 'हिंदी' },
              { id: 'mr', l: 'मराठी' },
              { id: 'ta', l: 'தமிழ்' },
            ].map(o => {
              const on = o.id === lang;
              return (
                <button key={o.id} onClick={() => setLang?.(o.id)} style={{
                  padding: '10px 14px', borderRadius: 999,
                  background: on ? N.ivory : 'transparent',
                  border: `1px solid ${on ? N.ivory : N.inkLine}`,
                  color: on ? N.ink : N.ivoryDim, fontFamily: o.id === 'en' ? FONT_UI : FONT_DEVA,
                  fontSize: 13, cursor: 'pointer',
                }}>{o.l}</button>
              );
            })}
          </div>
        </div>
      </div>
      <TabBar active="settings" onNav={onNav}/>
    </div>
  );
}

Object.assign(window, {
  Screen_Onboarding, Screen_Guardians, Screen_Home,
  Screen_LiveTrip, Screen_SOS_Covert, Screen_SOS_Confirmed,
  Screen_Hotspots, Screen_History, Screen_Settings,
  TabBar, screenStyles, SCREEN_W, SCREEN_H,
});
