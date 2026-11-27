import { motion } from 'framer-motion'
import SlideSectionFrame from '../SlideSectionFrame'

function OsExamplesFooter({ examples }) {
  if (!examples?.systems?.length) return null

  return (
    <div className="border-t border-white/10 px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8 xl:px-12">
      <h3 className="font-display text-lg leading-tight text-white sm:text-2xl">{examples.title}</h3>
      {examples.intro && (
        <p className="mt-1 text-sm leading-relaxed text-white/75 sm:text-base">{examples.intro}</p>
      )}

      <div className="mt-4 grid gap-3 lg:grid-cols-2 lg:gap-4">
        {examples.systems.map((system, index) => {
          const yellow = system.accent === 'yellow'
          return (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className={`rounded-2xl border p-3 sm:rounded-3xl sm:p-5 ${
                yellow
                  ? 'border-[#FACC15]/30 bg-[#FACC15]/10'
                  : 'border-accent/30 bg-accent/10'
              }`}
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="text-2xl sm:text-3xl" role="img" aria-hidden="true">
                  {system.emoji}
                </span>
                <h4 className="font-display text-lg text-white sm:text-xl">{system.title}</h4>
              </div>

              <p className="text-[10px] font-extrabold uppercase tracking-wider text-white/50 sm:text-xs">
                {system.mouseTitle}
              </p>
              <ol className="mt-2 space-y-1.5">
                {system.mouseSteps?.map((step, stepIndex) => (
                  <li
                    key={step}
                    className="flex items-start gap-2 text-xs text-white/85 sm:text-sm"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold ${
                        yellow ? 'bg-[#FACC15] text-[#0B1020]' : 'bg-accent text-white'
                      }`}
                    >
                      {stepIndex + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-4 text-[10px] font-extrabold uppercase tracking-wider text-white/50 sm:text-xs">
                {system.terminalTitle}
              </p>
              {system.terminalOpen && (
                <p className="mt-1 text-xs font-semibold text-white/80 sm:text-sm">
                  {system.terminalOpen}
                </p>
              )}
              {system.commands && (
                <pre className="mt-2 overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-[11px] leading-relaxed text-[#FACC15] sm:text-xs">
                  {system.commands}
                </pre>
              )}
            </motion.div>
          )
        })}
      </div>

      {examples.note && (
        <div className="mt-4 rounded-xl border-2 border-[#FACC15]/40 bg-[#FACC15]/10 p-3 sm:rounded-2xl sm:p-4">
          <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">{examples.note}</p>
        </div>
      )}

      {examples.exercise && <SortExercise exercise={examples.exercise} />}
    </div>
  )
}

function SortExercise({ exercise }) {
  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-3 sm:mt-5 sm:rounded-3xl sm:p-5">
      <h3 className="font-display text-lg leading-tight text-white sm:text-2xl">{exercise.title}</h3>
      {exercise.intro && (
        <p className="mt-1 text-sm leading-relaxed text-white/75 sm:text-base">{exercise.intro}</p>
      )}

      <ul className="mt-3 space-y-1.5">
        {exercise.items?.map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs text-white/85 sm:text-sm">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {exercise.mouse && (
        <p className="mt-3 text-xs font-semibold text-white/80 sm:text-sm">{exercise.mouse}</p>
      )}

      {exercise.terminalTitle && (
        <p className="mt-4 text-[10px] font-extrabold uppercase tracking-wider text-white/50 sm:text-xs">
          {exercise.terminalTitle}
        </p>
      )}

      <div className="mt-2 grid gap-3 lg:grid-cols-2">
        {exercise.terminal?.map((system) => {
          const yellow = system.accent === 'yellow'
          return (
            <div
              key={system.id}
              className={`rounded-xl border p-3 ${
                yellow
                  ? 'border-[#FACC15]/30 bg-[#FACC15]/10'
                  : 'border-accent/30 bg-accent/10'
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xl" role="img" aria-hidden="true">
                  {system.emoji}
                </span>
                <h4 className="font-display text-base text-white">{system.title}</h4>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-[11px] leading-relaxed text-[#FACC15] sm:text-xs">
                {system.commands}
              </pre>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Albero cartelle + spiegazioni file/cartella */
export default function FolderTreeSection({ section }) {
  return (
    <SlideSectionFrame
      section={section}
      footer={section.osExamples ? <OsExamplesFooter examples={section.osExamples} /> : null}
    >
      {section.tree && (
        <div className="mb-4 overflow-x-auto rounded-2xl border border-accent/30 bg-accent/10 p-3 font-mono text-xs leading-relaxed text-white sm:mb-5 sm:p-5 sm:text-sm">
          <pre className="whitespace-pre">{section.tree}</pre>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
        {section.defs?.map((def, index) => (
          <motion.div
            key={def.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4"
          >
            <span className="text-2xl" role="img" aria-hidden="true">
              {def.emoji}
            </span>
            <h3 className="mt-2 text-sm font-extrabold text-white sm:text-base">{def.title}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-white/70 sm:text-xs md:text-sm">
              {def.text}
            </p>
          </motion.div>
        ))}
      </div>
    </SlideSectionFrame>
  )
}
