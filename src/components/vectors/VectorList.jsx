import { useFrame } from '@react-three/fiber'
import VectorArrow from './VectorArrow'
import { lerpVec } from '../../utils/mathUtils'

/** Drives the animProgress forward inside the R3F render loop. */
function AnimationTicker({ playing, speed, onTick }) {
  useFrame((_, delta) => {
    if (playing) onTick(delta * speed)
  })
  return null
}

/**
 * Renders all user-defined vectors.
 *
 * Behaviours:
 *  - Default: original vectors only (full opacity)
 *  - showTransformed: original (faded) + T(v) side-by-side
 *  - animProgress > 0: original (faded) + animated arrow lerping toward T(v)
 */
export default function VectorList({
  vectors,
  showTransformed,
  animPlaying,
  animProgress,
  animSpeed,
  onAnimTick,
  getColorForIndex,
}) {
  const isAnimating = animPlaying || animProgress > 0

  return (
    <group>
      <AnimationTicker playing={animPlaying} speed={animSpeed} onTick={onAnimTick} />

      {vectors.map((v, i) => {
        const color = getColorForIndex(i)

        if (isAnimating) {
          // Animation mode: show original faded + moving arrow
          const current = lerpVec(v.coords, v.transformedCoords, animProgress)
          return (
            <group key={v.id}>
              <VectorArrow
                from={[0, 0, 0]}
                to={v.coords}
                color={color}
                label={v.label}
                opacity={0.25}
              />
              <VectorArrow
                from={[0, 0, 0]}
                to={current}
                color={color}
                label={animProgress > 0.05 ? `T(${v.label})` : v.label}
                opacity={0.6 + animProgress * 0.4}
              />
            </group>
          )
        }

        if (showTransformed) {
          // Static side-by-side mode
          return (
            <group key={v.id}>
              <VectorArrow
                from={[0, 0, 0]}
                to={v.coords}
                color={color}
                label={v.label}
                opacity={0.4}
              />
              <VectorArrow
                from={[0, 0, 0]}
                to={v.transformedCoords}
                color={color}
                label={`T(${v.label})`}
                opacity={1}
              />
            </group>
          )
        }

        // Default: original only
        return (
          <VectorArrow
            key={v.id}
            from={[0, 0, 0]}
            to={v.coords}
            color={color}
            label={v.label}
            opacity={1}
          />
        )
      })}
    </group>
  )
}
