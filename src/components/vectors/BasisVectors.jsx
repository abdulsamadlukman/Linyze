import VectorArrow from './VectorArrow'

/**
 * Renders the three standard basis vectors e₁, e₂, e₃.
 * Colors match the coordinate axes.
 */
export default function BasisVectors() {
  return (
    <group>
      <VectorArrow from={[0, 0, 0]} to={[1, 0, 0]} color="#F87171" label="e₁" />
      <VectorArrow from={[0, 0, 0]} to={[0, 1, 0]} color="#4ADE80" label="e₂" />
      <VectorArrow from={[0, 0, 0]} to={[0, 0, 1]} color="#60A5FA" label="e₃" />
    </group>
  )
}
