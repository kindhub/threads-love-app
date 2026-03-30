import { ref, watch } from 'vue'

export type AppLocale = 'ru' | 'kz'

const STORAGE_KEY = 'threads-love-locale'

function readStored(): AppLocale {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'kz' ? 'kz' : 'ru'
  } catch {
    return 'ru'
  }
}

function getInitial(): AppLocale {
  if (typeof window === 'undefined') return 'ru'
  return readStored()
}

const locale = ref<AppLocale>(getInitial())

watch(
  locale,
  (v) => {
    try {
      localStorage.setItem(STORAGE_KEY, v)
    } catch {
      /* ignore */
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = v === 'kz' ? 'kk' : 'ru'
    }
  },
  { immediate: true },
)

export function useAppLocale() {
  return { locale }
}
