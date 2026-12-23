// "Beat the Model": data generation and the k-nearest-neighbors classifier. Coordinates run from -1 to 1.

export const ROUNDS = 10
export const K = 3

const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())

// Each shape returns a clean point of class 0 or 1.
const shapes = {
  'Two clusters': (label) => (label ? [0.33, 0.25] : [-0.33, -0.25]).map((v) => v + gauss() * 0.18),
  'Two moons': (label) => {
    const t = Math.random() * Math.PI
    const side = label ? -1 : 1
    return [side * (Math.cos(t) - 0.5) * 0.6, side * (Math.sin(t) - 0.25) * 0.75]
  },
  Rings: (label) => {
    const a = Math.random() * 2 * Math.PI
    const r = label ? 0.75 : 0.28
    return [Math.cos(a) * r, Math.sin(a) * r]
  },
  'XOR grid': (label) => {
    const x = (0.1 + Math.random() * 0.7) * (Math.random() < 0.5 ? -1 : 1)
    const y = (0.1 + Math.random() * 0.7) * Math.sign(x) * (label ? -1 : 1)
    return [x, y]
  },
  Spirals: (label) => {
    const t = Math.random()
    const a = t * 1.6 * Math.PI + label * Math.PI
    return [Math.cos(a) * (0.15 + 0.7 * t), Math.sin(a) * (0.15 + 0.7 * t)]
  },
}

// The k closest points to p, nearest first.
// Each distance is worked out once, as the shading asks this for every cell.
export const neighbours = (points, p, k = K) =>
  points
    .map((point) => [(point.x - p.x) ** 2 + (point.y - p.y) ** 2, point])
    .sort((a, b) => a[0] - b[0])
    .slice(0, k)
    .map(([, point]) => point)

export const predict = (near) => (near.filter((n) => n.label === 1).length * 2 > near.length ? 1 : 0)

// What the model would answer all over the board: one SVG path per class, in the
// board's units (-100 to 100). Cells of the same class in a row are merged.
export function regions(points, k, size = 50) {
  const paths = ['', '']
  const cell = 200 / size
  const at = (i) => -100 + i * cell // left or top edge of a column or row
  for (let row = 0; row < size; row++) {
    const y = -(at(row) + cell / 2) / 100 // SVG y grows downward
    const labels = Array.from({ length: size }, (_, col) => predict(neighbours(points, { x: (at(col) + cell / 2) / 100, y }, k)))
    for (let start = 0, col = 1; col <= size; col++) {
      if (labels[col] === labels[start]) continue
      paths[labels[start]] += `M${at(start)} ${at(row)}H${at(col)}v${cell}H${at(start)}z`
      start = col
    }
  }
  return paths
}

function makeRound(name, perClass, noise) {
  const turn = Math.random() * 2 * Math.PI
  const swap = Math.random() < 0.5 ? 1 : 0 // so a color is not tied to a position
  const point = (kind) => {
    const [x, y] = shapes[name](kind).map((v) => v + gauss() * noise)
    const clamp = (v) => Math.max(-0.95, Math.min(0.95, v))
    return { x: clamp(x * Math.cos(turn) - y * Math.sin(turn)), y: clamp(x * Math.sin(turn) + y * Math.cos(turn)), label: kind ^ swap }
  }
  const points = Array.from({ length: perClass * 2 }, (_, i) => point(i % 2))
  return { name, points, mystery: point(Math.random() < 0.5 ? 1 : 0) }
}

// Every shape twice: first with plenty of data, then with little. A person can still
// see the shape from a few points, so the later rounds are where the model can be beaten.
export const newGame = () =>
  Array.from({ length: ROUNDS }, (_, i) => {
    const names = Object.keys(shapes)
    const scarce = i >= names.length
    return makeRound(names[i % names.length], scarce ? 6 : 24, scarce ? 0.04 : 0.08)
  })
