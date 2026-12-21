// Distribute each column of ink by cumulative weight. Neighbouring grains
// stay near one another and both endpoints retain their original opacity.
function columns(alpha: Uint8ClampedArray, size: number) {
  const weights = new Float64Array(size)
  for (let i = 0; i < alpha.length; i++) weights[i % size]! += alpha[i]!
  return weights
}

function match(
  a: Float64Array,
  b: Float64Array,
  visit: (i: number, j: number, u: number, v: number) => void,
) {
  const sumA = a.reduce((s, x) => s + x, 0)
  const sumB = b.reduce((s, x) => s + x, 0)
  if (!sumA || !sumB) return
  let i = 0,
    j = 0,
    left = a[0]! / sumA,
    right = b[0]! / sumB
  while (i < a.length && j < b.length) {
    const amount = Math.min(left, right)
    if (amount > 0) visit(i, j, amount * sumA, amount * sumB)
    left -= amount
    right -= amount
    if (left <= 0 && ++i < a.length) left = a[i]! / sumA
    if (right <= 0 && ++j < b.length) right = b[j]! / sumB
  }
}

export function inkFlow(source: Uint8ClampedArray, target: Uint8ClampedArray, size: number) {
  const a = columns(source, size),
    b = columns(target, size)
  const from = new Float64Array(size),
    to = new Float64Array(size)
  // Both matching passes advance at least one index per pair.
  const data = new Float32Array(4 * size * size * 9)
  let count = 0
  let seed = 73921
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  match(a, b, (x, endX, startMass, endMass) => {
    for (let y = 0; y < size; y++) {
      from[y] = source[y * size + x]!
      to[y] = target[y * size + endX]!
    }
    match(from, to, (y, endY, u, v) => {
      const dx = endX - x,
        dy = endY - y
      const delay = (0.15 * x) / size + 0.07 * random()
      const bend = 0.23 + 0.09 * random()
      data[count++] = x
      data[count++] = y
      data[count++] = dx
      data[count++] = dy
      data[count++] = (u * startMass) / a[x]!
      data[count++] = (v * endMass) / b[endX]!
      data[count++] = delay
      data[count++] = -dy * bend + 12 * (random() - 0.5)
      data[count++] = dx * bend + 12 * (random() - 0.5)
    })
  })

  const ink = new Float32Array(size * size)
  return (progress: number, rgba: Uint8ClampedArray) => {
    ink.fill(0)
    for (let i = 0; i < count; i += 9) {
      const t = Math.max(0, Math.min(1, (progress - data[i + 6]!) / 0.78))
      const p = t * t * t * (10 + t * (6 * t - 15))
      const arc = 4 * p * (1 - p)
      const x = data[i]! + p * data[i + 2]! + arc * data[i + 7]!
      const y = data[i + 1]! + p * data[i + 3]! + arc * data[i + 8]!
      const mass = (1 - p) * data[i + 4]! + p * data[i + 5]!
      const ix = Math.floor(x),
        iy = Math.floor(y)
      if (ix < 0 || iy < 0 || ix >= size || iy >= size) continue
      const j = iy * size + ix,
        fx = x - ix,
        fy = y - iy
      // Bilinear coverage avoids flicker as points cross pixel boundaries.
      ink[j]! += mass * (1 - fx) * (1 - fy)
      if (ix + 1 < size) ink[j + 1]! += mass * fx * (1 - fy)
      if (iy + 1 < size) {
        ink[j + size]! += mass * (1 - fx) * fy
        if (ix + 1 < size) ink[j + size + 1]! += mass * fx * fy
      }
    }
    for (let i = 0; i < ink.length; i++) rgba[4 * i + 3] = ink[i]!
  }
}
