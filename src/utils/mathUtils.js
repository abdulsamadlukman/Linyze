/** Multiply a 3×3 matrix by a 3-vector. Returns [x, y, z]. */
export function matVecMultiply(matrix, vector) {
  return matrix.map(row =>
    row.reduce((sum, val, j) => sum + val * vector[j], 0)
  )
}

/** Euclidean magnitude of a vector. */
export function magnitude(v) {
  return Math.sqrt(v.reduce((sum, x) => sum + x * x, 0))
}

/** Unit vector (normalised). Returns [0,0,0] for zero vector. */
export function unitVector(v) {
  const mag = magnitude(v)
  if (mag < 1e-6) return [0, 0, 0]
  return v.map(x => x / mag)
}

/** Linear interpolation between two 3-vectors. */
export function lerpVec(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
}

/** Round to d decimal places. */
export function round(x, d = 3) {
  return Math.round(x * 10 ** d) / 10 ** d
}

/** Format number to d decimal places string. */
export function fmt(x, d = 2) {
  return round(x, d).toFixed(d)
}

/** Check if two 3×3 matrices are equal (for change detection). */
export function matrixEquals(a, b) {
  return a.every((row, i) => row.every((v, j) => v === b[i][j]))
}
