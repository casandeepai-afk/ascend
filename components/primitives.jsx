/* global React */
// Shared UI primitives for ASCEND

const Icon = {
  flame: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.5 0 2.5-1 2.5-2.5 0-2.5-2.5-3-2.5-5 0 1.5-1 2-1.5 3S8.5 13.5 8.5 14.5ZM12 2c1 3-1 4-2 5.5-1 1.4-2 3-2 5a6 6 0 1 0 12 0c0-3-2-5-3-6.5-1-1.5-1.5-2.5-1-4-1.5.5-3 2-4 0Z"/>
    </svg>
  ),
  bolt: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"/>
    </svg>
  ),
  shield: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2 4 5v7c0 5 3.5 8 8 10 4.5-2 8-5 8-10V5l-8-3Z"/>
    </svg>
  ),
  sword: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m14.5 17.5 4-4L22 2l-11.5 3.5-4 4M5 14l5 5M2 22l4-1 1-4-4 1-1 4Z"/>
    </svg>
  ),
  heart: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>
    </svg>
  ),
  target: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  eye: (p = {}) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  home: (p = {}) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 10 9-7 9 7v11a2 2 0 0 1-2 2h-4v-8H9v8H5a2 2 0 0 1-2-2V10Z"/>
    </svg>
  ),
  dumbbell: (p = {}) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>
    </svg>
  ),
  scroll: (p = {}) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h10a2 2 0 0 1 2 2v4H8M8 2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M8 2v16M6 18V8H4v10a2 2 0 0 0 2 2"/>
    </svg>
  ),
  user: (p = {}) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>
    </svg>
  ),
  beast: (p = {}) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9c0-2 2-3 3-3 1-2 3-3 5-3s4 1 5 3c1 0 3 1 3 3s-1 3-2 4l-1 7h-3l-1-3h-2l-1 3H7l-1-7c-1-1-2-2-2-4Z"/>
      <circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/>
    </svg>
  ),
  chevron: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  ),
  lock: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  check: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-11"/>
    </svg>
  ),
  diamond: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 2 10 10-10 10L2 12 12 2Z"/>
    </svg>
  ),
  plus: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
  ),
  play: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill={p.color || 'currentColor'}><path d="M6 4v16l14-8z"/></svg>
  ),
  rest: (p = {}) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke={p.color || 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  ),
};

function Chip({ children, tone = '', style }) {
  const cls = tone ? `chip chip--${tone}` : 'chip';
  return <span className={cls} style={style}>{children}</span>;
}

function PBar({ value = 0.5, max = 100, variant = '', thick = false, segments = false, showValue = false, style }) {
  const pct = typeof value === 'number' && value <= 1 ? value * 100 : (value / max) * 100;
  return (
    <div className={`pbar ${thick ? 'pbar--thick' : ''}`} style={style}>
      <div className={`pbar__fill ${variant ? 'pbar__fill--' + variant : ''}`} style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}/>
      {segments && <div className="pbar__segments"/>}
    </div>
  );
}

function StatSeg({ value = 5, max = 10, color }) {
  return (
    <div className="stat-seg">
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} className={`stat-seg__cell ${i < value ? 'stat-seg__cell--on' : ''}`} style={i < value && color ? { background: color, boxShadow: `0 0 6px ${color}` } : {}}/>
      ))}
    </div>
  );
}

function LevelRing({ level = 12, xp = 0.62, size = 180, beast = false }) {
  const r = size / 2 - 10;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - xp);
  const c1 = beast ? '#ff3d54' : '#8b5cff';
  const c2 = beast ? '#ff7a29' : '#35e2ff';
  return (
    <div className="ring-pulse" style={{ width: size, height: size, position: 'relative', display: 'grid', placeItems: 'center' }}>
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={`ring-${beast ? 'b' : 'n'}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1}/><stop offset="100%" stopColor={c2}/>
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(140,160,255,0.08)" strokeWidth="3"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={`url(#ring-${beast ? 'b' : 'n'})`} strokeWidth="4" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={off} style={{ filter: `drop-shadow(0 0 6px ${c1})` }}/>
        {/* tick marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const ang = (i / 60) * 2 * Math.PI;
          const x1 = size/2 + (r - 14) * Math.cos(ang);
          const y1 = size/2 + (r - 14) * Math.sin(ang);
          const x2 = size/2 + (r - 18) * Math.cos(ang);
          const y2 = size/2 + (r - 18) * Math.sin(ang);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i % 5 === 0 ? c2 : 'rgba(140,160,255,0.15)'} strokeWidth={i % 5 === 0 ? 1.4 : 0.8}/>;
        })}
      </svg>
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <div className="eyebrow" style={{ color: beast ? '#ff7a29' : '#a78bff', marginBottom: 2 }}>HUNTER LV</div>
        <div className="display glow-text" style={{ fontSize: 56, fontWeight: 900, lineHeight: 1, color: '#fff' }}>{level}</div>
        <div className="mono" style={{ fontSize: 10, color: '#7a82a8', marginTop: 4, letterSpacing: '0.1em' }}>
          {Math.round(xp * 100)}% → LV{level + 1}
        </div>
      </div>
    </div>
  );
}

// Generic placeholder image pattern
function Placeholder({ label, h = 140, hue = 260 }) {
  return (
    <div style={{
      height: h, borderRadius: 8, position: 'relative', overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, hsla(${hue},70%,50%,0.06) 0 8px, hsla(${hue},70%,50%,0.02) 8px 16px)`,
      border: '1px solid rgba(140,160,255,0.1)',
      display: 'grid', placeItems: 'center',
    }}>
      <span className="mono" style={{ fontSize: 10, color: '#7a82a8', letterSpacing: '0.15em' }}>{label}</span>
    </div>
  );
}

Object.assign(window, { Icon, Chip, PBar, StatSeg, LevelRing, Placeholder });
