import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../../../i18n/useLanguage'
import SlideSectionFrame from '../SlideSectionFrame'
import CopyPromptButton from '../CopyPromptButton'

/** Laboratorio: esperimenti con prompt copiabile e domanda finale */
export default function LabSection({ section }) {
  const { ui } = useLanguage()
  const experiments = section.experiments ?? []
  const [activeId, setActiveId] = useState(experiments[0]?.id ?? null)
  const [revealed, setRevealed] = useState({})
  const [done, setDone] = useState({})
  const active = experiments.find((item) => item.id === activeId) ?? experiments[0]

  return (
    <SlideSectionFrame section={section}>
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {experiments.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold sm:text-xs ${
              item.id === active?.id
                ? 'border-[#FACC15] bg-[#FACC15] text-[#0B1020]'
                : 'border-white/15 bg-white/5 text-white/80'
            }`}
          >
            {index + 1}. {item.title}
          </button>
        ))}
      </div>

      {active && (
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg text-white">
              <span className="mr-2" aria-hidden="true">
                {active.emoji}
              </span>
              {active.title}
            </h3>
            <button
              type="button"
              onClick={() => setDone((prev) => ({ ...prev, [active.id]: !prev[active.id] }))}
              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-extrabold ${
                done[active.id]
                  ? 'border-green-400/50 bg-green-500/15 text-green-300'
                  : 'border-white/15 text-white/70'
              }`}
            >
              {done[active.id] ? section.doneLabel : section.tryLabel}
            </button>
          </div>

          <Info label={section.objectiveLabel} text={active.objective} />
          <Info label={section.instructionsLabel} text={active.instructions} />

          <div className="rounded-xl border border-accent/30 bg-black/30 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                {section.promptLabel}
              </p>
              <CopyPromptButton text={active.prompt} />
            </div>
            <p className="font-mono text-xs leading-relaxed text-white/90 sm:text-sm">{active.prompt}</p>
          </div>

          <Info label={ui.slides.expectedResult} text={active.expected} />

          <div className="rounded-xl border border-[#FACC15]/25 bg-[#FACC15]/5 p-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
              {ui.slides.finalQuestion}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{active.question}</p>
            <button
              type="button"
              onClick={() => setRevealed((prev) => ({ ...prev, [active.id]: !prev[active.id] }))}
              className="mt-2 text-xs font-extrabold uppercase tracking-wider text-[#FACC15] hover:underline"
            >
              {revealed[active.id] ? ui.slides.hideAnswer : ui.slides.showAnswer}
            </button>
            {revealed[active.id] && (
              <p className="mt-2 text-sm leading-relaxed text-white/80">{active.answer}</p>
            )}
          </div>
        </motion.div>
      )}
    </SlideSectionFrame>
  )
}

function Info({ label, text }) {
  return (
    <div>
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-white/50">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-white/85">{text}</p>
    </div>
  )
}
