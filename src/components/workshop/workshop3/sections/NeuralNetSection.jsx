import { useState } from 'react'
import { motion } from 'framer-motion'
import SlideSectionFrame from '../SlideSectionFrame'

const LAYERS = [
  { id: 'input', x: 56 },
  { id: 'hidden', x: 180 },
  { id: 'output', x: 304 },
]

function nodesFor(partId, diagram) {
  if (partId === 'input') return diagram.inputs ?? []
  if (partId === 'output') return diagram.outputs ?? []
  const count = diagram.hiddenCount ?? 4
  return Array.from({ length: count }, (_, index) => String(index + 1))
}

function yPositions(count) {
  if (count <= 1) return [110]
  const top = 36
  const bottom = 184
  return Array.from({ length: count }, (_, index) => top + ((bottom - top) * index) / (count - 1))
}

/** Diagramma cliccabile di una rete neurale semplice */
export default function NeuralNetSection({ section }) {
  const parts = section.parts ?? []
  const diagram = section.diagram ?? {}
  const [activeId, setActiveId] = useState(parts[0]?.id ?? 'input')
  const active = parts.find((part) => part.id === activeId) ?? parts[0]

  const columns = LAYERS.map((layer) => ({
    ...layer,
    labels: nodesFor(layer.id, diagram),
  }))

  return (
    <SlideSectionFrame section={section}>
      <div className="rounded-2xl border border-white/10 bg-black/25 p-2 sm:p-3">
        <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label={section.title}>
          {columns.slice(0, -1).map((layer, layerIndex) => {
            const next = columns[layerIndex + 1]
            const fromY = yPositions(layer.labels.length)
            const toY = yPositions(next.labels.length)
            return fromY.flatMap((y1, i) =>
              toY.map((y2, j) => (
                <line
                  key={`${layer.id}-${i}-${j}`}
                  x1={layer.x}
                  y1={y1}
                  x2={next.x}
                  y2={y2}
                  stroke={activeId === 'weights' || activeId === 'params' ? '#FACC15' : '#7C3AED'}
                  strokeOpacity={activeId === 'weights' || activeId === 'params' ? 0.85 : 0.35}
                  strokeWidth="1.2"
                />
              )),
            )
          })}
          {columns.map((layer) =>
            yPositions(layer.labels.length).map((y, index) => {
              const on = activeId === layer.id || activeId === 'params'
              return (
                <g key={`${layer.id}-${layer.labels[index]}`}>
                  <circle
                    cx={layer.x}
                    cy={y}
                    r="14"
                    fill={on ? '#FACC15' : '#1a1038'}
                    stroke={on ? '#FACC15' : '#a78bfa'}
                    strokeWidth="2"
                  />
                  <text
                    x={layer.x}
                    y={y + 28}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="8"
                    fontFamily="inherit"
                  >
                    {layer.id === 'hidden' ? '' : layer.labels[index]}
                  </text>
                </g>
              )
            }),
          )}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {parts.map((part) => (
          <button
            key={part.id}
            type="button"
            onClick={() => setActiveId(part.id)}
            className={`rounded-full border px-3 py-1.5 text-[11px] font-bold sm:text-xs ${
              part.id === activeId
                ? 'border-[#FACC15] bg-[#FACC15] text-[#0B1020]'
                : 'border-white/15 bg-white/5 text-white/80 hover:border-accent/40'
            }`}
          >
            {part.title}
          </button>
        ))}
      </div>

      {active && (
        <motion.p
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base"
        >
          {active.text}
        </motion.p>
      )}

      {section.example && (
        <p className="mt-3 rounded-xl border border-accent/30 bg-accent/10 p-3 text-xs leading-relaxed text-white/80 sm:text-sm">
          {section.example}
        </p>
      )}
    </SlideSectionFrame>
  )
}
