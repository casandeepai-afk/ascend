/* global React, Icon, Chip, PBar, TabBar, ScreenHeader */

function LevelUpScreen({ onContinue, onTab }) {
  return (
    <div className="ascend" style={{ paddingBottom: 110, position: 'relative' }}>
      <div className="burst" style={{ opacity: 0.7 }}/>
      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 2 }}>

        <div style={{ padding: '62px 16px 0', textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 10, color: '#4a5175', letterSpacing: '0.3em' }}>
            ⟁ SYSTEM NOTIFICATION ⟁
          </div>
          <div className="display glow-text" style={{ fontSize: 13, fontWeight: 700, color: '#a78bff', marginTop: 6, letterSpacing: '0.3em' }}>
            ━━ CONGRATULATIONS ━━
          </div>
        </div>

        {/* Hero number */}
        <div style={{ padding: '30px 16px 20px', textAlign: 'center', position: 'relative' }}>
          <div className="display" style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.4em', color: '#35e2ff', marginBottom: 8 }}>
            LEVEL UP
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 16, filter: 'drop-shadow(0 0 40px rgba(139,92,255,0.7))' }}>
            <div className="display" style={{ fontSize: 80, fontWeight: 900, color: '#4a5175', lineHeight: 1, textShadow: '0 0 20px rgba(139,92,255,0.4)' }}>
              12
            </div>
            <div className="display" style={{ fontSize: 32, fontWeight: 700, color: '#8b5cff' }}>→</div>
            <div className="display glow-text" style={{ fontSize: 120, fontWeight: 900, color: '#fff', lineHeight: 1,
              background: 'linear-gradient(180deg, #fff 30%, #a78bff 70%, #35e2ff 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              13
            </div>
          </div>
          <div className="mono" style={{ fontSize: 11, color: '#a78bff', marginTop: 12, letterSpacing: '0.2em' }}>
            +1,240 XP EARNED · +2 STAT POINTS
          </div>
        </div>

        {/* Stat increase readouts */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="panel brackets" style={{ padding: 14 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>▸ STAT GAINS</div>
            {[
              ['STRENGTH', 6, 7, '#ff7a29'],
              ['ENDURANCE', 5, 5, '#35e2ff'],
              ['DISCIPLINE', 7, 8, '#2df0c3'],
            ].map(([name, a, b, color]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div className="mono" style={{ width: 90, fontSize: 10, color: '#7a82a8', letterSpacing: '0.1em' }}>{name}</div>
                <div className="mono" style={{ fontSize: 12, color: '#7a82a8' }}>{a}</div>
                <div style={{ flex: 1, height: 3, background: 'rgba(140,160,255,0.1)', borderRadius: 2, position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${b * 10}%`, background: color, boxShadow: `0 0 8px ${color}` }}/>
                </div>
                <div className="display" style={{ fontSize: 12, color: '#fff', fontWeight: 700 }}>{b}</div>
                {b > a && <span className="mono" style={{ fontSize: 9, color: '#2df0c3' }}>+{b - a}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Unlocks */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>▸ NEW UNLOCKS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <UnlockRow rarity="epic" title="TITAN'S PATH" sub="New quest line · Hypertrophy block" xp="+2,400"/>
            <UnlockRow rarity="rare" title="WEIGHTED DIPS" sub="Unlocked exercise variant"/>
            <UnlockRow rarity="legendary" title="IRON RESOLVE" sub="Badge · 14-day streak" badge/>
          </div>
        </div>

        {/* Motivational system ping */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="panel" style={{ background: 'rgba(139, 92, 255, 0.08)', borderColor: 'rgba(139, 92, 255, 0.3)', padding: 14 }}>
            <div className="mono" style={{ fontSize: 9, color: '#a78bff', letterSpacing: '0.3em', marginBottom: 6 }}>
              ⟁ SYSTEM MESSAGE
            </div>
            <div className="sans" style={{ fontSize: 13, lineHeight: 1.5, color: '#e9eaff', fontStyle: 'italic' }}>
              "The weight you lift today was impossible yesterday. Ascend further, Hunter."
            </div>
            <div className="mono" style={{ fontSize: 9, color: '#4a5175', letterSpacing: '0.2em', marginTop: 8, textAlign: 'right' }}>
              — ASCEND PROTOCOL
            </div>
          </div>
        </div>

        <div style={{ padding: '0 16px' }}>
          <button className="btn" onClick={onContinue} style={{ width: '100%' }}>
            ACCEPT & CONTINUE
          </button>
        </div>
      </div>
    </div>
  );
}

function UnlockRow({ rarity, title, sub, xp, badge }) {
  const color = { common: '#6f7ba1', uncommon: '#2df0c3', rare: '#3d8bff', epic: '#b576ff', legendary: '#ffb546' }[rarity];
  return (
    <div className="panel brackets" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12, borderColor: color + '55' }}>
      {badge ? (
        <div className="diamond" style={{ borderColor: color, boxShadow: `0 0 16px ${color}60`, background: `linear-gradient(135deg, ${color}33, ${color}11)` }}>
          <Icon.flame color={color} size={20}/>
        </div>
      ) : (
        <div style={{ width: 40, height: 40, borderRadius: 6, border: `1px solid ${color}66`, background: `${color}15`, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Icon.diamond color={color} size={18}/>
        </div>
      )}
      <div style={{ flex: 1 }}>
        <div className="mono" style={{ fontSize: 9, color, letterSpacing: '0.2em', textTransform: 'uppercase' }}>◆ {rarity}</div>
        <div className="display" style={{ fontSize: 13, fontWeight: 700, color: '#fff', letterSpacing: '0.04em', marginTop: 2 }}>{title}</div>
        <div className="mono" style={{ fontSize: 10, color: '#7a82a8', marginTop: 2 }}>{sub}</div>
      </div>
      {xp && <div className="display" style={{ fontSize: 13, fontWeight: 700, color: '#35e2ff' }}>{xp}</div>}
    </div>
  );
}

Object.assign(window, { LevelUpScreen });
