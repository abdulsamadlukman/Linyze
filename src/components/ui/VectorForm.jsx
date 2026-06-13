import { useState } from 'react'

export default function VectorForm({ onAdd }) {
  const [vals, setVals] = useState(['1', '0', '0'])
  const [error, setError] = useState('')

  const handleAdd = () => {
    const coords = vals.map(v => parseFloat(v))
    if (coords.some(isNaN)) { setError('Enter valid numbers'); return }
    if (coords.every(v => v === 0)) { setError('Cannot add zero vector'); return }
    setError('')
    onAdd(coords)
    setVals(['1', '0', '0'])
  }

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:6, marginBottom:8 }}>
        {['x', 'y', 'z'].map((ax, i) => (
          <div key={ax}>
            <div style={{
              fontSize:10, textAlign:'center', marginBottom:4,
              color:'var(--text-3)', fontFamily:'JetBrains Mono,monospace', fontWeight:500
            }}>{ax}</div>
            <input
              type="number"
              step="any"
              value={vals[i]}
              onChange={e => setVals(v => { const n=[...v]; n[i]=e.target.value; return n })}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              className="field"
            />
          </div>
        ))}
      </div>
      {error && (
        <p style={{ fontSize:11, color:'#f87171', marginBottom:8, fontFamily:'JetBrains Mono,monospace' }}>
          {error}
        </p>
      )}
      <button
        onClick={handleAdd}
        style={{
          width:'100%', padding:'9px', borderRadius:12,
          background:'rgba(255,255,255,0.06)',
          border:'1px solid rgba(255,255,255,0.1)',
          color:'rgba(255,255,255,0.8)', fontSize:13, fontWeight:500,
          cursor:'pointer', transition:'all 0.15s', outline:'none',
        }}
        onMouseEnter={e => { e.target.style.background='rgba(255,255,255,0.1)'; e.target.style.color='#fff' }}
        onMouseLeave={e => { e.target.style.background='rgba(255,255,255,0.06)'; e.target.style.color='rgba(255,255,255,0.8)' }}
      >
        + Add Vector
      </button>
    </div>
  )
}
