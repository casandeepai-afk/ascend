/* global React, Icon, Chip, PBar, StatSeg, LevelRing, TabBar, ScreenHeader, SystemPing, Placeholder */

// ============ DASHBOARD / SYSTEM ============
function DashboardScreen({ beast = false, onStart, onBeast, onTab }) {
  return (
    <div className={`ascend ${beast ? 'ascend--beast' : ''}`} style={{ paddingBottom: 110 }}>
      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <ScreenHeader
          tag="SYS // 04.21.26 — DAILY BRIEF"
          title={<span>Welcome, <span style={{ color: beast ? '#ff7a29' : '#a78bff' }}>Hunter</span></span>}
          right={<div className="mono" style={{ fontSize: 10, color: beast ? '#ff3d54' : '#35e2ff' }}>■ ONLINE</div>}
        />

        {/* Level ring hero */}
        <div style={{ padding: '20px 16px 14px', display: 'grid', placeItems: 'center' }}>
          <LevelRing level={12} xp={0.62} size={210} beast={beast}/>
        </div>

        {/* XP bar */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="panel brackets" style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="system-label">EXPERIENCE</span>
              <span className="mono" style={{ fontSize: 11, color: '#e9eaff' }}>
                <span style={{ color: beast ? '#ff7a29' : '#35e2ff' }}>7,440</span>
                <span style={{ color: '#4a5175' }}> / 12,000 XP</span>
              </span>
            </div>
            <PBar value={0.62} variant="xp" thick segments/>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span className="mono" style={{ fontSize: 9, color: '#4a5175' }}>LV 12 · D-RANK</span>
              <span className="mono" style={{ fontSize: 9, color: '#4a5175' }}>NEXT: 4,560 XP</span>
            </div>
          </div>
        </div>

        {/* Daily telemetry — 3 stats */}
        <div style={{ padding: '0 16px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <TelemetryCard icon={<Icon.bolt color="#35e2ff"/>} label="ENERGY" value="87" unit="%" tone="cyan" big/>
          <TelemetryCard icon={<Icon.flame color="#ff7a29"/>} label="STREAK" value="14" unit="d" tone="gold" big/>
          <TelemetryCard icon={<Icon.heart color="#2df0c3"/>} label="RECOVER" value="72" unit="%" tone="teal" big/>
        </div>

        {/* Today's quest */}
        <div style={{ padding: '0 16px 12px' }}>
          <div className="eyebrow" style={{ marginBottom: 8, color: beast ? '#ff7a29' : '#a78bff' }}>
            ▸ TODAY'S ASSIGNMENT
          </div>
          <div className="panel panel--hot brackets" style={beast ? { borderColor: 'rgba(255,61,84,0.6)', boxShadow: '0 0 40px rgba(255,61,84,0.3)' } : {}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <Chip tone={beast ? 'red' : 'violet'}>D-RANK QUEST</Chip>
                <div className="display" style={{ fontSize: 20, fontWeight: 800, marginTop: 8, letterSpacing: '0.04em' }}>
                  SHADOW TRIAL
                </div>
                <div className="mono" style={{ fontSize: 11, color: '#b9bddc', marginTop: 2 }}>Upper body · Push</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>REWARD</div>
                <div className="display" style={{ fontSize: 18, fontWeight: 800, color: beast ? '#ff7a29' : '#35e2ff' }}>+640 XP</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
              <MetricBlip label="EXERCISES" value="6"/>
              <MetricBlip label="EST. TIME" value="42m"/>
              <MetricBlip label="INTENSITY" value="●●●○○"/>
            </div>
            <button className="btn" onClick={onStart} style={beast ? { background: 'linear-gradient(180deg, rgba(255,61,84,0.32), rgba(255,122,41,0.26))', borderColor: 'rgba(255,61,84,0.6)', boxShadow: '0 0 28px rgba(255,61,84,0.45)' } : {}}>
              <Icon.play size={14}/> ENGAGE
            </button>
          </div>
        </div>

        {/* Beast mode prompt */}
        {!beast && (
          <div style={{ padding: '0 16px 16px' }}>
            <div className="panel" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12, background: 'linear-gradient(90deg, rgba(255,61,84,0.12), rgba(255,46,168,0.06))', borderColor: 'rgba(255,61,84,0.3)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(255,61,84,0.15)', display: 'grid', placeItems: 'center', border: '1px solid rgba(255,61,84,0.4)' }}>
                <Icon.beast color="#ff3d54" size={22}/>
              </div>
              <div style={{ flex: 1 }}>
                <div className="display" style={{ fontSize: 12, fontWeight: 700, color: '#ff3d54', letterSpacing: '0.12em' }}>BEAST MODE · READY</div>
                <div className="mono" style={{ fontSize: 10, color: '#b9bddc', marginTop: 2 }}>Energy surge detected. 2× XP multiplier available.</div>
              </div>
              <div onClick={onBeast} style={{ width: 32, height: 32, borderRadius: 6, border: '1px solid rgba(255,61,84,0.5)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                <Icon.chevron color="#ff3d54"/>
              </div>
            </div>
          </div>
        )}

        {/* Stat radar mini */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="eyebrow" style={{ marginBottom: 8, color: beast ? '#ff7a29' : '#a78bff' }}>▸ ATTRIBUTES</div>
          <div className="panel" style={{ padding: 14 }}>
            {[
              ['STRENGTH', 7, '#ff7a29'],
              ['ENDURANCE', 5, '#35e2ff'],
              ['CONSISTENCY', 8, '#2df0c3'],
              ['RECOVERY', 6, '#a78bff'],
            ].map(([n, v, c]) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div className="mono" style={{ width: 90, fontSize: 10, color: '#7a82a8', letterSpacing: '0.1em' }}>{n}</div>
                <div style={{ flex: 1 }}><StatSeg value={v} max={10} color={c}/></div>
                <div className="mono" style={{ width: 22, fontSize: 11, color: '#e9eaff', textAlign: 'right' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <TabBar active="home" beast={beast} onChange={onTab}/>
    </div>
  );
}

function TelemetryCard({ icon, label, value, unit, tone = 'cyan', big }) {
  return (
    <div className="panel" style={{ padding: '10px 10px 12px', textAlign: 'left' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        {icon}
        <Chip tone={tone} style={{ fontSize: 8, height: 16, padding: '0 5px' }}>LIVE</Chip>
      </div>
      <div className="display" style={{ fontSize: big ? 26 : 22, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
        {value}<span style={{ fontSize: 11, color: '#7a82a8', fontWeight: 500, marginLeft: 2 }}>{unit}</span>
      </div>
      <div className="mono" style={{ fontSize: 9, color: '#4a5175', marginTop: 2, letterSpacing: '0.15em' }}>{label}</div>
    </div>
  );
}

function MetricBlip({ label, value }) {
  return (
    <div style={{ flex: 1 }}>
      <div className="mono" style={{ fontSize: 9, color: '#4a5175', letterSpacing: '0.15em' }}>{label}</div>
      <div className="display" style={{ fontSize: 13, fontWeight: 700, color: '#e9eaff', marginTop: 2 }}>{value}</div>
    </div>
  );
}

Object.assign(window, { DashboardScreen });
