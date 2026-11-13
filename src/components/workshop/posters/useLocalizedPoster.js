import { useLanguage } from '../../../i18n/useLanguage'
import { CompatibilityPoster, PcLayoutPoster, WindowsLinuxPoster } from './LocalizedPoster'

const POSTER_SRC = {
  '/images/hardware/computerlayout.png': PcLayoutPoster,
  '/images/hardware/compatible.png': CompatibilityPoster,
  '/images/system/windowsvslinux.png': WindowsLinuxPoster,
}

export function useLocalizedPoster(src) {
  const { lang } = useLanguage()
  if (!src || lang === 'it') return null
  return POSTER_SRC[src] ?? null
}
