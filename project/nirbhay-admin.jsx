// Nirbhay — Admin dashboard for safety officer (Kavitha persona).
// Desktop-style web UI in light "paper" palette, Indian academic feel.

function AdminDashboard() {
  const cases = [
    { id: 'SOS-7B3F92', user: 'Priya S.',  loc: 'Sakinaka',     t: '21:14', s: 'LIVE', risk: 88, type: 'AUTO' },
    { id: 'SOS-7A2D08', user: 'Anita R.',  loc: 'Powai Lake',   t: '20:42', s: 'RESOLVED', risk: 64, type: 'AUTO' },
    { id: 'SOS-79F1E2', user: 'Meera J.',  loc: 'Marol Naka',   t: '19:18', s: 'CANCELLED', risk: 38, type: 'MANUAL' },
    { id: 'SOS-79C4A1', user: 'Sneha P.',  loc: 'JB Nagar',     t: '18:02', s: 'RESOLVED', risk: 71, type: 'AUTO' },
    { id: 'SOS-7984B3', user: 'Divya K.',  loc: 'Chakala',      t: '23:47*', s: 'RESOLVED', risk: 92, type: 'AUTO' },
  ];

  const statusTone = (s) => s === 'LIVE' ? { bg: N.siren, fg: '#fff' } :
                            s === 'RESOLVED' ? { bg: N.teal, fg: '#fff' } :
                            { bg: N.paperSoft, fg: N.mutedOnPaper };

  return (
    <div style={{
      width: 1280, minHeight: 820, background: N.paper, color: N.inkOnPaper,
      fontFamily: FONT_UI, display: 'flex',
    }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, borderRight: `1px solid ${N.paperLine}`, padding: '22px 18px',
        display: 'flex', flexDirection: 'column', gap: 22, background: '#FAF6EC',
      }}>
        <NirbhayMark size={22} color={N.inkOnPaper} hindi={true}/>

        <div>
          <div style={{ fontSize: 10, fontFamily: FONT_MONO, color: N.mutedOnPaper, letterSpacing: '0.12em', marginBottom: 8 }}>
            OPERATIONS
          </div>
          {[
            { t: 'Live cases', n: 1, on: true, I: Icon.Bell },
            { t: 'All cases',  n: 47, I: Icon.Shield },
            { t: 'Hotspot map', I: Icon.Map },
            { t: 'Trips', n: 1284, I: Icon.Clock },
            { t: 'People', I: Icon.User },
            { t: 'Reports', I: Icon.Sparkle },
            { t: 'Settings', I: Icon.Settings },
          ].map(item => (
            <div key={item.t} style={{
              padding: '9px 11px', borderRadius: 10, marginBottom: 2,
              background: item.on ? N.inkOnPaper : 'transparent',
              color: item.on ? N.paper : N.inkOnPaper,
              display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              fontSize: 13,
            }}>
              <item.I size={15} c="currentColor"/>
              <span style={{ flex: 1 }}>{item.t}</span>
              {item.n != null && (
                <span style={{
                  fontFamily: FONT_MONO, fontSize: 10,
                  padding: '2px 6px', borderRadius: 999,
                  background: item.on ? N.paper : N.paperSoft,
                  color: item.on ? N.inkOnPaper : N.mutedOnPaper,
                }}>{item.n}</span>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', padding: '12px 0', borderTop: `1px solid ${N.paperLine}`, fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper }}>
          <div>KAVITHA M.</div>
          <div>SAFETY OFFICER · IIT-B</div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '22px 28px 28px', overflow: 'hidden' }}>
        {/* Top */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper, letterSpacing: '0.1em' }}>
              DASHBOARD · WED 27 APR 2026 · 21:18
            </div>
            <h1 style={{
              fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 400,
              letterSpacing: '-0.02em', marginTop: 4, lineHeight: 1.05,
            }}>
              1 case live, <span style={{ color: N.henna }}>3 corridors at risk</span>.
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{
              padding: '10px 14px', borderRadius: 10, background: '#fff',
              border: `1px solid ${N.paperLine}`, fontFamily: FONT_MONO, fontSize: 12,
              letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer',
            }}>Export CSV</button>
            <button style={{
              padding: '10px 14px', borderRadius: 10, background: N.inkOnPaper,
              border: 'none', color: N.paper, fontFamily: FONT_MONO, fontSize: 12,
              letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer',
            }}>Submit policy report</button>
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
          {[
            { l: 'ACTIVE SOS', v: '1', s: 'LIVE NOW', tone: N.henna },
            { l: 'TRIPS TODAY', v: '312', s: '+18% vs Tue' },
            { l: 'AVG. RISK SCORE', v: '24', s: 'across active corridors' },
            { l: 'SMS DELIVERY', v: '99.4%', s: 'last 24h' },
          ].map(k => (
            <div key={k.l} style={{
              padding: 16, borderRadius: 14, background: '#fff',
              border: `1px solid ${N.paperLine}`,
            }}>
              <div style={{ fontSize: 10, fontFamily: FONT_MONO, color: N.mutedOnPaper, letterSpacing: '0.1em' }}>{k.l}</div>
              <div style={{
                fontFamily: FONT_SERIF, fontSize: 36, fontWeight: 400,
                color: k.tone || N.inkOnPaper, marginTop: 4, lineHeight: 1,
              }}>{k.v}</div>
              <div style={{ fontSize: 11, color: N.mutedOnPaper, fontFamily: FONT_MONO, marginTop: 6 }}>{k.s}</div>
            </div>
          ))}
        </div>

        {/* Two-col */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
          {/* Heatmap card */}
          <div style={{
            borderRadius: 14, background: '#fff', border: `1px solid ${N.paperLine}`,
            overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Risk heatmap · West Mumbai</div>
                <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: N.mutedOnPaper, letterSpacing: '0.06em' }}>
                  ANONYMIZED · LAST 30 DAYS · NCRB + LOCAL
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {['24H','7D','30D','1Y'].map((p, i) => (
                  <span key={p} style={{
                    padding: '5px 10px', borderRadius: 999,
                    background: i === 2 ? N.inkOnPaper : 'transparent',
                    color: i === 2 ? N.paper : N.mutedOnPaper,
                    border: i === 2 ? 'none' : `1px solid ${N.paperLine}`,
                    fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.06em',
                  }}>{p}</span>
                ))}
              </div>
            </div>
            <NirbhayMap width={680} height={380} dark={false} routeProgress={0.5}/>
          </div>

          {/* Live case */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{
              padding: 18, borderRadius: 14,
              background: 'linear-gradient(180deg, #FFF1ED, #fff)',
              border: `1px solid ${N.henna}55`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill tone="paperSiren" size="sm">◆ LIVE · 4 MIN</Pill>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: N.mutedOnPaper }}>SOS-7B3F92</span>
              </div>
              <div style={{
                fontFamily: FONT_SERIF, fontSize: 26, marginTop: 10, lineHeight: 1.1,
              }}>
                Priya S. — autonomous trigger, Sakinaka Jct.
              </div>
              <div style={{ fontSize: 12, color: N.mutedOnPaper, marginTop: 6 }}>
                Motion jerk 3.2g · route deviation +260m · risk 88
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button style={{
                  flex: 1, padding: '10px', borderRadius: 10, background: N.henna, color: '#fff',
                  border: 'none', fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.06em', cursor: 'pointer',
                }}>OPEN CASE</button>
                <button style={{
                  flex: 1, padding: '10px', borderRadius: 10, background: '#fff',
                  border: `1px solid ${N.paperLine}`, fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.06em', cursor: 'pointer',
                }}>NOTIFY POLICE</button>
              </div>
            </div>

            {/* Top corridors */}
            <div style={{
              padding: 18, borderRadius: 14, background: '#fff',
              border: `1px solid ${N.paperLine}`,
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Top risk corridors</div>
              {[
                { n: 'Sakinaka — Marol', s: 88, c: N.henna, d: '21:00–23:00 peak' },
                { n: 'Powai — Hiranandani', s: 64, c: N.marigold, d: 'Late evening' },
                { n: 'Chakala — Andheri E', s: 51, c: N.marigold, d: 'After midnight' },
                { n: 'JB Nagar — Vile Parle', s: 38, c: N.tealSoft, d: 'Stable' },
              ].map(c => (
                <div key={c.n} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span>{c.n}</span>
                    <span style={{ fontFamily: FONT_MONO, color: N.mutedOnPaper }}>{c.d}</span>
                  </div>
                  <div style={{ marginTop: 4, height: 6, background: N.paperSoft, borderRadius: 6, overflow: 'hidden' }}>
                    <div style={{ width: `${c.s}%`, height: '100%', background: c.c }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent cases table */}
        <div style={{
          marginTop: 14, borderRadius: 14, background: '#fff',
          border: `1px solid ${N.paperLine}`, overflow: 'hidden',
        }}>
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${N.paperLine}` }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Recent SOS cases</div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: N.mutedOnPaper, letterSpacing: '0.06em' }}>SHOWING 5 OF 47</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', color: N.mutedOnPaper, textTransform: 'uppercase' }}>
                {['CASE','USER','LOCATION','TRIGGER','RISK','TIME','STATUS'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontWeight: 500, borderBottom: `1px solid ${N.paperLine}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cases.map(c => {
                const t = statusTone(c.s);
                return (
                  <tr key={c.id} style={{ borderBottom: `1px solid ${N.paperLine}` }}>
                    <td style={{ padding: '12px 16px', fontFamily: FONT_MONO, fontSize: 12 }}>{c.id}</td>
                    <td style={{ padding: '12px 16px' }}>{c.user}</td>
                    <td style={{ padding: '12px 16px' }}>{c.loc}</td>
                    <td style={{ padding: '12px 16px', fontFamily: FONT_MONO, fontSize: 11, color: N.mutedOnPaper }}>{c.type}</td>
                    <td style={{ padding: '12px 16px', fontFamily: FONT_MONO, fontWeight: 600,
                      color: c.risk > 80 ? N.henna : c.risk > 60 ? N.marigold : N.tealSoft }}>{c.risk}</td>
                    <td style={{ padding: '12px 16px', fontFamily: FONT_MONO, fontSize: 12, color: N.mutedOnPaper }}>{c.t}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: 999, fontSize: 10,
                        fontFamily: FONT_MONO, letterSpacing: '0.06em',
                        background: t.bg, color: t.fg,
                      }}>{c.s}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

Object.assign(window, { AdminDashboard });
