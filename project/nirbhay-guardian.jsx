// Nirbhay — Guardian web view (the link sent via SMS).
// Renders inside a phone-width browser window (since most guardians
// open it on their phone). Light, calm, immediately scannable.

function GuardianView({ acknowledged = false, onAck }) {
  return (
    <div style={{
      width: 412, minHeight: 892, background: N.paper, color: N.inkOnPaper,
      fontFamily: FONT_UI, position: 'relative', overflow: 'hidden',
    }}>
      {/* Browser-like top bar */}
      <div style={{
        height: 38, background: N.paperSoft, borderBottom: `1px solid ${N.paperLine}`,
        display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8,
        fontFamily: FONT_MONO, fontSize: 11, color: N.mutedOnPaper,
      }}>
        <Icon.Lock size={12} c={N.mutedOnPaper}/>
        guardian.nirbhay.in/SOS-7B3F92
      </div>

      <div style={{ padding: '22px 22px 28px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <NirbhayMark size={22} color={N.inkOnPaper} hindi={false}/>
          <Pill tone="paperSiren" size="sm">LIVE</Pill>
        </div>

        {/* Hero alert block */}
        <div style={{
          marginTop: 22, padding: 22, borderRadius: 18,
          background: '#fff', border: `1px solid ${N.paperLine}`,
          boxShadow: '0 14px 30px -20px rgba(0,0,0,0.15)',
        }}>
          <div style={{
            fontSize: 11, fontFamily: FONT_MONO, color: N.henna,
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>
            ◆ Priya triggered an alert
          </div>
          <h1 style={{
            fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 400,
            lineHeight: 1.1, marginTop: 8, letterSpacing: '-0.02em',
            color: N.inkOnPaper,
          }}>
            She may need<br/>
            help right now.
          </h1>
          <p style={{ fontSize: 14, color: N.mutedOnPaper, marginTop: 10, lineHeight: 1.45 }}>
            Triggered <strong style={{ color: N.inkOnPaper }}>autonomously</strong> at 21:14 — motion + route deviation detected near Sakinaka.
          </p>

          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <a href="tel:9899904421" style={{
              padding: '14px', borderRadius: 12, background: N.henna, color: N.paper,
              textAlign: 'center', textDecoration: 'none', fontWeight: 600, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icon.Phone size={14} c={N.paper}/> Call Priya
            </a>
            <a href="tel:112" style={{
              padding: '14px', borderRadius: 12,
              background: N.inkOnPaper, color: N.paper,
              textAlign: 'center', textDecoration: 'none', fontWeight: 600, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icon.Shield size={14} c={N.paper}/> Call 112
            </a>
          </div>
        </div>

        {/* Map card */}
        <div style={{
          marginTop: 14, borderRadius: 18, overflow: 'hidden',
          border: `1px solid ${N.paperLine}`, background: '#fff',
        }}>
          <NirbhayMap width={368} height={260} dark={false} routeProgress={0.55} routeDanger={true}/>
          <div style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Sakinaka Junction</div>
              <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper }}>
                19.0993°N · 72.8893°E · UPDATED 4s AGO
              </div>
            </div>
            <button style={{
              padding: '8px 12px', borderRadius: 999,
              background: N.paperSoft, border: `1px solid ${N.paperLine}`,
              color: N.inkOnPaper, fontFamily: FONT_MONO, fontSize: 11,
              letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer',
            }}>Open in Maps</button>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ marginTop: 18 }}>
          <div style={{
            fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper,
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10,
          }}>EVENT TIMELINE</div>

          <div style={{ position: 'relative', paddingLeft: 18 }}>
            <div style={{
              position: 'absolute', left: 5, top: 4, bottom: 14,
              width: 1, background: N.paperLine,
            }}/>
            {[
              { t: '21:13:42', e: 'Trip started · BKC → Andheri E', tone: 'ok' },
              { t: '21:14:01', e: 'Route deviation +260m', tone: 'warn' },
              { t: '21:14:04', e: 'Motion jerk threshold crossed (3.2g)', tone: 'warn' },
              { t: '21:14:08', e: 'Autonomous SOS dispatched', tone: 'siren' },
              { t: '21:14:09', e: 'SMS delivered to 3 guardians', tone: 'ok' },
              { t: '21:14:31', e: 'Live link opened by Ramesh (you)', tone: 'now' },
            ].map((row, i) => (
              <div key={i} style={{ position: 'relative', paddingBottom: 12 }}>
                <div style={{
                  position: 'absolute', left: -17, top: 4,
                  width: 11, height: 11, borderRadius: 11,
                  background: row.tone === 'siren' ? N.henna :
                              row.tone === 'warn' ? N.marigold :
                              row.tone === 'now' ? N.teal : N.paperSoft,
                  border: `2px solid ${N.paper}`,
                  boxShadow: row.tone === 'now' ? `0 0 0 4px ${N.teal}33` : 'none',
                }}/>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: 13, color: N.inkOnPaper }}>{row.e}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: N.mutedOnPaper, flexShrink: 0 }}>{row.t}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acknowledge */}
        <button onClick={onAck} disabled={acknowledged} style={{
          width: '100%', marginTop: 16, padding: '16px', borderRadius: 14,
          background: acknowledged ? N.teal : N.marigold,
          color: acknowledged ? N.paper : N.inkOnPaper,
          border: 'none', fontFamily: FONT_UI, fontSize: 15, fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          {acknowledged ? <><Icon.Check size={16} c={N.paper}/> Acknowledged · she'll see this</> : "I've seen this — heading to help"}
        </button>

        <p style={{ textAlign: 'center', fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper, marginTop: 14 }}>
          NIRBHAY · GUARDIAN LIVE LINK · NO APP REQUIRED
        </p>
      </div>
    </div>
  );
}

Object.assign(window, { GuardianView });
