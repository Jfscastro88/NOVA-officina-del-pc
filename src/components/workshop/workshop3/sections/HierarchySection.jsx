import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SlideSectionFrame from '../SlideSectionFrame'

/** Schema AI → Machine Learning → Deep Learning */
export default function HierarchySection({ section }) {
  const levels = section.levels ?? []
  const [activeId, setActiveId] = useState(levels[0]?.id ?? null)
  const active = levels.find((level) => level.id === activeId) ?? levels[0]

  return (
    <SlideSectionFrame section={section}>
      <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#FACC15] sm:text-xs">
        {levels.map((level, index) => (
          <span key={level.id} className="inline-flex items-center gap-1.5">
            {index > 0 && <ArrowRight size={14} className="text-white/40" />}
            {level.short}
          </span>
        ))}
      </div>

      <div className="space-y-2">
        {levels.map((level, index) => {
          const selected = level.id === active?.id
          return (
            <motion.button
              key={level.id}
              type="button"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveId(level.id)}
              className="block w-full rounded-2xl border px-4 py-3 text-left transition-colors"
              style={{
                marginLeft: `${index * 0.75}rem`,
                width: `calc(100% - ${index * 0.75}rem)`,
                borderColor: selected ? 'rgba(250,204,21,0.55)' : 'rgba(167,139,250,0.35)',
                background: selected ? 'rgba(250,204,21,0.12)' : 'rgba(124,58,237,0.12)',
              }}
            >
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                {level.short}
              </span>
              <span className="mt-0.5 block text-sm font-extrabold text-white sm:text-base">
                {level.title}
              </span>
            </motion.button>
          )
        })}
      </div>

      {active && (
        <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-relaxed text-white/85 sm:p-4 sm:text-base">
          {active.text}
        </p>
      )}
    </SlideSectionFrame>
  )
}
