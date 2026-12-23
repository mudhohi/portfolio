import { useEffect, useMemo, useRef, useState } from 'react'
import { K, ROUNDS, neighbours, newGame, predict, regions } from '../game.js'
import Section from './Section.jsx'

// Two classes differ in color and in shape, so color is not the only clue.
const classes = [
  { name: 'Blue', mark: '●', color: 'var(--color-prism-blue)' },
  { name: 'Amber', mark: '◆', color: 'var(--color-prism-amber)' },
]

// SVG y grows downward; the board is 200 by 200, centred on zero.
function Dot({ x, y, label }) {
  const cx = x * 100
  const cy = -y * 100
  return label
    ? <rect x={cx - 2.4} y={cy - 2.4} width="4.8" height="4.8" transform={`rotate(45 ${cx} ${cy})`} fill={classes[1].color} />
    : <circle cx={cx} cy={cy} r="2.8" fill={classes[0].color} />
}

export default function Game() {
  const [rounds, setRounds] = useState(newGame)
  const [guesses, setGuesses] = useState([])
  const [index, setIndex] = useState(0)
  const [k, setK] = useState(K) // only for looking inside the model; the score always uses K
  const actionRef = useRef(null)
  const played = useRef(false)

  const { name, points, mystery } = rounds[index]
  const answered = guesses.length > index
  const finished = answered && index === ROUNDS - 1
  const model = predict(neighbours(points, mystery))
  const near = neighbours(points, mystery, k)
  const maxK = Math.min(15, points.length - 3)
  const areas = useMemo(() => (answered ? regions(points, k) : null), [points, k, answered])

  const you = guesses.filter((g, i) => g === rounds[i].mystery.label).length
  const bot = rounds.slice(0, guesses.length).filter((r) => predict(neighbours(r.points, r.mystery)) === r.mystery.label).length

  // The buttons are swapped after each step, so keep keyboard focus on the next action.
  useEffect(() => {
    if (played.current) actionRef.current?.focus({ preventScroll: true })
  }, [index, answered])

  const guess = (label) => {
    played.current = true
    setGuesses([...guesses, label])
  }
  const next = () => {
    setK(K)
    if (!finished) return setIndex(index + 1)
    setRounds(newGame())
    setGuesses([])
    setIndex(0)
  }

  const verdict = you > bot ? 'You beat the model!' : you === bot ? 'It’s a draw.' : 'The model wins this time.'

  return (
    <Section id="play" word="Play">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass flex flex-col p-6 sm:p-9">
          <h3 className="text-2xl font-bold sm:text-3xl">Beat the Model</h3>
          <p className="mt-3 text-sm leading-7 text-soft">
            Which class is the <strong className="text-fg">?</strong> point? A {K}-nearest-neighbors model answers the same question. See who reads the data better over {ROUNDS} rounds. The later rounds have less data. After each answer you can look inside the model.
          </p>

          <dl className="mt-6 flex gap-10">
            {[['You', you], ['Model', bot]].map(([who, score]) => (
              <div key={who} className="flex flex-col-reverse">
                <dt className="mt-2 text-xs text-soft">{who}</dt>
                <dd className="outlined text-5xl sm:text-6xl">{score}</dd>
              </div>
            ))}
          </dl>

          <p role="status" className="mt-6 text-lg font-semibold">{finished && `${verdict} Final score ${you} : ${bot}.`}</p>
        </div>

        {/* the board and its buttons share a panel, so both stay in view on a phone */}
        <div className="glass flex flex-col items-center p-4 sm:p-6">
          <p className="chip">Round {index + 1} of {ROUNDS} · {name}</p>
          <svg
            viewBox="-104 -104 208 208"
            role="img"
            aria-label={`Scatter plot, ${name}: blue circles and amber diamonds, ${answered ? `over shaded areas showing the model's answers with K = ${k}` : 'with one unlabeled white point'}.`}
            className="mt-4 aspect-square w-full max-w-[24rem]"
          >
            <rect x="-103" y="-103" width="206" height="206" rx="12" fill="rgb(0 0 0 / 0.45)" stroke="rgb(255 255 255 / 0.14)" />
            {areas && (
              <g shapeRendering="crispEdges" className="motion-safe:animate-[reveal_0.6s_ease-out]">
                {areas.map((d, label) => <path key={label} d={d} fill={classes[label].color} fillOpacity="0.26" />)}
              </g>
            )}
            {answered && near.map((n, i) => (
              <line key={i} x1={mystery.x * 100} y1={-mystery.y * 100} x2={n.x * 100} y2={-n.y * 100} stroke="#fff" strokeWidth="0.8" />
            ))}
            {points.map((p, i) => <Dot key={i} {...p} />)}
            <circle cx={mystery.x * 100} cy={-mystery.y * 100} r="8" fill="none" stroke="#fff" strokeWidth="1" className={answered ? '' : 'animate-pulse motion-reduce:animate-none'} />
            {answered
              ? <Dot {...mystery} />
              : <text x={mystery.x * 100} y={-mystery.y * 100} dy="3.4" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">?</text>}
          </svg>

          <div className="mt-4 flex justify-center gap-3">
            {answered ? (
              <button ref={actionRef} type="button" onClick={next} className="btn btn-solid min-w-32">
                {finished ? 'Play again' : 'Next round'}
              </button>
            ) : (
              classes.map((c, label) => (
                <button key={c.name} ref={label ? undefined : actionRef} type="button" onClick={() => guess(label)} className="btn min-w-28">
                  <span aria-hidden="true" style={{ color: c.color }}>{c.mark}</span> {c.name}
                </button>
              ))
            )}
          </div>

          <p role="status" className="mt-3 min-h-6 text-center text-[13px] leading-6 text-soft">
            {answered && (
              <>
                <strong className="text-fg">{guesses[index] === mystery.label ? 'Correct!' : 'Not quite.'}</strong> It was {classes[mystery.label].name}. The model said {classes[model].name}.
              </>
            )}
          </p>

          <div className="mt-3 w-full max-w-[24rem] border-t border-line pt-3">
            <label htmlFor="game-k" className="flex justify-between gap-3 text-xs text-soft">
              <span>K: how many neighbors the model asks</span>
              <strong className="text-fg">{k}</strong>
            </label>
            <input
              id="game-k"
              type="range"
              min="1"
              max={maxK}
              step="2"
              value={k}
              disabled={!answered}
              onChange={(e) => setK(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-white disabled:cursor-default disabled:opacity-40"
            />
            <p className="mt-1 min-h-18 text-[13px] leading-6 text-soft">
              {answered
                ? <>The shading is the model’s answer at every spot. With K = {k} it says <strong className="text-fg">{classes[predict(near)].name}</strong> for this point, going by the white lines. Slide to see the border change.</>
                : 'Answer first to see how the model splits the board.'}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
