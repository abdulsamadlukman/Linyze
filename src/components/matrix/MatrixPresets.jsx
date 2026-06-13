import { PRESETS } from '../../utils/presets'

const CATS = [
  { key:'basic',      label:'Basic'     },
  { key:'scale',      label:'Scale'     },
  { key:'rotation',   label:'Rotation'  },
  { key:'reflection', label:'Reflect'   },
  { key:'shear',      label:'Shear'     },
]

export default function MatrixPresets({ onSelect, activeKey }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
      {CATS.map(({ key, label }) => {
        const group = PRESETS.filter(p => p.category === key)
        return (
          <div key={key}>
            <div className="label" style={{ marginBottom:7 }}>{label}</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
              {group.map(p => (
                <button
                  key={p.key}
                  onClick={() => onSelect(p)}
                  title={p.description}
                  className={`chip ${activeKey === p.key ? 'active' : ''}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
