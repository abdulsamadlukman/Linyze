import { useState, useEffect } from 'react'

const STORAGE_KEY = 'linyze_tour_done'

const STEPS = [
  {
    id: 'welcome',
    icon: '🧮',
    title: 'Welcome to Linyze',
    body: 'An interactive 3D tool for visualizing vectors and linear transformations in 3D space. This quick tour will walk you through every feature.',
    highlight: null,
    tip: null,
  },
  {
    id: 'vectors',
    icon: '↗',
    title: 'Plot your vectors',
    body: 'Type x, y, z coordinates in the left panel and click "+ Add Vector". Each vector gets a unique colour. You can add up to 8 at once.',
    highlight: 'sidebar',
    tip: 'Try  (2, 1, 1)  as your first vector',
  },
  {
    id: 'canvas',
    icon: '⟳',
    title: 'Navigate the 3D scene',
    body: 'Left-drag to rotate · Scroll to zoom · Right-drag to pan. The orientation gizmo in the bottom-right corner always shows where you are.',
    highlight: 'canvas',
    tip: null,
  },
  {
    id: 'matrix',
    icon: '⊞',
    title: 'Set a transformation',
    body: 'Edit the 3×3 matrix A in the right panel to define your linear transformation T(v) = Av. Changes apply instantly to all vectors.',
    highlight: 'panel',
    tip: 'Start with "Scale ×2" from the Presets section',
  },
  {
    id: 'animate',
    icon: '▶',
    title: 'Animate  v → T(v)',
    body: 'Click the white "Animate" button at the bottom to watch your vector smoothly travel from its original position to the transformed one.',
    highlight: 'bottom',
    tip: 'Drag the scrubber to step through the animation manually',
  },
  {
    id: 'compare',
    icon: '⇌',
    title: 'Compare v and T(v)',
    body: 'Click "Show T(v)" in the top bar to display both the original and transformed vectors side by side simultaneously.',
    highlight: 'topbar',
    tip: null,
  },
  {
    id: 'info',
    icon: '∑',
    title: 'Inspect the math',
    body: 'Click any vector in the left sidebar to select it. The right panel shows its coordinates, magnitude, unit vector, and the full A × v = T(v) step-by-step breakdown.',
    highlight: 'panel',
    tip: null,
  },
  {
    id: 'export',
    icon: '↓',
    title: 'Export your work',
    body: 'Click "↓ Export" in the top-right to save a PNG screenshot of the current scene — useful for reports, presentations, and assignments.',
    highlight: 'topbar',
    tip: null,
  },
  {
    id: 'done',
    icon: '🎓',
    title: "You're all set!",
    body: 'Everything is ready. Click the ❓ button at any time to reopen this guide.',
    highlight: null,
    tip: null,
  },
]

// Returns the highlight box style for a given section key
function getSpotlight(key) {
  switch (key) {
    case 'sidebar':
      return { left: 0, top: 0, width: 260, height: '100vh', borderRadius: 0 }
    case 'panel':
      return { right: 0, top: 0, width: 288, height: '100vh', borderRadius: 0 }
    case 'canvas':
      return { left: 260, top: 52, right: 288, bottom: 68, borderRadius: 12 }
    case 'bottom':
      return { left: 0, bottom: 0, right: 0, height: 68, borderRadius: 0 }
    case 'topbar':
      return { left: 260, top: 0, right: 288, height: 52, borderRadius: 0 }
    default:
      return null
  }
}

// Card anchor per step
function getCardStyle(highlight) {
  switch (highlight) {
    case 'sidebar':
      return { position:'fixed', left: 280, top:'50%', transform:'translateY(-50%)' }
    case 'panel':
      return { position:'fixed', right: 308, top:'38%', transform:'translateY(-50%)' }
    case 'canvas':
      return { position:'fixed', left:'50%', top:'50%', transform:'translate(-50%,-50%)' }
    case 'bottom':
      return { position:'fixed', left:'50%', bottom: 88, transform:'translateX(-50%)' }
    case 'topbar':
      return { position:'fixed', left:'50%', top: 72, transform:'translateX(-50%)' }
    default:
      return { position:'fixed', left:'50%', top:'50%', transform:'translate(-50%,-50%)' }
  }
}

export default function Onboarding({ onClose }) {
  const [step, setStep] = useState(0)
  const current = STEPS[step]
  const isLast = step === STEPS.length - 1
  const spotlight = getSpotlight(current.highlight)
  const cardStyle = getCardStyle(current.highlight)

  const handleNext = () => {
    if (isLast) { onClose() } else { setStep(s => s + 1) }
  }
  const handleBack = () => { if (step > 0) setStep(s => s - 1) }

  // Spotlight box style using the inset box-shadow technique
  const spotlightBoxStyle = spotlight ? {
    position: 'fixed',
    zIndex: 1001,
    pointerEvents: 'none',
    boxShadow: '0 0 0 9999px rgba(0,0,0,0.72), 0 0 0 2px rgba(255,255,255,0.25)',
    borderRadius: spotlight.borderRadius ?? 12,
    ...spotlight,
  } : null

  return (
    <>
      {/* Base overlay (no spotlight) */}
      {!spotlight && (
        <div style={{
          position:'fixed', inset:0, zIndex:1000,
          background:'rgba(0,0,0,0.72)',
          backdropFilter:'blur(2px)',
        }} />
      )}

      {/* Spotlight cutout */}
      {spotlightBoxStyle && <div style={spotlightBoxStyle} />}

      {/* Tour card */}
      <div style={{
        ...cardStyle,
        zIndex: 1002,
        width: 320,
        background: '#1A1A1A',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 20,
        padding: '24px 24px 20px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
        fontFamily: 'Inter, sans-serif',
      }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:16 }}>
          <div style={{
            width:40, height:40, borderRadius:12,
            background:'rgba(255,255,255,0.07)',
            border:'1px solid rgba(255,255,255,0.08)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:20,
          }}>{current.icon}</div>

          {/* Progress dots */}
          <div style={{ display:'flex', gap:5, alignItems:'center', paddingTop:6 }}>
            {STEPS.map((_, i) => (
              <div
                key={i}
                onClick={() => setStep(i)}
                style={{
                  width: i === step ? 18 : 6,
                  height: 6,
                  borderRadius: 999,
                  background: i === step
                    ? 'rgba(255,255,255,0.85)'
                    : i < step
                      ? 'rgba(255,255,255,0.3)'
                      : 'rgba(255,255,255,0.1)',
                  transition: 'all 0.25s',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        {/* Step counter */}
        <div style={{
          fontSize:10, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase',
          color:'rgba(255,255,255,0.3)', marginBottom:6,
          fontFamily:'JetBrains Mono, monospace',
        }}>
          {step === 0 || isLast ? '' : `Step ${step} of ${STEPS.length - 2}`}
        </div>

        {/* Title */}
        <div style={{
          fontSize:17, fontWeight:600, color:'rgba(255,255,255,0.92)',
          lineHeight:1.3, marginBottom:10, letterSpacing:'-0.3px',
        }}>{current.title}</div>

        {/* Body */}
        <div style={{
          fontSize:13, color:'rgba(255,255,255,0.55)',
          lineHeight:1.65, marginBottom: current.tip ? 12 : 20,
        }}>{current.body}</div>

        {/* Tip */}
        {current.tip && (
          <div style={{
            fontSize:11, color:'rgba(255,255,255,0.35)',
            background:'rgba(255,255,255,0.04)',
            border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:8, padding:'8px 12px',
            marginBottom:20, fontFamily:'JetBrains Mono, monospace',
            lineHeight:1.5,
          }}>
            💡 {current.tip}
          </div>
        )}

        {/* Actions */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
          <button
            onClick={onClose}
            style={{
              background:'none', border:'none', fontSize:12,
              color:'rgba(255,255,255,0.25)', cursor:'pointer',
              padding:'4px 0', outline:'none', transition:'color 0.15s',
            }}
            onMouseEnter={e=>e.target.style.color='rgba(255,255,255,0.5)'}
            onMouseLeave={e=>e.target.style.color='rgba(255,255,255,0.25)'}
          >Skip tour</button>

          <div style={{ display:'flex', gap:8 }}>
            {step > 0 && (
              <button
                onClick={handleBack}
                style={{
                  padding:'9px 18px', borderRadius:999,
                  background:'rgba(255,255,255,0.06)',
                  border:'1px solid rgba(255,255,255,0.1)',
                  color:'rgba(255,255,255,0.6)', fontSize:13, fontWeight:500,
                  cursor:'pointer', outline:'none', transition:'all 0.15s',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.color='#fff' }}
                onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.color='rgba(255,255,255,0.6)' }}
              >← Back</button>
            )}
            <button
              onClick={handleNext}
              style={{
                padding:'9px 22px', borderRadius:999,
                background: isLast ? 'rgba(255,255,255,0.9)' : '#fff',
                color:'#000', fontSize:13, fontWeight:600,
                cursor:'pointer', border:'none', outline:'none',
                transition:'all 0.15s',
                boxShadow: '0 4px 16px rgba(255,255,255,0.15)',
              }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 6px 20px rgba(255,255,255,0.2)' }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(255,255,255,0.15)' }}
            >
              {isLast ? 'Start exploring →' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

/** Hook to manage tour state with localStorage persistence */
export function useOnboarding() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const done = localStorage.getItem(STORAGE_KEY)
    if (!done) setActive(true)
  }, [])

  const close = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setActive(false)
  }

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY)
    setActive(true)
  }

  return { active, close, restart }
}
