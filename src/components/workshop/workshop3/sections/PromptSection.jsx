import { useLanguage } from '../../../../i18n/useLanguage'
import SlideSectionFrame from '../SlideSectionFrame'
import CopyPromptButton from '../CopyPromptButton'

/** Quattro ingredienti del prompt e confronto tra richieste */
export default function PromptSection({ section }) {
  const { ui } = useLanguage()

  return (
    <SlideSectionFrame section={section}>
      <div className="grid gap-2 sm:grid-cols-2">
        {section.elements?.map((element, index) => (
          <div key={element.title} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
              {index + 1}. {element.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">{element.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <PromptCard label={ui.slides.promptGeneric} text={section.generic} muted />
        <PromptCard label={ui.slides.promptEffective} text={section.effective} />
      </div>

      {section.note && (
        <p className="mt-4 rounded-xl border-2 border-[#FACC15]/40 bg-[#FACC15]/10 p-3 text-sm font-semibold leading-relaxed text-white sm:p-4">
          {section.note}
        </p>
      )}
    </SlideSectionFrame>
  )
}

function PromptCard({ label, text, muted = false }) {
  return (
    <div
      className={`rounded-2xl border p-3 sm:p-4 ${
        muted ? 'border-white/10 bg-white/5' : 'border-[#FACC15]/40 bg-[#FACC15]/10'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15] sm:text-xs">
          {label}
        </p>
        {text && <CopyPromptButton text={text} />}
      </div>
      <p className="font-mono text-xs leading-relaxed text-white/90 sm:text-sm">“{text}”</p>
    </div>
  )
}
