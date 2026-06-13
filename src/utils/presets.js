const c45 = Math.cos(Math.PI / 4)
const s45 = Math.sin(Math.PI / 4)
const c90 = 0
const s90 = 1

export const IDENTITY_MATRIX = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]

export const PRESETS = [
  {
    key: 'identity',
    label: 'Identity',
    category: 'basic',
    matrix: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    description: 'T(v) = v — no transformation',
  },
  {
    key: 'scale2',
    label: 'Scale ×2',
    category: 'scale',
    matrix: [[2, 0, 0], [0, 2, 0], [0, 0, 2]],
    description: 'Uniform scaling by factor 2',
  },
  {
    key: 'scaleHalf',
    label: 'Scale ×½',
    category: 'scale',
    matrix: [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.5]],
    description: 'Uniform scaling by factor 0.5',
  },
  {
    key: 'rotY45',
    label: 'Rot Y 45°',
    category: 'rotation',
    matrix: [
      [c45, 0, s45],
      [0,   1, 0   ],
      [-s45,0, c45 ],
    ],
    description: 'Rotation about Y-axis by 45°',
  },
  {
    key: 'rotY90',
    label: 'Rot Y 90°',
    category: 'rotation',
    matrix: [
      [c90, 0, s90],
      [0,   1, 0  ],
      [-s90,0, c90],
    ],
    description: 'Rotation about Y-axis by 90°',
  },
  {
    key: 'rotX90',
    label: 'Rot X 90°',
    category: 'rotation',
    matrix: [
      [1, 0,    0   ],
      [0, c90, -s90 ],
      [0, s90,  c90 ],
    ],
    description: 'Rotation about X-axis by 90°',
  },
  {
    key: 'rotZ90',
    label: 'Rot Z 90°',
    category: 'rotation',
    matrix: [
      [c90, -s90, 0],
      [s90,  c90, 0],
      [0,    0,   1],
    ],
    description: 'Rotation about Z-axis by 90°',
  },
  {
    key: 'reflectXY',
    label: 'Reflect XY',
    category: 'reflection',
    matrix: [[1, 0, 0], [0, 1, 0], [0, 0, -1]],
    description: 'Reflection across XY-plane (z → −z)',
  },
  {
    key: 'reflectXZ',
    label: 'Reflect XZ',
    category: 'reflection',
    matrix: [[1, 0, 0], [0, -1, 0], [0, 0, 1]],
    description: 'Reflection across XZ-plane (y → −y)',
  },
  {
    key: 'reflectYZ',
    label: 'Reflect YZ',
    category: 'reflection',
    matrix: [[-1, 0, 0], [0, 1, 0], [0, 0, 1]],
    description: 'Reflection across YZ-plane (x → −x)',
  },
  {
    key: 'shearXY',
    label: 'Shear X→Y',
    category: 'shear',
    matrix: [[1, 1, 0], [0, 1, 0], [0, 0, 1]],
    description: 'Shear — x displaced by y',
  },
  {
    key: 'shearYZ',
    label: 'Shear Y→Z',
    category: 'shear',
    matrix: [[1, 0, 0], [0, 1, 1], [0, 0, 1]],
    description: 'Shear — y displaced by z',
  },
]

export const PRESET_CATEGORIES = {
  basic: 'Basic',
  scale: 'Scaling',
  rotation: 'Rotation',
  reflection: 'Reflection',
  shear: 'Shear',
}
