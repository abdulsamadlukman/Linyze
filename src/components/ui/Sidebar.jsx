import VectorForm from './VectorForm'
import { fmt, magnitude } from '../../utils/mathUtils'

function Switch({ checked, onChange, label }) {
  return (
    <label style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}>
      <div
        onClick={onChange}
        className="switch-track"
        style={{ background: checked ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)' }}
      >
        <div
          className="switch-thumb"
          style={{
            background: checked ? '#fff' : 'rgba(255,255,255,0.35)',
            transform: checked ? 'translateX(16px)' : 'translateX(0)',
          }}
        />
      </div>
      <span style={{ fontSize:13, color:'var(--text-2)' }}>{label}</span>
    </label>
  )
}

export default function Sidebar({
  vectors, onAddVector, onRemoveVector,
  showBasis, onToggleBasis, showGrid, onToggleGrid,
  getColorForIndex, selectedVector, onSelectVector,
}) {
  return (
    <aside style={{
      width: 260,
      height: '100vh',
      background: 'var(--surface-1)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          {/* <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))',
            border: '1px solid rgba(255,255,255,0.12)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize: 13, fontWeight: 700, color: '#fff',
          }}>L</div> */}
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:'#fff', letterSpacing:'-0.3px' }}>Linyze</div>
            <div style={{ fontSize:10, color:'var(--text-3)', fontFamily:'JetBrains Mono, monospace' }}>
              Linear Algebra Visualizer
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{ flex:1, overflowY:'auto', padding:'16px 16px' }}>

        {/* Add Vector */}
        <div style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom:12 }}>Add Vector</div>
          <VectorForm onAdd={onAddVector} />
        </div>

        {/* Vector list */}
        {vectors.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div className="label" style={{ marginBottom:12 }}>
              Vectors ({vectors.length})
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {vectors.map((v, i) => {
                const color = getColorForIndex(i)
                const mag = magnitude(v.coords)
                const selected = selectedVector === v.id
                return (
                  <div
                    key={v.id}
                    onClick={() => onSelectVector(selected ? null : v.id)}
                    style={{
                      display:'flex', alignItems:'center', gap:10,
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: selected ? 'var(--surface-3)' : 'var(--surface-2)',
                      border: `1px solid ${selected ? 'rgba(255,255,255,0.12)' : 'var(--border)'}`,
                      cursor:'pointer',
                      transition:'all 0.15s',
                      position:'relative',
                      overflow:'hidden',
                    }}
                  >
                    {/* Color bar */}
                    <div style={{
                      position:'absolute', left:0, top:0, bottom:0,
                      width: 3, background: color, borderRadius:'12px 0 0 12px',
                    }}/>
                    <div style={{ paddingLeft:4, flex:1, minWidth:0 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <span style={{ fontSize:13, fontWeight:500, color, fontFamily:'JetBrains Mono,monospace' }}>
                          {v.label}
                        </span>
                        <button
                          onClick={e => { e.stopPropagation(); onRemoveVector(v.id) }}
                          style={{
                            background:'none', border:'none', color:'var(--text-3)',
                            cursor:'pointer', fontSize:14, lineHeight:1, padding:2,
                            transition:'color 0.15s',
                          }}
                          onMouseEnter={e => e.target.style.color='#ef4444'}
                          onMouseLeave={e => e.target.style.color='var(--text-3)'}
                        >×</button>
                      </div>
                      <div style={{ fontSize:11, color:'var(--text-2)', fontFamily:'JetBrains Mono,monospace', marginTop:2 }}>
                        ({fmt(v.coords[0])}, {fmt(v.coords[1])}, {fmt(v.coords[2])})
                      </div>
                      <div style={{ fontSize:10, color:'var(--text-3)', fontFamily:'JetBrains Mono,monospace', marginTop:1 }}>
                        |{v.label}| = {fmt(mag, 3)}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Display options */}
        <div style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom:14 }}>Display</div>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <Switch checked={showBasis} onChange={onToggleBasis} label="Basis vectors" />
            <Switch checked={showGrid} onChange={onToggleGrid} label="Floor grid" />
          </div>
        </div>

        {/* Axis legend */}
        <div>
          <div className="label" style={{ marginBottom:10 }}>Axes</div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {[['X', '#F87171'], ['Y', '#4ADE80'], ['Z', '#60A5FA']].map(([ax, col]) => (
              <div key={ax} style={{ display:'flex', alignItems:'center', gap:8 }}>
                <div style={{ width:12, height:3, borderRadius:2, background:col }} />
                <span style={{ fontSize:11, color:'var(--text-2)', fontFamily:'JetBrains Mono,monospace' }}>
                  {ax}-axis
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
