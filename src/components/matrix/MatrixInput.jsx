export default function MatrixInput({ matrix, onChange }) {
  const handleCell = (i, j, raw) => {
    const val = parseFloat(raw)
    const next = matrix.map(row => [...row])
    next[i][j] = isNaN(val) ? 0 : val
    onChange(next)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
      {matrix.map((row, i) => (
        <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:5 }}>
          {row.map((val, j) => (
            <input
              key={j}
              type="number"
              step="any"
              value={Number.isInteger(val) ? val : parseFloat(val.toFixed(3))}
              onChange={e => handleCell(i, j, e.target.value)}
              className="field"
              style={{ padding:'8px 2px' }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
