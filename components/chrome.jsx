/* global React, Icon, Chip, PBar, StatSeg, LevelRing */

function TabBar({ active = 'home', beast = false, onChange = () => {} }) {
  const tabs = [
    { id: 'home', label: 'SYSTEM', icon: Icon.home },
    { id: 'workout', label: 'TRAIN', icon: Icon.dumbbell },
    { id: 'beast', label: 'BEAST', icon: Icon.beast },
    { id: 'missions', label: 'QUESTS', icon: Icon.scroll },
    { id: 'profile', label: 'HUNTER', icon: Icon.user },
  ];
  const activeColor = beast ? '#ff3d54' : '#35e2ff';
  return (
    <div className="tabbar" style={beast ? { borderColor: 'rgba(255,61,84,0.4)', boxShadow: '0 10px 40px rgba(0,0,0,0.5), 0 0 30px rgba(255,61,84,0.2)' } : {}}>
      {tabs.map(t => (
        <div key={t.id} className={`tabbar__item ${t.id === active ? 'tabbar__item--active' : ''}`}
          onClick={() => onChange(t.id)}
          style={t.id === active ? { color: activeColor } : {}}>
          {React.createElement(t.icon, { size: 20, color: t.id === active ? activeColor : '#4a5175' })}
          <span>{t.label}</span>
        </div>
      ))}
    </div>
  );
}

// Screen chrome — the sci-fi header every screen has
function ScreenHeader({ tag, title, right }) {
  return (
    <div style={{ padding: '54px 16px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: '0.25em', color: '#4a5175' }}>
          ◆ {tag}
        </div>
        {right}
      </div>
      <div className="display" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {title}
      </div>
    </div>
  );
}

// System notification popup style
function SystemPing({ children, style }) {
  return (
    <div className="panel brackets" style={{
      background: 'rgba(10, 12, 24, 0.92)',
      borderColor: 'rgba(139, 92, 255, 0.4)',
      padding: '10px 14px',
      display: 'flex', alignItems: 'center', gap: 10,
      ...style,
    }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#8b5cff', boxShadow: '0 0 10px #8b5cff' }}/>
      <div className="mono" style={{ fontSize: 10, color: '#a78bff', letterSpacing: '0.15em' }}>{children}</div>
    </div>
  );
}

Object.assign(window, { TabBar, ScreenHeader, SystemPing });
