import { Monitor, FolderOpen, Globe, Terminal, Download } from 'lucide-react'
import { useLanguage } from '../../../i18n/useLanguage'
import { posters } from '../../../i18n/posters'

const LAYOUT_COLORS = [
  '#0891b2',
  '#ca8a04',
  '#e11d48',
  '#16a34a',
  '#2563eb',
  '#7c3aed',
  '#65a30d',
  '#d97706',
  '#ea580c',
  '#db2777',
  '#0284c7',
  '#4f46e5',
  '#a16207',
]

function usePosterCopy(key) {
  const { lang } = useLanguage()
  return (posters[lang] ?? posters.en)[key]
}

export function PcLayoutPoster() {
  const copy = usePosterCopy('layout')

  return (
    <div
      className="@container flex h-full w-full flex-col overflow-hidden bg-white p-[2.2cqw] text-[#1a1033]"
      style={{ containerType: 'inline-size' }}
    >
      <p className="shrink-0 font-extrabold uppercase tracking-wide text-[#5b21b6] [font-size:clamp(9px,2.6cqw,18px)]">
        {copy.title}
      </p>
      <div className="mt-[1.5cqw] grid min-h-0 flex-1 grid-cols-[0.72fr_1.28fr] gap-[1.6cqw]">
        <img
          src="/images/hero/caseopen.jpg"
          alt=""
          className="h-full w-full rounded-[1.2cqw] object-cover"
        />
        <ul className="grid min-h-0 grid-cols-2 content-between gap-x-[1.4cqw] gap-y-[0.6cqw]">
          {copy.parts.map((part, index) => (
            <li key={part.title} className="min-w-0">
              <p
                className="truncate font-extrabold leading-tight [font-size:clamp(8px,1.85cqw,14px)]"
                style={{ color: LAYOUT_COLORS[index] }}
              >
                {part.title}
              </p>
              <p className="truncate leading-tight text-[#1a1033]/70 [font-size:clamp(7px,1.45cqw,12px)]">
                {part.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function CompatibilityPoster() {
  const copy = usePosterCopy('compatibility')

  return (
    <div
      className="@container flex h-full w-full flex-col overflow-hidden bg-[#10081f] p-[2cqw] text-white"
      style={{ containerType: 'inline-size' }}
    >
      <div className="shrink-0">
        <p className="font-extrabold uppercase tracking-wide text-[#facc15] [font-size:clamp(8px,1.7cqw,13px)]">
          {copy.kicker}
        </p>
        <p className="font-extrabold leading-tight [font-size:clamp(11px,2.8cqw,22px)]">{copy.title}</p>
        <p className="mt-[0.4cqw] text-white/70 [font-size:clamp(8px,1.6cqw,13px)]">{copy.lead}</p>
      </div>
      <ul className="mt-[1.4cqw] grid min-h-0 flex-1 grid-cols-2 content-between gap-x-[1.6cqw] gap-y-[0.7cqw]">
        {copy.rows.map((row) => (
          <li key={row.part} className="min-w-0 rounded-[1cqw] bg-white/10 px-[1.2cqw] py-[0.7cqw]">
            <p className="truncate font-extrabold leading-tight text-white [font-size:clamp(8px,1.8cqw,15px)]">
              {row.part}
            </p>
            <p className="truncate leading-tight text-white/65 [font-size:clamp(7px,1.35cqw,12px)]">{row.rule}</p>
            <p className="mt-[0.3cqw] flex min-w-0 gap-[1cqw] leading-tight [font-size:clamp(7px,1.3cqw,12px)]">
              <span className="truncate font-bold text-emerald-300">
                {copy.yes}: {row.yes}
              </span>
              <span className="truncate font-bold text-rose-300">
                {copy.no}: {row.no}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const WINDOWS_ICONS = [Monitor, FolderOpen, Globe, Terminal, Download]

export function WindowsLinuxPoster() {
  const copy = usePosterCopy('windows')

  return (
    <div
      className="@container flex h-full w-full flex-col overflow-hidden bg-[#070b16] text-white"
      style={{ containerType: 'inline-size' }}
    >
      <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-[1cqw] px-[2cqw] pt-[1.6cqw]">
        <p className="text-end font-extrabold text-[#60a5fa] [font-size:clamp(11px,2.8cqw,22px)]">Windows 11</p>
        <span className="rounded-full bg-[#facc15] px-[1.2cqw] py-[0.3cqw] font-extrabold text-[#1a1033] [font-size:clamp(8px,1.6cqw,13px)]">
          VS
        </span>
        <p className="font-extrabold text-[#4ade80] [font-size:clamp(11px,2.8cqw,22px)]">Linux Mint</p>
      </div>
      <p className="shrink-0 px-[2cqw] pt-[0.6cqw] text-center text-white/70 [font-size:clamp(8px,1.6cqw,13px)]">
        {copy.kicker}
      </p>
      <ul className="grid min-h-0 flex-1 content-between gap-[0.8cqw] px-[2.2cqw] py-[1.4cqw]">
        {copy.rows.map((row, index) => {
          const Icon = WINDOWS_ICONS[index]
          return (
            <li key={row.title} className="flex min-w-0 items-center gap-[1.2cqw]">
              <Icon className="size-[2.2cqw] min-h-3.5 min-w-3.5 shrink-0 text-[#facc15]" aria-hidden="true" />
              <span className="shrink-0 font-extrabold [font-size:clamp(9px,1.9cqw,16px)]">{row.title}</span>
              <span className="min-w-0 text-white/75 [font-size:clamp(8px,1.6cqw,14px)]">{row.text}</span>
            </li>
          )
        })}
      </ul>
      <p className="shrink-0 bg-white/5 px-[2cqw] py-[1cqw] text-center text-white/80 [font-size:clamp(7px,1.45cqw,12px)]">
        {copy.footer}
      </p>
    </div>
  )
}
