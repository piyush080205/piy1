// Nirbhay — main prototype. State machine wires the user-app flow.
// Wrapped in design canvas alongside Guardian web view + Admin dashboard.

const { useState, useEffect, useRef } = React;

// ─────────────────────────────────────────────────────────────
// Mobile prototype (the user-facing app)
// ─────────────────────────────────────────────────────────────
function NirbhayMobilePrototype({ startScreen = 'home', sosMode = 'covert' }) {
  const [screen, setScreen] = useState(startScreen);
  const [lang, setLang] = useState('en');
  const [progress, setProgress] = useState(0.4);
  const [riskScore, setRiskScore] = useState(18);
  const [danger, setDanger] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [mode, setMode] = useState(sosMode);

  const [guardians] = useState([
    { name: 'Ramesh Sharma', phone: '+91 98XXX 1208', relation: 'Father', primary: true },
    { name: 'Anjali Sharma', phone: '+91 90XXX 4419', relation: 'Sister', primary: false },
    { name: 'Meera Iyer',    phone: '+91 99XXX 0027', relation: 'Friend', primary: false },
  ]);

  // Live trip motion — when user is on live screen, slowly advance progress
  useEffect(() => {
    if (screen !== 'live') return;
    const id = setInterval(() => setProgress(p => Math.min(p + 0.005, 1)), 600);
    return () => clearInterval(id);
  }, [screen]);

  // SOS countdown
  useEffect(() => {
    if (screen !== 'sos') return;
    setCountdown(15);
    const id = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(id); setScreen('confirmed'); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [screen]);

  const triggerSOS = () => { setDanger(true); setRiskScore(88); setScreen('sos'); };
  const cancelSOS = () => { setDanger(false); setRiskScore(18); setScreen('live'); };

  let content = null;
  switch (screen) {
    case 'onboarding':
      content = <Screen_Onboarding lang={lang} setLang={setLang} onNext={() => setScreen('guardians')}/>;
      break;
    case 'guardians':
      content = <Screen_Guardians guardians={guardians} onBack={() => setScreen('onboarding')} onAdd={() => {}} onDone={() => setScreen('home')}/>;
      break;
    case 'home':
      content = <Screen_Home onStartTrip={() => setScreen('live')} onNav={(t) => setScreen(t === 'home' ? 'home' : t === 'map' ? 'hotspots' : t === 'history' ? 'history' : 'settings')}/>;
      break;
    case 'live':
      content = <Screen_LiveTrip progress={progress} riskScore={riskScore} danger={danger}
        onSimulateSOS={triggerSOS} onNav={(t) => setScreen(t === 'home' ? 'home' : t === 'map' ? 'hotspots' : t === 'history' ? 'history' : 'settings')}/>;
      break;
    case 'sos':
      content = <Screen_SOS_Covert countdown={countdown} onCancel={cancelSOS}/>;
      break;
    case 'confirmed':
      content = <Screen_SOS_Confirmed onClose={() => { setDanger(false); setRiskScore(18); setScreen('home'); }}/>;
      break;
    case 'hotspots':
      content = <Screen_Hotspots onNav={(t) => setScreen(t === 'home' ? 'home' : t === 'map' ? 'hotspots' : t === 'history' ? 'history' : 'settings')}/>;
      break;
    case 'history':
      content = <Screen_History onNav={(t) => setScreen(t === 'home' ? 'home' : t === 'map' ? 'hotspots' : t === 'history' ? 'history' : 'settings')}/>;
      break;
    case 'settings':
      content = <Screen_Settings lang={lang} setLang={setLang} sosMode={mode} setSosMode={setMode}
        onNav={(t) => setScreen(t === 'home' ? 'home' : t === 'map' ? 'hotspots' : t === 'history' ? 'history' : 'settings')}/>;
      break;
    default:
      content = <Screen_Home onStartTrip={() => setScreen('live')} onNav={() => {}}/>;
  }

  // Quick screen jumper (visible only when not focused — small)
  const jumps = [
    ['onboarding', 'Onb.'],
    ['guardians', 'Guard.'],
    ['home', 'Home'],
    ['live', 'Trip'],
    ['sos', 'SOS'],
    ['confirmed', 'After'],
    ['hotspots', 'Map'],
    ['history', 'Hist.'],
    ['settings', 'Set.'],
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
        {content}
      </AndroidDevice>
      {/* Screen jumper — small, monospace, sits below frame */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', maxWidth: 460 }}>
        {jumps.map(([k, l]) => (
          <button key={k} onClick={() => setScreen(k)} style={{
            padding: '5px 10px', borderRadius: 999,
            background: screen === k ? N.marigold : 'rgba(245,239,227,0.06)',
            color: screen === k ? N.ink : N.ivoryDim,
            border: `1px solid ${screen === k ? N.marigold : 'rgba(245,239,227,0.12)'}`,
            fontFamily: FONT_MONO, fontSize: 10,
            letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
          }}>{l}</button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Browser frame (thin) for the guardian + admin
// ─────────────────────────────────────────────────────────────
function BrowserFrame({ children, w = 1280, label = 'admin.nirbhay.in' }) {
  return (
    <div style={{
      width: w, borderRadius: 14, overflow: 'hidden',
      background: '#fff', border: `1px solid ${N.inkLine}`,
      boxShadow: '0 30px 60px -30px rgba(0,0,0,0.5)',
    }}>
      <div style={{
        height: 38, background: '#1A1D24', display: 'flex',
        alignItems: 'center', padding: '0 14px', gap: 10,
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 10, background: '#FF5F57' }}/>
          <span style={{ width: 10, height: 10, borderRadius: 10, background: '#FEBC2E' }}/>
          <span style={{ width: 10, height: 10, borderRadius: 10, background: '#28C840' }}/>
        </div>
        <div style={{
          flex: 1, height: 22, borderRadius: 6, background: '#0F1115',
          display: 'flex', alignItems: 'center', padding: '0 10px',
          fontFamily: FONT_MONO, fontSize: 11, color: '#7A8B97',
          maxWidth: 360, marginLeft: 8,
        }}>
          <Icon.Lock size={11} c="#7A8B97"/>
          <span style={{ marginLeft: 6 }}>{label}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Root — design canvas with three surfaces
// ─────────────────────────────────────────────────────────────
function App() {
  const [guardianAck, setGuardianAck] = useState(false);

  return (
    <DesignCanvas>
      <DCSection id="user-app" title="User app — Priya"
        subtitle="Mobile prototype · clickable · covert SOS · bilingual EN/HI">
        <DCArtboard id="flow-main" label="Full trip flow (clickable)" width={520} height={1020}>
          <div style={{ width: 520, height: 1020, background: 'transparent', display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <NirbhayMobilePrototype startScreen="home"/>
          </div>
        </DCArtboard>

        <DCArtboard id="onboarding" label="01 · Onboarding" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_Onboarding lang="en" setLang={() => {}} onNext={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="guardians" label="02 · Guardian setup" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_Guardians guardians={[
                { name: 'Ramesh Sharma', phone: '+91 98XXX 1208', relation: 'Father', primary: true },
                { name: 'Anjali Sharma', phone: '+91 90XXX 4419', relation: 'Sister' },
              ]} onBack={() => {}} onAdd={() => {}} onDone={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="home" label="03 · Home" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_Home onStartTrip={() => {}} onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="live" label="04 · Live trip" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_LiveTrip progress={0.45} riskScore={22} danger={false} onSimulateSOS={() => {}} onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="live-deviated" label="04b · Deviation detected" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_LiveTrip progress={0.55} riskScore={84} danger={true} onSimulateSOS={() => {}} onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="sos-covert" label="05 · SOS firing — COVERT" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_SOS_Covert countdown={12} onCancel={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="sos-after" label="05b · After SOS" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_SOS_Confirmed onClose={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="hotspots" label="06 · Hotspots & safe routes" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_Hotspots onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="history" label="07 · Trip history" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_History onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="settings" label="08 · Settings & privacy" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={true}>
              <Screen_Settings lang="en" setLang={() => {}} sosMode="covert" setSosMode={() => {}} onNav={() => {}}/>
            </AndroidDevice>
          </div>
        </DCArtboard>
      </DCSection>

      <DCSection id="guardian" title="Guardian — Ramesh"
        subtitle="The link they receive via SMS. Mobile web · no app required.">
        <DCArtboard id="guardian-live" label="Live SOS link (clickable)" width={460} height={970}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
            <AndroidDevice width={SCREEN_W} height={SCREEN_H} dark={false} keyboard={false}>
              <GuardianView acknowledged={guardianAck} onAck={() => setGuardianAck(true)}/>
            </AndroidDevice>
          </div>
        </DCArtboard>

        <DCArtboard id="guardian-sms" label="SMS as received" width={460} height={500}>
          <div style={{ padding: 30, height: '100%', background: 'transparent', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
            <div style={{
              width: 360, padding: 18, borderRadius: 18, background: '#E9E5DA',
              fontFamily: '-apple-system, system-ui, sans-serif', color: '#1A1A1F',
            }}>
              <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: '#6A655A', letterSpacing: '0.1em', marginBottom: 10 }}>
                FROM: NIRBHAY · TODAY 21:14
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                ◆ NIRBHAY ALERT<br/>
                Priya may need help. Auto-trigger at 21:14, near Sakinaka.<br/><br/>
                Live: guardian.nirbhay.in/SOS-7B3F92<br/>
                Call her: +91 98XXX 4421<br/>
                Police: 112<br/><br/>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: '#6A655A' }}>
                  REPLY OK TO ACKNOWLEDGE
                </span>
              </div>
            </div>
          </div>
        </DCArtboard>
      </DCSection>

      <DCSection id="admin" title="Admin — Kavitha"
        subtitle="Safety officer dashboard · web · risk corridors + case audit">
        <DCArtboard id="admin-dash" label="Live ops dashboard" width={1340} height={920}>
          <div style={{ padding: 14 }}>
            <BrowserFrame w={1280} label="admin.nirbhay.in/dashboard">
              <AdminDashboard/>
            </BrowserFrame>
          </div>
        </DCArtboard>
      </DCSection>

      <DCSection id="system" title="System notes"
        subtitle="Brand decisions and the covert-SOS rationale">
        <DCArtboard id="brand-notes" label="Visual system" width={760} height={520}>
          <div style={{
            padding: 30, background: N.ink, color: N.ivory, height: '100%',
            fontFamily: FONT_UI, overflow: 'hidden',
          }}>
            <NirbhayMark size={28}/>
            <KolamDivider/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 22 }}>
              <div>
                <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.ivoryFaint, letterSpacing: '0.12em', marginBottom: 10 }}>PALETTE</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['Ink',      N.ink,       'Primary surface'],
                    ['Ivory',    N.ivory,     'Body text on dark'],
                    ['Marigold', N.marigold,  'Primary accent · saffron'],
                    ['Henna',    N.henna,     'Depth · secondary'],
                    ['Teal',     N.teal,      'Safe / armed'],
                    ['Siren',    N.siren,     'RESERVED — admin/post-SOS only'],
                  ].map(([n,c,d]) => (
                    <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ width: 26, height: 26, borderRadius: 6, background: c, border: '1px solid rgba(255,255,255,0.08)' }}/>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{n}</div>
                        <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.ivoryDim }}>{c} · {d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.ivoryFaint, letterSpacing: '0.12em', marginBottom: 10 }}>TYPE</div>
                <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 400, lineHeight: 1.05 }}>निर्भय / Fearless</div>
                <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.ivoryDim, marginTop: 4 }}>Fraunces · Tiro Devanagari · display</div>
                <div style={{ fontFamily: FONT_UI, fontSize: 18, marginTop: 14 }}>Inter Tight · UI · 14–22</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, marginTop: 10, color: N.marigold }}>JET BRAINS MONO · STATUS · 9–13</div>

                <div style={{ marginTop: 24, padding: 14, background: N.inkSoft, borderRadius: 12, border: `1px solid ${N.inkLine}` }}>
                  <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.marigold, letterSpacing: '0.12em', marginBottom: 6 }}>COVERT SOS RULE</div>
                  <div style={{ fontSize: 13, color: N.ivoryDim, lineHeight: 1.5 }}>
                    The user's screen NEVER goes red during a live SOS. It disguises as a benign utility. Red is reserved for the admin dashboard and the post-SOS recap once the user is safe.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
