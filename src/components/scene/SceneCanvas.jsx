import { Canvas } from '@react-three/fiber'
import { OrbitControls, GizmoHelper, GizmoViewport } from '@react-three/drei'
import CoordinateAxes from './CoordinateAxes'
import GridPlanes from './GridPlanes'
import VectorList from '../vectors/VectorList'
import BasisVectors from '../vectors/BasisVectors'

export default function SceneCanvas({
  vectors,
  showBasis,
  showGrid,
  showTransformed,
  animPlaying,
  animProgress,
  animSpeed,
  onAnimTick,
  getColorForIndex,
}) {
  return (
    <Canvas
      style={{ width: '100%', height: '100%', background: '#1C1C1C' }}
      camera={{ position: [5, 4, 6], fov: 50, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: false }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 10, 6]} intensity={1.2} castShadow={false} />
      <pointLight position={[-5, 5, -5]} intensity={0.4} />

      {/* Scene objects */}
      <CoordinateAxes />
      {showGrid && <GridPlanes />}
      {showBasis && <BasisVectors />}

      <VectorList
        vectors={vectors}
        showTransformed={showTransformed}
        animPlaying={animPlaying}
        animProgress={animProgress}
        animSpeed={animSpeed}
        onAnimTick={onAnimTick}
        getColorForIndex={getColorForIndex}
      />

      {/* Controls */}
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        minDistance={1}
        maxDistance={30}
      />

      {/* Corner gizmo */}
      <GizmoHelper alignment="bottom-right" margin={[70, 70]}>
        <GizmoViewport
          axisColors={['#F87171', '#4ADE80', '#60A5FA']}
          labelColor="#ffffff"
        />
      </GizmoHelper>
    </Canvas>
  )
}
