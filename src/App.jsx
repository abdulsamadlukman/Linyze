import { useState, useCallback, useEffect } from 'react'
import SceneCanvas from './components/scene/SceneCanvas'
import Sidebar from './components/ui/Sidebar'
import InfoPanel from './components/ui/InfoPanel'
import Onboarding, { useOnboarding } from './components/ui/Onboarding'
import { matVecMultiply } from './utils/mathUtils'
import { IDENTITY_MATRIX } from './utils/presets'
import { getVectorColor } from './utils/colorMap'

const DEMO_VECTORS = [{ id: 1, coords: [2, 1, 1], label: 'v₁' }]
const SUBSCRIPTS = ['₁','₂','₃','₄','₅','₆','₇','₈']

export default function App() {
  const [vectors, setVectors] = useState(DEMO_VECTORS)
  const [matrix, setMatrix] = useState(IDENTITY_MATRIX.map(r => [...r]))
  const [showBasis, setShowBasis] = useState(true)
  const [showGrid, setShowGrid] = useState(true)
  const [showTransformed, setShowTransformed] = useState(false)
  const [selectedVector, setSelectedVector] = useState(1)
  const [animPlaying, setAnimPlaying] = useState(false)
  const [animProgress, setAnimProgress] = useState(0)
  const [animSpeed, setAnimSpeed] = useState(0.6)

  const { active: tourActive, close: closeTour, restart: restartTour } = useOnboarding()

  const enrichedVectors = vectors.map(v => ({
    ...v,
    transformedCoords: matVecMultiply(matrix, v.coords),
  }))

  const addVector = useCallback((coords) => {
    const id = Date.now()
    const label = `v${SUBSCRIPTS[vectors.length] ?? (vectors.length + 1)}`
    setVectors(prev => [...prev, { id, coords, label }])
    setSelectedVector(id)
  }, [vectors.length])

  const removeVector = useCallback((id) => {
    setVectors(prev => prev.filter(v => v.id !== id))
    setSelectedVector(v => v === id ? null : v)
  }, [])

  const handleAnimTick = useCallback((delta) => {
    setAnimProgress(prev => {
      const next = prev + delta
      if (next >= 1) { setAnimPlaying(false); return 1 }
      return next
    })
  }, [])

  const handlePlayPause = () => {
    if (animProgress >= 1) { setAnimProgress(0); setAnimPlaying(true) }
    else setAnimPlaying(p => !p)
  }

  const handleReset = () => { setAnimPlaying(false); setAnimProgress(0) }

  useEffect(() => { handleReset() }, [matrix])

  const handleScreenshot = () => {
    const canvas = document.querySelector('canvas')
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'linyze-export.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const isAnimating = animPlaying || animProgress > 0

  return (
    <div style={{ display:'flex', height:'100vh', width:'100vw', overflow:'hidden', background:'var(--bg)' }}>
      {/* Onboarding tour */}
      {tourActive && <Onboarding onClose={closeTour} />}

      {/* ❓ Help button — always visible */}
      {!tourActive && (
        <button
          onClick={restartTour}
          title="Open guided tour"
          style={{
            position:'fixed', bottom:88, right:16, zIndex:900,
            width:36, height:36, borderRadius:'50%',
            background:'rgba(255,255,255,0.07)',
            border:'1px solid rgba(255,255,255,0.12)',
            color:'rgba(255,255,255,0.5)', fontSize:15,
            cursor:'pointer', outline:'none', transition:'all 0.15s',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.12)'; e.currentTarget.style.color='#fff' }}
          onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.07)'; e.currentTarget.style.color='rgba(255,255,255,0.5)' }}
        >?</button>
      )}

      <Sidebar
        vectors={enrichedVectors}
        onAddVector={addVector}
        onRemoveVector={removeVector}
        showBasis={showBasis}
        onToggleBasis={() => setShowBasis(b => !b)}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid(g => !g)}
        getColorForIndex={getVectorColor}
        selectedVector={selectedVector}
        onSelectVector={setSelectedVector}
      />

      {/* Canvas area */}
      <div style={{ flex:1, position:'relative', minWidth:0 }}>

        {/* Top bar */}
        <div style={{
          position:'absolute', top:0, left:0, right:0, zIndex:10, height:52,
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'0 20px',
          background:'rgba(13,13,13,0.75)',
          backdropFilter:'blur(12px)',
          borderBottom:'1px solid var(--border)',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <span style={{ fontSize:11, color:'var(--text-3)', fontFamily:'JetBrains Mono,monospace' }}>
              {vectors.length} vector{vectors.length !== 1 ? 's' : ''}
            </span>
            {showTransformed && (
              <span style={{ fontSize:11, color:'rgba(52,211,153,0.7)', fontFamily:'JetBrains Mono,monospace' }}>
                ● T(v) visible
              </span>
            )}
            {isAnimating && (
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.5)', fontFamily:'JetBrains Mono,monospace' }}>
                animating {Math.round(animProgress * 100)}%
              </span>
            )}
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <button
              onClick={() => setShowTransformed(s => !s)}
              style={{
                padding:'6px 14px', borderRadius:999,
                background: showTransformed ? 'rgba(52,211,153,0.12)' : 'rgba(255,255,255,0.06)',
                border: showTransformed ? '1px solid rgba(52,211,153,0.3)' : '1px solid var(--border-md)',
                color: showTransformed ? 'rgba(52,211,153,0.9)' : 'var(--text-2)',
                fontSize:12, cursor:'pointer', transition:'all 0.15s', outline:'none',
              }}
            >
              {showTransformed ? 'Hide T(v)' : 'Show T(v)'}
            </button>
            <button
              onClick={handleScreenshot}
              style={{
                padding:'6px 14px', borderRadius:999,
                background:'rgba(255,255,255,0.04)',
                border:'1px solid var(--border)',
                color:'var(--text-3)', fontSize:12, cursor:'pointer',
                transition:'all 0.15s', outline:'none',
              }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--text-1)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}
            >↓ Export</button>
          </div>
        </div>

        {/* 3D Canvas */}
        <div style={{ position:'absolute', inset:0, paddingTop:52, paddingBottom:68 }}>
          <SceneCanvas
            vectors={enrichedVectors}
            showBasis={showBasis}
            showGrid={showGrid}
            showTransformed={showTransformed}
            animPlaying={animPlaying}
            animProgress={animProgress}
            animSpeed={animSpeed}
            onAnimTick={handleAnimTick}
            getColorForIndex={getVectorColor}
          />
        </div>

        {/* Animation bar */}
        <div style={{
          position:'absolute', bottom:0, left:0, right:0, height:68,
          display:'flex', alignItems:'center', justifyContent:'center', gap:20,
          padding:'0 24px',
          background:'rgba(13,13,13,0.85)',
          backdropFilter:'blur(12px)',
          borderTop:'1px solid var(--border)',
        }}>
          {/* Reset */}
          <button
            onClick={handleReset}
            disabled={animProgress === 0 && !animPlaying}
            style={{
              background:'none', border:'none', color:'var(--text-3)',
              fontSize:12, cursor:'pointer', transition:'color 0.15s', outline:'none',
              fontFamily:'JetBrains Mono,monospace',
              opacity: (animProgress === 0 && !animPlaying) ? 0.3 : 1,
            }}
            onMouseEnter={e=>e.currentTarget.style.color='var(--text-1)'}
            onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}
          >↺ Reset</button>

          {/* Play / Pause — signature filled white pill */}
          <button
            onClick={handlePlayPause}
            disabled={vectors.length === 0}
            className="btn-primary filled"
            style={{ minWidth:160, justifyContent:'center' }}
          >
            {animPlaying
              ? '⏸  Pause'
              : animProgress > 0 && animProgress < 1
                ? '▶  Resume'
                : '▶  Animate v → T(v)'
            }
          </button>

          {/* Progress scrubber */}
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <input
              type="range" min={0} max={1} step={0.001}
              value={animProgress}
              onChange={e => { setAnimPlaying(false); setAnimProgress(Number(e.target.value)) }}
              style={{ width:80 }}
            />
            <span style={{ fontSize:11, color:'var(--text-3)', fontFamily:'JetBrains Mono,monospace', width:32 }}>
              {Math.round(animProgress * 100)}%
            </span>
          </div>

          {/* Speed */}
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:11, color:'var(--text-3)' }}>Speed</span>
            <input
              type="range" min={0.2} max={2} step={0.1}
              value={animSpeed}
              onChange={e => setAnimSpeed(Number(e.target.value))}
              style={{ width:60 }}
            />
            <span style={{ fontSize:11, color:'var(--text-3)', fontFamily:'JetBrains Mono,monospace', width:28 }}>
              {animSpeed.toFixed(1)}×
            </span>
          </div>
        </div>
      </div>

      <InfoPanel
        vectors={enrichedVectors}
        matrix={matrix}
        onMatrixChange={setMatrix}
        showTransformed={showTransformed}
        getColorForIndex={getVectorColor}
        selectedVector={selectedVector}
      />
    </div>
  )
}
