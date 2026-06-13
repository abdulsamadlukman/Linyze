import { fmt } from '../../utils/mathUtils'

/**
 * Shows the step-by-step matrix × vector multiplication.
 *
 *   A × v = T(v)
 *   Row 0: a₀₀·v₀ + a₀₁·v₁ + a₀₂·v₂ = result₀
 *   ...
 */
export default function TransformSteps({ matrix, vector, result, vectorLabel = 'v', color = '#F59E0B' }) {
  return (
    <div className="font-mono text-xs space-y-3">
      {/* Equation header */}
      <div className="text-[#64748B]">
        T(<span style={{ color }}>{vectorLabel}</span>) = A ·{' '}
        <span style={{ color }}>{vectorLabel}</span>
      </div>

      {/* Matrix × vector layout */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Matrix A */}
        <div className="border border-[#1E2A3A] rounded p-2 space-y-1">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.map((v, j) => (
                <span key={j} className="w-7 text-right text-slate-300 tabular-nums">
                  {fmt(v, 2)}
                </span>
              ))}
            </div>
          ))}
        </div>

        <span className="text-[#475569]">×</span>

        {/* Vector v */}
        <div className="border border-[#1E2A3A] rounded p-2 space-y-1">
          {vector.map((v, i) => (
            <div key={i} style={{ color }} className="w-8 text-right tabular-nums">
              {fmt(v, 2)}
            </div>
          ))}
        </div>

        <span className="text-[#475569]">=</span>

        {/* Result */}
        <div className="border border-[#1E2A3A] rounded p-2 space-y-1">
          {result.map((v, i) => (
            <div key={i} className="text-emerald-400 w-10 text-right tabular-nums">
              {fmt(v, 3)}
            </div>
          ))}
        </div>
      </div>

      {/* Row-by-row breakdown */}
      <div className="space-y-1 text-[10px] text-[#475569]">
        {matrix.map((row, i) => {
          const terms = row.map((a, j) => `${fmt(a,2)}·${fmt(vector[j],2)}`).join(' + ')
          return (
            <div key={i}>
              <span className="text-[#334155]">{terms}</span>
              <span className="text-[#475569]"> = </span>
              <span className="text-emerald-400">{fmt(result[i], 3)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
