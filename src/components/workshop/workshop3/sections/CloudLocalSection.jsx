import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import SlideSectionFrame from '../SlideSectionFrame'

/** Confronto tra percorso cloud e percorso locale */
export default function CloudLocalSection({ section }) {
  const paths = section.paths ?? []
  const first = paths[0]?.steps?.[0]
  const [activeKey, setActiveKey] = useState(first ? `${paths[0].id}:${first.id}` : null)

  const active = paths
    .flatMap((path) => path.steps.map((step) => ({ ...step, pathId: path.id, pathTitle: path.title })))
    .find((step) => `${step.pathId}:${step.id}` === activeKey)

  return (
    <SlideSectionFrame section={section}>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {paths.map((path) => (
          <div
            key={path.id}
            className={`rounded-2xl border p-3 sm:p-4 ${
              path.id === 'local'
                ? 'border-[#FACC15]/30 bg-[#FACC15]/10'
                : 'border-accent/30 bg-accent/10'
            }`}
          >
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg text-white">
              <span aria-hidden="true">{path.emoji}</span>
              {path.title}
            </h3>
            <div className="flex flex-col items-stretch">
              {path.steps.map((step, index) => {
                const key = `${path.id}:${step.id}`
                const selected = key === activeKey
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setActiveKey(key)}
                      className={`w-full rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors ${
                        selected
                          ? 'border-[#FACC15] bg-[#0B1020]/70 text-white'
                          : 'border-white/10 bg-black/20 text-white/85 hover:border-white/30'
                      }`}
                    >
                      {step.title}
                    </button>
                    {index < path.steps.length - 1 && (
                      <ArrowDown size={16} className="my-1 text-[#FACC15]" />
                    )}
                  </div>
                )
              })}
            </div>
            {path.points?.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {path.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-white/80 sm:text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {active?.text && (
        <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-relaxed text-white/85 sm:p-4">
          <span className="font-extrabold text-[#FACC15]">{active.pathTitle}: </span>
          {active.text}
        </p>
      )}
    </SlideSectionFrame>
  )
}
