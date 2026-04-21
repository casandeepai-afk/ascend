/* global React, Icon, Chip, PBar, StatSeg, TabBar, ScreenHeader */

function ProfileScreen({ beast = false, onTab }) {
  const stats = [
    { name: 'STRENGTH', value: 72, tier: 'C', color: '#ff7a29' },
    { name: 'STAMINA', value: 54, tier: 'D', color: '#35e2ff' },
    { name: 'AGILITY', value: 48, tier: 'D', color: '#2df0c3' },
    { name: 'DISCIPLINE', value: 81, tier: 'B', color: '#a78bff' },
    { name: 'RECOVERY', value: 64, tier: 'C', color: '#ff2ea8' },
  ];
  const accent = beast ? '#ff7a29' : '#a78bff';

  return (
    <div className={`ascend ${beast ? 'ascend--beast' : ''}`} style={{ paddingBottom: 110 }}>
      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <ScreenHeader
          tag="HUNTER PROFILE // CLASSIFIED"
          title="Hunter Log"
          right={<div className="mono" style={{ fontSize: 10, color: beast ? '#ff3d54' : '#35e2ff' }}>◉ RANK D</div>}
        />

        {/* Hero card with hex avatar */}
        <div style={{ padding: '18px 16px 14px' }}>
          <div className="panel brackets" style={{ padding: 16, position: 'relative', overflow: 'hidden' }}>
            {/* watermark */}
            <div className="display" style={{
              position: 'absolute', right: -18, top: -12,
              fontSize: 140, fontWeight: 900, color: accent, opacity: 0.05, lineHeight: 1,
            }}>D</div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'center', position: 'relative' }}>
              <div style={{ position: 'relative', width: 90, height: 104 }}>
                <div className="hex" style={{
                  width: 90, height: 104,
                  background: `linear-gradient(135deg, ${accent}, #35e2ff)`,
                  padding: 2,
                }}>
                  <div className="hex" style={{
                    width: '100%', height: '100%',
                    background: 'repeating-linear-gradient(135deg, #1a1a2e 0 6px, #11111f 6px 12px)',
                    display: 'grid', placeItems: 'center',
                  }}>
                    <Icon.user color={accent} size={40}/>
                  </div>
                </div>
                <div className="display" style={{
                  position: 'absolute', bottom: -4, right: -4,
                  width: 28, height: 28, borderRadius: 6,
                  background: '#07070d', border: `1.5px solid ${accent}`,
                  display: 'grid', placeItems: 'center',
                  fontSize: 12, fontWeight: 900, color: '#fff',
                  boxShadow: `0 0 12px ${accent}80`,
                }}>12</div>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em' }}>REGISTERED HUNTER</div>
                <div className="display" style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.04em', marginTop: 2 }}>
                  SHADOW_07
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <Chip tone="violet">D-RANK</Chip>
                  <Chip tone="teal">14 STREAK</Chip>
                </div>
              </div>
            </div>

            {/* Rank progression */}
            <div style={{ marginTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.15em' }}>RANK PROGRESSION → C</span>
                <span className="mono" style={{ fontSize: 9, color: accent }}>78%</span>
              </div>
              <PBar value={0.78} variant="xp" segments/>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                {['E', 'D', 'C', 'B', 'A', 'S'].map((r, i) => (
                  <div key={r} className="display" style={{
                    width: 18, height: 18, borderRadius: 3,
                    display: 'grid', placeItems: 'center',
                    fontSize: 10, fontWeight: 800,
                    color: i <= 1 ? '#fff' : '#4a5175',
                    background: i === 1 ? accent : 'transparent',
                    border: `1px solid ${i === 1 ? accent : 'rgba(140,160,255,0.2)'}`,
                  }}>{r}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full stat matrix */}
        <div style={{ padding: '0 16px 14px' }}>
          <div className="eyebrow" style={{ marginBottom: 8, color: accent }}>▸ STAT MATRIX</div>
          <div className="panel" style={{ padding: 14 }}>
            {stats.map(s => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div className="display" style={{
                  width: 22, height: 22, borderRadius: 3,
                  display: 'grid', placeItems: 'center',
                  fontSize: 11, fontWeight: 800, color: s.color,
                  border: `1px solid ${s.color}66`, background: `${s.color}15`,
                  flexShrink: 0,
                }}>{s.tier}</div>
                <div className="mono" style={{ width: 90, fontSize: 10, color: '#7a82a8', letterSpacing: '0.1em' }}>{s.name}</div>
                <div style={{ flex: 1, height: 4, background: 'rgba(140,160,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${s.value}%`, background: s.color, boxShadow: `0 0 6px ${s.color}` }}/>
                </div>
                <div className="display" style={{ width: 30, fontSize: 12, color: '#fff', fontWeight: 700, textAlign: 'right' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement badges */}
        <div style={{ padding: '0 16px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div className="eyebrow" style={{ color: accent }}>▸ BADGES · 12</div>
            <span className="mono" style={{ fontSize: 9, color: '#4a5175', letterSpacing: '0.15em' }}>VIEW ALL →</span>
          </div>
          <div className="panel" style={{ padding: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {[
                { name: 'RESOLVE', c: '#ffb546', icon: 'flame', locked: false },
                { name: 'IRON', c: '#b576ff', icon: 'shield', locked: false },
                { name: 'STREAK', c: '#2df0c3', icon: 'bolt', locked: false },
                { name: '???', c: '#4a5175', icon: 'lock', locked: true },
              ].map((b, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="diamond" style={{ margin: '0 auto 8px',
                    borderColor: b.c,
                    boxShadow: b.locked ? 'none' : `0 0 12px ${b.c}50`,
                    background: b.locked ? 'rgba(30,30,50,0.5)' : `linear-gradient(135deg, ${b.c}33, ${b.c}11)`,
                    opacity: b.locked ? 0.4 : 1,
                  }}>
                    {React.createElement(Icon[b.icon], { color: b.c, size: 18 })}
                  </div>
                  <div className="mono" style={{ fontSize: 8, color: b.c, letterSpacing: '0.15em' }}>{b.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Workout history */}
        <div style={{ padding: '0 16px 14px' }}>
          <div className="eyebrow" style={{ marginBottom: 8, color: accent }}>▸ COMBAT LOG</div>
          <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
            {[
              { date: '04.20', name: 'SHADOW TRIAL', xp: 640, rarity: 'rare' },
              { date: '04.19', name: 'BLOOD GAUNTLET', xp: 1760, rarity: 'legendary' },
              { date: '04.18', name: 'IRON CIRCUIT', xp: 420, rarity: 'uncommon' },
              { date: '04.17', name: 'PHANTOM STRIKE', xp: 580, rarity: 'rare' },
            ].map((h, i, arr) => {
              const c = { common: '#6f7ba1', uncommon: '#2df0c3', rare: '#3d8bff', epic: '#b576ff', legendary: '#ffb546' }[h.rarity];
              return (
                <div key={i} style={{
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 12,
                  borderBottom: i < arr.length - 1 ? '1px solid rgba(140,160,255,0.08)' : 'none',
                }}>
                  <div className="mono" style={{ fontSize: 10, color: '#7a82a8', width: 36 }}>{h.date}</div>
                  <div style={{ width: 6, height: 6, background: c, boxShadow: `0 0 6px ${c}`, transform: 'rotate(45deg)', flexShrink: 0 }}/>
                  <div className="display" style={{ flex: 1, fontSize: 12, color: '#fff', fontWeight: 600, letterSpacing: '0.04em' }}>{h.name}</div>
                  <div className="display" style={{ fontSize: 12, fontWeight: 700, color: c }}>+{h.xp}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <TabBar active="profile" beast={beast} onChange={onTab}/>
    </div>
  );
}

Object.assign(window, { ProfileScreen });
