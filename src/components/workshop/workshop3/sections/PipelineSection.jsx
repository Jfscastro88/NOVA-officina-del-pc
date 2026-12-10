import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SlideSectionFrame from '../SlideSectionFrame'

/** Flusso cliccabile: addestramento, LLM e processi simili */
export default function PipelineSection({ section }) {
  const steps = section.steps ?? []
  const [activeId, setActiveId] = useState(steps[0]?.id ?? null)
  const active = steps.find((step) => step.id === activeId) ?? steps[0]
  const [picked, setPicked] = useState({})

  return (
    <SlideSectionFrame section={section}>
      <div className="flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]">
        {steps.map((step, index) => {
          const selected = step.id === active?.id
          return (
            <div key={step.id} className="flex shrink-0 items-center gap-2">
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                onClick={() => setActiveId(step.id)}
                className={`flex w-36 flex-col items-start rounded-2xl border px-3 py-3 text-left sm:w-40 ${
                  selected
                    ? 'border-[#FACC15]/60 bg-[#FACC15]/15'
                    : 'border-white/10 bg-white/5 hover:border-accent/40'
                }`}
              >
                <span className="text-xl" aria-hidden="true">
                  {step.emoji}
                </span>
                <span className="mt-1 text-[10px] font-extrabold text-[#FACC15]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-0.5 text-xs font-extrabold leading-snug text-white sm:text-sm">
                  {step.title}
                </span>
              </motion.button>
              {index < steps.length - 1 && (
                <ArrowRight size={16} className="shrink-0 text-[#FACC15]" />
              )}
            </div>
          )
        })}
      </div>

      {active?.text && (
        <p className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3 text-sm leading-relaxed text-white/85 sm:p-4 sm:text-base">
          {active.text}
        </p>
      )}

      {section.samples?.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#FACC15] sm:text-sm">
            {section.samplesTitle}
          </p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {section.samples.map((sample) => {
              const choice = picked[sample.id]
              const checked = choice !== undefined
              const right = checked && choice === sample.target
              return (
                <button
                  key={sample.id}
                  type="button"
                  aria-label={sample.label}
                  onClick={() =>
                    setPicked((prev) => ({
                      ...prev,
                      [sample.id]: prev[sample.id] === undefined ? true : !prev[sample.id],
                    }))
                  }
                  className={`rounded-xl border px-2 py-2 text-center transition-colors ${
                    !checked
                      ? 'border-white/10 bg-white/5 hover:border-accent/40'
                      : right
                        ? 'border-green-400/50 bg-green-500/15'
                        : 'border-red-400/40 bg-red-500/10'
                  }`}
                >
                  <span className="block text-2xl" aria-hidden="true">
                    {sample.emoji}
                  </span>
                  <span className="mt-1 block text-[10px] font-bold text-white/80">
                    {checked ? (choice ? section.sampleYes : section.sampleNo) : section.sampleAsk}
                  </span>
                </button>
              )
            })}
          </div>
          {section.samplesNote && (
            <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">{section.samplesNote}</p>
          )}
        </div>
      )}

      {section.note && (
        <p className="mt-4 rounded-xl border-2 border-[#FACC15]/40 bg-[#FACC15]/10 p-3 text-sm font-semibold leading-relaxed text-white sm:p-4">
          {section.note}
        </p>
      )}
    </SlideSectionFrame>
  )
}
