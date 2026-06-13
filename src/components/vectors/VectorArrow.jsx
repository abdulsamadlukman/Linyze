import { useMemo } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'

/**
 * Renders a 3D arrow from `from` to `to` with a cylinder shaft and cone head.
 */
export default function VectorArrow({
  from = [0, 0, 0],
  to,
  color = '#ffffff',
  label = null,
  opacity = 1,
}) {
  const data = useMemo(() => {
    const start = new THREE.Vector3(...from)
    const end = new THREE.Vector3(...to)
    const diff = end.clone().sub(start)
    const len = diff.length()

    if (len < 0.01) return null

    const dir = diff.clone().normalize()
    const up = new THREE.Vector3(0, 1, 0)

    // Build quaternion aligning Y-axis with arrow direction
    let quat = new THREE.Quaternion()
    const dot = dir.dot(up)
    if (dot < -0.9999) {
      // Anti-parallel — rotate 180° around X
      quat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI)
    } else {
      quat.setFromUnitVectors(up, dir)
    }

    const headLen = Math.min(0.35, len * 0.22)
    const shaftLen = len - headLen

    const shaftCenter = start.clone().add(dir.clone().multiplyScalar(shaftLen / 2))
    const headCenter = start.clone().add(dir.clone().multiplyScalar(shaftLen + headLen / 2))
    const labelPos = end.clone().add(dir.clone().multiplyScalar(0.28))

    return {
      shaftCenter: shaftCenter.toArray(),
      headCenter: headCenter.toArray(),
      labelPos: labelPos.toArray(),
      shaftLen,
      headLen,
      quat,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from[0], from[1], from[2], to[0], to[1], to[2]])

  if (!data) return null

  const { shaftCenter, headCenter, shaftLen, headLen, quat, labelPos } = data

  return (
    <group>
      {/* Shaft */}
      <mesh position={shaftCenter} quaternion={quat}>
        <cylinderGeometry args={[0.028, 0.028, shaftLen, 8]} />
        <meshStandardMaterial
          color={color}
          transparent={opacity < 1}
          opacity={opacity}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Cone head */}
      <mesh position={headCenter} quaternion={quat}>
        <coneGeometry args={[0.09, headLen, 8]} />
        <meshStandardMaterial
          color={color}
          transparent={opacity < 1}
          opacity={opacity}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Label */}
      {label && (
        <Text
          position={labelPos}
          fontSize={0.2}
          color={color}
          anchorX="center"
          anchorY="middle"
          depthTest={false}
          renderOrder={100}
        >
          {label}
        </Text>
      )}
    </group>
  )
}
