/* global React, Icon, Chip, PBar, TabBar, ScreenHeader */

function MissionsScreen({ beast = false, onTab }) {
  const [filter, setFilter] = React.useState('DAILY');
  const allMissions = {
    DAILY: [
      { title: 'FIRST BLOOD', sub: 'Complete a workout', prog: 0.0, progText: '0 / 1', xp: 150, rarity: 'uncommon', time: '23:12:04' },
      { title: 'HUNDRED FISTS', sub: 'Reach 100 pushups total', prog: 0.64, progText: '64 / 100', xp: 220, rarity: 'rare', time: '23:12:04' },
      { title: 'MORNING RISE', sub: 'Start a workout before 9 AM', prog: 1.0, progText: 'CLEARED', xp: 80, rarity: 'common', done: true },
    ],
    WEEKLY: [
      { title: 'RELENTLESS', sub: 'Complete 3 workouts this week', prog: 0.66, progText: '2 / 3', xp: 600, rarity: 'epic', time: '3d 04:12:04' },
      { title: 'IRON TONNAGE', sub: 'Lift 10,000 kg total volume', prog: 0.44, progText: '4,400 / 10,000', xp: 450, rarity: 'rare', time: '3d 04:12:04' },
      { title: 'NO REST DAY', sub: 'Complete 2 beast mode sessions', prog: 0.5, progText: '1 / 2', xp: 900, rarity: 'epic', time: '3d 04:12:04', beast: true },
    ],
    MONTHLY: [
      { title: 'RANK ASCENSION', sub: 'Clear D-Rank requirements', prog: 0.78, progText: '7 / 9 trials', xp: 3500, rarity: 'legendary', time: '18d 04:12' },
      { title: 'SHADOW ARMY', sub: 'Complete 16 workouts', prog: 0.5, progText: '8 / 16', xp: 2000, rarity: 'epic', time: '18d 04:12' },
    ],
  };
  const missions = allMissions[filter];

  return (
    <div className={`ascend ${beast ? 'ascend--beast' : ''}`} style={{ paddingBottom: 110 }}>
      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <ScreenHeader
          tag="QUEST LOG // OPEN CONTRACTS"
          title="Missions"
          right={<div className="mono" style={{ fontSize: 10, color: beast ? '#ff3d54' : '#35e2ff' }}>6 ACTIVE</div>}
        />

        {/* Filter pills */}
        <div style={{ padding: '16px 16px 14px', display: 'flex', gap: 6 }}>
          {['DAILY', 'WEEKLY', 'MONTHLY'].map(f => (
            <div key={f} onClick={() => setFilter(f)}
              className="mono"
              style={{
                flex: 1,
                height: 34,
                borderRadius: 6,
                display: 'grid', placeItems: 'center',
                fontSize: 10, letterSpacing: '0.2em',
                cursor: 'pointer',
                border: `1px solid ${filter === f ? (beast ? 'rgba(255,61,84,0.5)' : 'rgba(139,92,255,0.5)') : 'rgba(140,160,255,0.12)'}`,
                background: filter === f ? (beast ? 'rgba(255,61,84,0.12)' : 'rgba(139,92,255,0.12)') : 'transparent',
                color: filter === f ? (beast ? '#ff7a29' : '#a78bff') : '#7a82a8',
              }}>
              {f}
            </div>
          ))}
        </div>

        {/* Active quest mission banner */}
        <div style={{ padding: '0 16px 14px' }}>
          <div className="eyebrow" style={{ marginBottom: 8, color: beast ? '#ff7a29' : '#a78bff' }}>▸ {filter} QUESTS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {missions.map((m, i) => <MissionCard key={i} m={m} beast={beast}/>)}
          </div>
        </div>

        {/* Total rewards summary */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="panel brackets" style={{ padding: 14, background: 'linear-gradient(90deg, rgba(139,92,255,0.08), rgba(53,226,255,0.06))' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>▸ CLEAR REWARDS</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              <div>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>TOTAL XP</div>
                <div className="display" style={{ fontSize: 18, fontWeight: 800, color: '#35e2ff' }}>+7,900</div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>BADGES</div>
                <div className="display" style={{ fontSize: 18, fontWeight: 800, color: '#ffb546' }}>×3</div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8' }}>RANK PROG</div>
                <div className="display" style={{ fontSize: 18, fontWeight: 800, color: '#a78bff' }}>+18%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TabBar active="missions" beast={beast} onChange={onTab}/>
    </div>
  );
}

function MissionCard({ m, beast }) {
  const color = { common: '#6f7ba1', uncommon: '#2df0c3', rare: '#3d8bff', epic: '#b576ff', legendary: '#ffb546' }[m.rarity];
  const done = m.done;
  return (
    <div className="panel brackets" style={{
      padding: 14,
      borderColor: done ? 'rgba(45,240,195,0.4)' : color + '55',
      opacity: done ? 0.7 : 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 6, border: `1px solid ${color}66`, background: `${color}15`, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          {done ? <Icon.check color="#2df0c3" size={18}/> : <Icon.scroll color={color} size={18}/>}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span className="mono" style={{ fontSize: 9, color, letterSpacing: '0.2em', textTransform: 'uppercase' }}>◆ {m.rarity}</span>
            {m.beast && <span className="chip chip--red" style={{ height: 14, fontSize: 8, padding: '0 5px' }}>BEAST</span>}
          </div>
          <div className="display" style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: '0.04em' }}>{m.title}</div>
          <div className="mono" style={{ fontSize: 10, color: '#7a82a8', marginTop: 2 }}>{m.sub}</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.15em' }}>REWARD</div>
          <div className="display" style={{ fontSize: 14, fontWeight: 800, color: beast ? '#ff7a29' : '#35e2ff' }}>+{m.xp}</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <PBar value={m.prog} variant={done ? '' : beast ? 'beast' : 'xp'}/>
        </div>
        <div className="mono" style={{ fontSize: 10, color: done ? '#2df0c3' : '#e9eaff', width: 92, textAlign: 'right' }}>
          {m.progText}
        </div>
      </div>
      {!done && m.time && (
        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
          <span className="mono" style={{ fontSize: 9, color: '#4a5175', letterSpacing: '0.15em' }}>◷ EXPIRES IN</span>
          <span className="mono" style={{ fontSize: 9, color: '#a78bff', letterSpacing: '0.15em' }}>{m.time}</span>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MissionsScreen });
