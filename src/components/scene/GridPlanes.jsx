/**
 * XZ-plane grid (the "floor") and optional faint reference planes.
 */
export default function GridPlanes() {
  return (
    <group>
      {/* XZ floor grid */}
      <gridHelper
        args={[8, 8, '#1E3A50', '#0F2030']}
        position={[0, 0, 0]}
      />
    </group>
  )
}
