/** Distinct colors for user-defined vectors. */
export const VECTOR_COLORS = [
  '#F59E0B', // amber
  '#EC4899', // pink
  '#A78BFA', // violet
  '#FB923C', // orange
  '#38BDF8', // sky
  '#34D399', // emerald
  '#F472B6', // rose
  '#818CF8', // indigo
]

/** Axis colors (fixed, matches CoordinateAxes). */
export const AXIS_COLORS = {
  x: '#F87171',
  y: '#4ADE80',
  z: '#60A5FA',
}

/** Basis vector colors. */
export const BASIS_COLORS = {
  e1: '#F87171',
  e2: '#4ADE80',
  e3: '#60A5FA',
}

export function getVectorColor(index) {
  return VECTOR_COLORS[index % VECTOR_COLORS.length]
}
