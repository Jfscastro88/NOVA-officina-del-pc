import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../../i18n/useLanguage'

export default function CopyPromptButton({ text }) {
  const { ui } = useLanguage()
  const [done, setDone] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.left = '-9999px'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setDone(true)
    window.setTimeout(() => setDone(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-3 py-1.5 text-[11px] font-extrabold text-[#FACC15] transition-colors hover:bg-[#FACC15]/25 sm:text-xs"
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      {done ? ui.slides.copied : ui.slides.copyPrompt}
    </button>
  )
}
