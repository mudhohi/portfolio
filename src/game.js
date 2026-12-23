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
export const neighbours = (points, p, k = K) =>
  [...points].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, k)

export const predict = (near) => (near.filter((n) => n.label === 1).length * 2 > near.length ? 1 : 0)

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
