import { Text, Line } from '@react-three/drei'

const EXTENT = 4.5
const TICK_POSITIONS = [1, 2, 3, 4]

function Axis({ direction, color, label }) {
  const end = direction.map(d => d * EXTENT)
  const negEnd = direction.map(d => d * -1.5)

  return (
    <group>
      {/* Positive axis */}
      <Line
        points={[[0, 0, 0], end]}
        color={color}
        lineWidth={1.5}
      />
      {/* Negative axis (dimmed) */}
      <Line
        points={[[0, 0, 0], negEnd]}
        color={color}
        lineWidth={1}
        transparent
        opacity={0.2}
      />

      {/* Tick marks */}
      {TICK_POSITIONS.map(n => (
        <mesh key={n} position={direction.map(d => d * n)}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial color={color} transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Axis label */}
      <Text
        position={direction.map(d => d * (EXTENT + 0.35))}
        fontSize={0.28}
        color={color}
        anchorX="center"
        anchorY="middle"
        depthTest={false}
      >
        {label}
      </Text>
    </group>
  )
}

/** Three coordinate axes X (red), Y (green), Z (blue). */
export default function CoordinateAxes() {
  return (
    <group>
      <Axis direction={[1, 0, 0]} color="#F87171" label="x" />
      <Axis direction={[0, 1, 0]} color="#4ADE80" label="y" />
      <Axis direction={[0, 0, 1]} color="#60A5FA" label="z" />

      {/* Origin */}
      <mesh>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}
