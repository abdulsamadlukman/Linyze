import { useState } from 'react'
import MatrixInput from '../matrix/MatrixInput'
import MatrixPresets from '../matrix/MatrixPresets'
import TransformSteps from '../transforms/TransformSteps'
import { magnitude, unitVector, fmt } from '../../utils/mathUtils'
import { IDENTITY_MATRIX } from '../../utils/presets'

function InfoRow({ label, value, mono=true }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:8, padding:'5px 0' }}>
      <span style={{ fontSize:11, color:'var(--text-3)', flexShrink:0 }}>{label}</span>
      <span style={{
        fontSize:11, color:'var(--text-1)',
        fontFamily: mono ? 'JetBrains Mono,monospace' : 'inherit',
        textAlign:'right', wordBreak:'break-all',
      }}>{value}</span>
    </div>
  )
}

export default function InfoPanel({ vectors, matrix, onMatrixChange, getColorForIndex, selectedVector }) {
  const [activePreset, setActivePreset] = useState('identity')
  const [showSteps, setShowSteps] = useState(false)

  const handlePreset = (p) => {
    setActivePreset(p.key)
    onMatrixChange(p.matrix.map(r => [...r]))
  }

  const fv = vectors.find(v => v.id === selectedVector) || vectors[0] || null
  const fi = vectors.findIndex(v => v.id === (selectedVector || vectors[0]?.id))

  return (
    <aside style={{
      width: 288,
      height:'100vh',
      background:'var(--surface-1)',
      borderLeft:'1px solid var(--border)',
      display:'flex', flexDirection:'column',
      flexShrink:0, overflow:'hidden',
    }}>
      <div style={{ flex:1, overflowY:'auto', padding:'20px 16px', display:'flex', flexDirection:'column', gap:20 }}>

        {/* Matrix section */}
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <div className="label">Transformation Matrix A</div>
            <button
              onClick={() => onMatrixChange(IDENTITY_MATRIX.map(r=>[...r]))}
              style={{
                background:'none', border:'none', fontSize:10,
                color:'var(--text-3)', cursor:'pointer',
                fontFamily:'JetBrains Mono,monospace',
                padding:'2px 6px', borderRadius:6,
                transition:'color 0.15s',
              }}
              onMouseEnter={e=>e.target.style.color='var(--text-1)'}
              onMouseLeave={e=>e.target.style.color='var(--text-3)'}
            >Reset</button>
          </div>
          <MatrixInput matrix={matrix} onChange={onMatrixChange} />
        </div>

        {/* Presets */}
        <div>
          <div className="label" style={{ marginBottom:12 }}>Presets</div>
          <MatrixPresets onSelect={handlePreset} activeKey={activePreset} />
        </div>

        {/* Divider */}
        <div style={{ height:1, background:'var(--border)' }} />

        {/* Vector info */}
        {fv ? (
          <div>
            <div className="label" style={{ marginBottom:12 }}>Vector Info</div>

            {/* Original */}
            <div className="card" style={{ marginBottom:8 }}>
              <div style={{
                fontSize:13, fontWeight:600, marginBottom:8,
                color: getColorForIndex(fi),
                fontFamily:'JetBrains Mono,monospace',
              }}>{fv.label}</div>
              <InfoRow label="Coordinates" value={`(${fv.coords.map(v=>fmt(v)).join(', ')})`} />
              <InfoRow label="Magnitude" value={fmt(magnitude(fv.coords),4)} />
              <InfoRow label="Unit vector" value={`(${unitVector(fv.coords).map(v=>fmt(v,3)).join(', ')})`} />
            </div>

            {/* Transformed */}
            <div className="card" style={{ marginBottom:8 }}>
              <div style={{ fontSize:13, fontWeight:600, marginBottom:8, color:'rgba(52,211,153,0.9)', fontFamily:'JetBrains Mono,monospace' }}>
                T({fv.label})
              </div>
              <InfoRow label="Coordinates" value={`(${fv.transformedCoords.map(v=>fmt(v)).join(', ')})`} />
              <InfoRow label="Magnitude" value={fmt(magnitude(fv.transformedCoords),4)} />
            </div>

            {/* Steps toggle */}
            <button
              onClick={() => setShowSteps(s => !s)}
              style={{
                width:'100%', padding:'9px 12px',
                borderRadius:12,
                background: showSteps ? 'rgba(255,255,255,0.06)' : 'transparent',
                border:'1px solid var(--border-md)',
                color:'var(--text-2)', fontSize:12, cursor:'pointer',
                display:'flex', alignItems:'center', gap:6,
                transition:'all 0.15s', outline:'none',
                fontFamily:'JetBrains Mono,monospace',
              }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.06)'}
              onMouseLeave={e=>e.currentTarget.style.background=showSteps?'rgba(255,255,255,0.06)':'transparent'}
            >
              <span>{showSteps ? '▾' : '▸'}</span>
              <span>Calculation steps</span>
            </button>

            {showSteps && (
              <div className="card" style={{ marginTop:8 }}>
                <TransformSteps
                  matrix={matrix}
                  vector={fv.coords}
                  result={fv.transformedCoords}
                  vectorLabel={fv.label}
                  color={getColorForIndex(fi)}
                />
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign:'center', padding:'24px 0', color:'var(--text-3)', fontSize:13 }}>
            Add a vector to see info
          </div>
        )}

        {/* All vectors mini list */}
        {vectors.length > 1 && (
          <div>
            <div className="label" style={{ marginBottom:10 }}>All Transformations</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {vectors.map((v,i) => (
                <div key={v.id} style={{ display:'flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'JetBrains Mono,monospace' }}>
                  <div style={{ width:6, height:6, borderRadius:'50%', background:getColorForIndex(i), flexShrink:0 }}/>
                  <span style={{ color:getColorForIndex(i) }}>{v.label}</span>
                  <span style={{ color:'var(--text-3)' }}>→</span>
                  <span style={{ color:'rgba(52,211,153,0.8)', fontSize:10 }}>
                    ({v.transformedCoords.map(x=>fmt(x)).join(', ')})
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
