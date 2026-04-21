/* global React, Icon, Chip, PBar */

function DesignSystemCard({ beast = false }) {
  const colors = [
    { name: 'BG/0', hex: '#07070d' },
    { name: 'BG/1', hex: '#0b0b14' },
    { name: 'BG/2', hex: '#10101c' },
    { name: 'INK/0', hex: '#e9eaff' },
    { name: 'INK/1', hex: '#b9bddc' },
    { name: 'INK/2', hex: '#7a82a8' },
  ];
  const accents = [
    { name: 'VIOLET', hex: '#8b5cff' },
    { name: 'BLUE', hex: '#3d8bff' },
    { name: 'CYAN', hex: '#35e2ff' },
    { name: 'TEAL', hex: '#2df0c3' },
    { name: 'B-RED', hex: '#ff3d54' },
    { name: 'B-ORN', hex: '#ff7a29' },
  ];
  const rarities = [
    { name: 'COMMON', hex: '#6f7ba1' },
    { name: 'UNCOMMON', hex: '#2df0c3' },
    { name: 'RARE', hex: '#3d8bff' },
    { name: 'EPIC', hex: '#b576ff' },
    { name: 'LEGENDARY', hex: '#ffb546' },
  ];
  return (
    <div className="ascend noscroll" style={{ width: '100%', height: '100%', overflowY: 'auto', padding: 24 }}>
      <div className="mono" style={{ fontSize: 10, color: '#4a5175', letterSpacing: '0.3em' }}>◆ SYSTEM SPEC v1.0</div>
      <div className="display" style={{ fontSize: 36, fontWeight: 900, color: '#fff', letterSpacing: '0.06em', marginTop: 4, marginBottom: 4 }}>ASCEND</div>
      <div className="mono" style={{ fontSize: 11, color: '#a78bff', letterSpacing: '0.15em', marginBottom: 20 }}>HUNTER FITNESS SYSTEM · DESIGN LANGUAGE</div>

      {/* Type */}
      <Section title="TYPOGRAPHY">
        <div className="panel" style={{ padding: 18 }}>
          <Row label="DISPLAY · Orbitron">
            <div className="display" style={{ fontSize: 32, fontWeight: 900, letterSpacing: '0.06em' }}>LEVEL 12</div>
            <div className="display" style={{ fontSize: 14, fontWeight: 700, color: '#a78bff', letterSpacing: '0.2em', marginTop: 6 }}>SHADOW TRIAL</div>
          </Row>
          <Row label="MONO · JetBrains">
            <div className="mono" style={{ fontSize: 14, color: '#35e2ff', letterSpacing: '0.1em' }}>7,440 / 12,000 XP</div>
            <div className="mono" style={{ fontSize: 10, color: '#7a82a8', letterSpacing: '0.2em', marginTop: 6, textTransform: 'uppercase' }}>SYS // ONLINE</div>
          </Row>
          <Row label="BODY · Inter" last>
            <div style={{ fontSize: 14, color: '#e9eaff', lineHeight: 1.5 }}>The weight you lift today was impossible yesterday.</div>
          </Row>
        </div>
      </Section>

      {/* Base palette */}
      <Section title="BASE PALETTE">
        <div className="panel" style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {colors.map(c => <Swatch key={c.name} {...c}/>)}
          </div>
        </div>
      </Section>

      {/* Accent palette */}
      <Section title="ACCENT SPECTRUM">
        <div className="panel" style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {accents.map(c => <Swatch key={c.name} {...c} glow/>)}
          </div>
        </div>
      </Section>

      {/* Rarity */}
      <Section title="RARITY TIERS">
        <div className="panel" style={{ padding: 16 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {rarities.map(r => (
              <div key={r.name} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{
                  height: 50, borderRadius: 4, marginBottom: 6,
                  border: `1px solid ${r.hex}66`, background: `${r.hex}18`,
                  display: 'grid', placeItems: 'center',
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={r.hex} strokeWidth="1.8"><path d="m12 2 10 10-10 10L2 12 12 2Z"/></svg>
                </div>
                <div className="mono" style={{ fontSize: 8, color: r.hex, letterSpacing: '0.15em' }}>{r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section title="BUTTONS">
        <div className="panel" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn"><Icon.play size={14}/> ENGAGE · PRIMARY</button>
          <button className="btn btn--beast"><Icon.flame size={14}/> UNLEASH · BEAST</button>
          <button className="btn btn--ghost">CANCEL · GHOST</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--sm" style={{ flex: 1 }}>SM PRIMARY</button>
            <button className="btn btn--ghost btn--sm" style={{ flex: 1 }}>SM GHOST</button>
          </div>
        </div>
      </Section>

      {/* Chips */}
      <Section title="CHIPS & CHROME">
        <div className="panel" style={{ padding: 16, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <Chip>DEFAULT</Chip>
          <Chip tone="violet">VIOLET</Chip>
          <Chip tone="cyan">CYAN</Chip>
          <Chip tone="teal">TEAL</Chip>
          <Chip tone="red">BEAST</Chip>
          <Chip tone="gold">LEGENDARY</Chip>
        </div>
      </Section>

      {/* Progress bars */}
      <Section title="XP / PROGRESS">
        <div className="panel" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em', marginBottom: 4 }}>XP · THIN</div>
            <PBar value={0.62} variant="xp"/>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em', marginBottom: 4 }}>XP · THICK · SEGMENTED</div>
            <PBar value={0.62} variant="xp" thick segments/>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em', marginBottom: 4 }}>BEAST · ENERGY</div>
            <PBar value={0.84} variant="beast" thick/>
          </div>
        </div>
      </Section>

      {/* Cards */}
      <Section title="PANELS" last>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="panel brackets" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 9, color: '#a78bff', letterSpacing: '0.2em' }}>◆ DEFAULT</div>
            <div className="display" style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginTop: 6 }}>Panel card</div>
          </div>
          <div className="panel panel--hot brackets" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 9, color: '#a78bff', letterSpacing: '0.2em' }}>◆ HOT</div>
            <div className="display" style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginTop: 6 }}>Featured</div>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : 20 }}>
      <div className="eyebrow" style={{ marginBottom: 8, color: '#a78bff' }}>▸ {title}</div>
      {children}
    </div>
  );
}

function Row({ label, children, last }) {
  return (
    <div style={{ paddingBottom: last ? 0 : 14, marginBottom: last ? 0 : 14, borderBottom: last ? 'none' : '1px dashed rgba(140,160,255,0.12)' }}>
      <div className="mono" style={{ fontSize: 9, color: '#7a82a8', letterSpacing: '0.2em', marginBottom: 8 }}>{label}</div>
      {children}
    </div>
  );
}

function Swatch({ name, hex, glow }) {
  return (
    <div>
      <div style={{
        height: 54, borderRadius: 4, background: hex,
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: glow ? `0 0 16px ${hex}50` : 'none',
        marginBottom: 4,
      }}/>
      <div className="mono" style={{ fontSize: 8, color: '#e9eaff', letterSpacing: '0.1em' }}>{name}</div>
      <div className="mono" style={{ fontSize: 8, color: '#4a5175', letterSpacing: '0.1em' }}>{hex}</div>
    </div>
  );
}

Object.assign(window, { DesignSystemCard });
