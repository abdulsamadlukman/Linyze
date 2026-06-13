import { fmt } from '../../utils/mathUtils'

/**
 * Renders a 3×3 matrix in mathematical bracket notation.
 */
export default function MatrixDisplay({ matrix, highlight = null, label = 'A' }) {
  return (
    <div className="flex items-center gap-2 font-mono text-xs">
      {label && (
        <span className="text-[#64748B] text-sm">{label} =</span>
      )}
      <div className="flex items-stretch gap-0.5">
        {/* Left bracket */}
        <div className="flex flex-col justify-between text-[#334155] text-xl leading-none select-none">
          <span>⎡</span>
          <span>⎢</span>
          <span>⎣</span>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-0.5 py-0.5">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-3">
              {row.map((val, j) => (
                <span
                  key={j}
                  className={`w-8 text-right tabular-nums ${
                    highlight && highlight[i][j]
                      ? 'text-white'
                      : 'text-slate-200'
                  }`}
                >
                  {fmt(val, 2)}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Right bracket */}
        <div className="flex flex-col justify-between text-[#334155] text-xl leading-none select-none">
          <span>⎤</span>
          <span>⎥</span>
          <span>⎦</span>
        </div>
      </div>
    </div>
  )
}
