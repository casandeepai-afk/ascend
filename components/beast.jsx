/* global React, Icon, Chip, PBar, LevelRing, TabBar, ScreenHeader */

function BeastModeScreen({ onEngage, onExit, onTab }) {
  return (
    <div className="ascend ascend--beast" style={{ paddingBottom: 110, position: 'relative' }}>
      {/* aggressive pulse behind */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle at 50% 40%, rgba(255,61,84,0.25), transparent 55%)',
        animation: 'ringPulse 2s ease-in-out infinite',
      }}/>

      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '54px 16px 0', display: 'flex', justifyContent: 'space-between' }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.25em', color: '#ff3d54' }}>
            ⟁ OVERRIDE ACTIVE
          </div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: '#ff7a29' }}>
            PROTOCOL // BEAST
          </div>
        </div>

        {/* Title */}
        <div style={{ padding: '16px 16px 0' }}>
          <div className="display" style={{ fontSize: 40, fontWeight: 900, lineHeight: 0.95, letterSpacing: '0.02em',
            background: 'linear-gradient(180deg, #fff 0%, #ff3d54 60%, #ff7a29 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(255,61,84,0.4)',
          }}>
            BEAST<br/>MODE
          </div>
          <div className="mono" style={{ fontSize: 11, color: '#ff7a29', letterSpacing: '0.2em', marginTop: 6 }}>
            ENERGY SURGE · 2× XP MULTIPLIER
          </div>
        </div>

        {/* Energy ring */}
        <div style={{ padding: '24px 16px', display: 'grid', placeItems: 'center' }}>
          <LevelRing level={12} xp={0.62} size={180} beast={true}/>
        </div>

        {/* Stats bump */}
        <div style={{ padding: '0 16px 14px' }}>
          <div className="panel brackets" style={{ padding: 14, borderColor: 'rgba(255,61,84,0.4)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              <BeastMetric icon={<Icon.bolt color="#ff7a29"/>} label="ENERGY" value="94%"/>
              <BeastMetric icon={<Icon.flame color="#ff3d54"/>} label="RAGE" value="MAX"/>
              <BeastMetric icon={<Icon.target color="#ff2ea8"/>} label="XP MULT" value="2.0×"/>
            </div>
          </div>
        </div>

        {/* Challenge quest */}
        <div style={{ padding: '0 16px 14px' }}>
          <div className="eyebrow" style={{ marginBottom: 10, color: '#ff7a29' }}>▸ CHALLENGE QUEST</div>
          <div className="panel panel--hot brackets" style={{
            borderColor: 'rgba(255,61,84,0.6)',
            boxShadow: '0 0 40px rgba(255,61,84,0.35), inset 0 0 0 1px rgba(255,61,84,0.2)',
            background: 'linear-gradient(180deg, rgba(40,10,20,0.85), rgba(20,5,10,0.85))',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <Chip tone="red">SS-RANK · ELITE</Chip>
              <div className="mono" style={{ fontSize: 10, color: '#ff7a29' }}>◉ RECOMMENDED</div>
            </div>
            <div className="display" style={{ fontSize: 22, fontWeight: 900, letterSpacing: '0.04em',
              background: 'linear-gradient(90deg, #ff3d54, #ff7a29)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              marginBottom: 4,
            }}>
              BLOOD GAUNTLET
            </div>
            <div className="mono" style={{ fontSize: 11, color: '#b9bddc', marginBottom: 12 }}>
              Full body · AMRAP · 30 minutes
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>STAGES</div>
                <div className="display" style={{ fontSize: 14, color: '#fff', fontWeight: 700 }}>8</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>BASE XP</div>
                <div className="display" style={{ fontSize: 14, color: '#fff', fontWeight: 700 }}>880</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>w/ 2× MULT</div>
                <div className="display" style={{ fontSize: 14, fontWeight: 800, color: '#ff7a29' }}>+1,760</div>
              </div>
            </div>

            {/* Exercise preview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
              {['BURPEE×20', 'DEADLIFT×10', 'THRUSTER×15', 'PULLUP×10'].map(t => (
                <div key={t} className="mono" style={{
                  padding: '6px 4px', textAlign: 'center',
                  background: 'rgba(255,61,84,0.08)',
                  border: '1px solid rgba(255,61,84,0.25)',
                  borderRadius: 4, fontSize: 8, color: '#ff7a29', letterSpacing: '0.1em',
                }}>{t}</div>
              ))}
            </div>

            <button className="btn btn--beast" onClick={onEngage} style={{ width: '100%' }}>
              <Icon.flame size={14}/> UNLEASH
            </button>
          </div>
        </div>

        {/* Warning message */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="panel" style={{
            padding: 12, display: 'flex', gap: 10,
            background: 'rgba(255, 61, 84, 0.06)',
            borderColor: 'rgba(255, 61, 84, 0.3)',
          }}>
            <Icon.shield color="#ff3d54" size={18}/>
            <div className="mono" style={{ fontSize: 10, color: '#e9eaff', letterSpacing: '0.05em', lineHeight: 1.5 }}>
              <span style={{ color: '#ff3d54' }}>⟁ WARNING:</span> Beast Mode quests bypass recovery caps. Failure reduces streak by 1.
            </div>
          </div>
        </div>

        <div style={{ padding: '0 16px' }}>
          <button className="btn btn--ghost" onClick={onExit} style={{ width: '100%' }}>
            EXIT PROTOCOL
          </button>
        </div>
      </div>

      <TabBar active="beast" beast={true} onChange={onTab}/>
    </div>
  );
}

function BeastMetric({ icon, label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'grid', placeItems: 'center', marginBottom: 4 }}>{icon}</div>
      <div className="display" style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{value}</div>
      <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em', marginTop: 2 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { BeastModeScreen });
