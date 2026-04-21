/* global React, Icon, Chip, PBar, TabBar, ScreenHeader */

function WorkoutScreen({ beast = false, onTab, onComplete }) {
  const exercises = [
    { id: 1, name: 'BARBELL BENCH PRESS', sets: '4×8', rest: '90s', xp: 120, state: 'done', rarity: 'rare' },
    { id: 2, name: 'INCLINE DUMBBELL PRESS', sets: '4×10', rest: '75s', xp: 100, state: 'done', rarity: 'uncommon' },
    { id: 3, name: 'WEIGHTED DIPS', sets: '3×12', rest: '60s', xp: 110, state: 'active', rarity: 'epic' },
    { id: 4, name: 'OVERHEAD PRESS', sets: '4×8', rest: '90s', xp: 100, state: 'locked', rarity: 'rare' },
    { id: 5, name: 'LATERAL RAISES', sets: '3×15', rest: '45s', xp: 70, state: 'locked', rarity: 'common' },
    { id: 6, name: 'TRICEP ROPE EXTENSION', sets: '3×12', rest: '45s', xp: 70, state: 'locked', rarity: 'common' },
  ];
  return (
    <div className={`ascend ${beast ? 'ascend--beast' : ''}`} style={{ paddingBottom: 110 }}>
      <div className="noscroll" style={{ height: '100%', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <ScreenHeader
          tag="QUEST LINE // ACTIVE — UPPER / PUSH"
          title="Shadow Trial"
          right={<div className="mono" style={{ fontSize: 10, color: beast ? '#ff3d54' : '#35e2ff' }}>◉ IN PROGRESS</div>}
        />

        {/* Quest progress summary */}
        <div style={{ padding: '16px 16px 12px' }}>
          <div className="panel panel--hot brackets" style={beast ? { borderColor: 'rgba(255,61,84,0.6)' } : {}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.15em' }}>STAGE CLEARED</div>
                <div className="display" style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginTop: 2 }}>
                  <span style={{ color: beast ? '#ff7a29' : '#35e2ff' }}>2</span>
                  <span style={{ color: '#4a5175' }}> / 6</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.15em' }}>XP EARNED</div>
                <div className="display" style={{ fontSize: 22, fontWeight: 800, color: beast ? '#ff3d54' : '#a78bff', marginTop: 2 }}>+220</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.15em' }}>ELAPSED</div>
                <div className="display" style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginTop: 2 }}>18:42</div>
              </div>
            </div>
            <PBar value={0.33} variant={beast ? 'beast' : 'xp'} thick segments/>
          </div>
        </div>

        {/* Exercise list */}
        <div style={{ padding: '0 16px' }}>
          <div className="eyebrow" style={{ marginBottom: 10, color: beast ? '#ff7a29' : '#a78bff' }}>▸ OBJECTIVES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {exercises.map((ex, i) => (
              <ExerciseCard key={ex.id} ex={ex} index={i + 1} beast={beast} onComplete={onComplete}/>
            ))}
          </div>
        </div>

        <div style={{ padding: '14px 16px 0', display: 'flex', gap: 8 }}>
          <button className="btn btn--ghost" style={{ flex: 1 }}><Icon.rest size={14}/> PAUSE</button>
          <button className="btn" style={{ flex: 1 }} onClick={onComplete}>COMPLETE QUEST</button>
        </div>
      </div>

      <TabBar active="workout" beast={beast} onChange={onTab}/>
    </div>
  );
}

function ExerciseCard({ ex, index, beast, onComplete }) {
  const rarityColor = {
    common: '#6f7ba1', uncommon: '#2df0c3', rare: '#3d8bff', epic: '#b576ff', legendary: '#ffb546',
  }[ex.rarity];

  const locked = ex.state === 'locked';
  const done = ex.state === 'done';
  const active = ex.state === 'active';

  return (
    <div className="panel brackets" style={{
      padding: 12,
      opacity: locked ? 0.55 : 1,
      borderColor: active ? (beast ? 'rgba(255,61,84,0.5)' : 'rgba(139,92,255,0.5)') : undefined,
      boxShadow: active ? (beast ? '0 0 24px rgba(255,61,84,0.3)' : '0 0 24px rgba(139,92,255,0.3)') : undefined,
    }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {/* Stage index diamond */}
        <div style={{
          width: 44, height: 44, position: 'relative', flexShrink: 0,
          display: 'grid', placeItems: 'center',
        }}>
          <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute' }}>
            <path d="M22 2 42 22 22 42 2 22 Z" fill="none" stroke={done ? '#2df0c3' : active ? (beast ? '#ff3d54' : '#a78bff') : '#4a5175'} strokeWidth="1.5"/>
            {active && <path d="M22 2 42 22 22 42 2 22 Z" fill={beast ? 'rgba(255,61,84,0.15)' : 'rgba(139,92,255,0.15)'}/>}
          </svg>
          {done ? <Icon.check color="#2df0c3" size={18}/> :
           locked ? <Icon.lock color="#4a5175" size={14}/> :
           <span className="display" style={{ fontSize: 14, fontWeight: 800, color: beast ? '#ff3d54' : '#a78bff' }}>{String(index).padStart(2, '0')}</span>}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
            <span className="mono" style={{ fontSize: 9, color: rarityColor, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              ◆ {ex.rarity}
            </span>
            {active && <span className="chip chip--cyan" style={{ height: 14, fontSize: 8, padding: '0 5px' }}>ACTIVE</span>}
            {done && <span className="chip chip--teal" style={{ height: 14, fontSize: 8, padding: '0 5px' }}>CLEARED</span>}
          </div>
          <div className="display" style={{ fontSize: 13, fontWeight: 700, color: locked ? '#7a82a8' : '#fff', letterSpacing: '0.04em', marginBottom: 4 }}>
            {ex.name}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <span className="mono" style={{ fontSize: 10, color: '#b9bddc' }}>{ex.sets}</span>
            <span className="mono" style={{ fontSize: 10, color: '#4a5175' }}>·</span>
            <span className="mono" style={{ fontSize: 10, color: '#b9bddc' }}>REST {ex.rest}</span>
            <span className="mono" style={{ fontSize: 10, color: '#4a5175' }}>·</span>
            <span className="mono" style={{ fontSize: 10, color: beast ? '#ff7a29' : '#35e2ff' }}>+{ex.xp} XP</span>
          </div>
        </div>

        {active && (
          <button className="btn btn--sm" style={{ height: 34, padding: '0 10px' }} onClick={onComplete}>
            <Icon.play size={11}/> LOG
          </button>
        )}
      </div>

      {active && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed rgba(140,160,255,0.12)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {[1, 2, 3].map(n => (
              <div key={n} className="mono" style={{
                padding: '6px 8px', borderRadius: 4,
                background: n === 2 ? (beast ? 'rgba(255,61,84,0.15)' : 'rgba(139,92,255,0.15)') : 'rgba(140,160,255,0.04)',
                border: `1px solid ${n === 2 ? (beast ? 'rgba(255,61,84,0.4)' : 'rgba(139,92,255,0.4)') : 'rgba(140,160,255,0.1)'}`,
                fontSize: 10, color: '#e9eaff', display: 'flex', justifyContent: 'space-between',
              }}>
                <span style={{ color: '#7a82a8' }}>SET {n}</span>
                <span>{n === 1 ? '12 × 145' : n === 2 ? '— × —' : '—'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { WorkoutScreen });
