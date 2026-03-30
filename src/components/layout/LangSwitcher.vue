<template>
  <div
    ref="rootRef"
    class="lang-switcher"
    :class="{
      'lang-switcher--is-open': isOpen,
      'lang-switcher--light': theme === 'light',
    }"
    @keydown.escape="close"
  >
    <div class="lang-switcher__box">
      <button
        type="button"
        class="lang-switcher__current"
        :id="triggerId"
        :aria-expanded="isOpen"
        aria-haspopup="listbox"
        :aria-controls="listboxId"
        :aria-label="ariaLabelTrigger"
        @click.stop="toggleOpen"
      >
        <span class="lang-switcher__label">{{ currentShort }}</span>
        <span class="lang-switcher__chevron" aria-hidden="true">
          <svg
            class="lang-switcher__chevron-icon"
            :class="{ 'lang-switcher__chevron-icon--up': !chevronPointsDown }"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 9L12 15L18 9"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </button>

      <div
        v-show="isOpen"
        :id="listboxId"
        class="lang-switcher__listbox"
        role="listbox"
        :aria-labelledby="triggerId"
        tabindex="-1"
      >
        <button
          type="button"
          class="lang-switcher__option"
          role="option"
          :aria-selected="false"
          @click.stop="selectOther"
        >
          {{ otherShort }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId } from 'vue'

import { useAppLocale, type AppLocale } from '@/composables/useAppLocale'

withDefaults(
  defineProps<{
    theme?: 'dark' | 'light'
  }>(),
  {
    theme: 'dark',
  },
)

const { locale } = useAppLocale()
const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerId = useId()
const listboxId = useId()

const labels: Record<AppLocale, string> = {
  ru: 'РУ',
  kz: 'КЗ',
}

const currentShort = computed(() => labels[locale.value])
const otherLocale = computed<AppLocale>(() => (locale.value === 'ru' ? 'kz' : 'ru'))
const otherShort = computed(() => labels[otherLocale.value])

/** РУ — шеврон вниз; КЗ — вверх (закрыто и открыто, как на макете). */
const chevronPointsDown = computed(() => locale.value === 'ru')

const ariaLabelTrigger = computed(() =>
  locale.value === 'ru'
    ? 'Язык: русский, открыть выбор'
    : 'Язык: қазақша, открыть выбор',
)

function close() {
  isOpen.value = false
}

function toggleOpen() {
  isOpen.value = !isOpen.value
}

function selectOther() {
  locale.value = otherLocale.value
  isOpen.value = false
}

function onDocClick(e: MouseEvent) {
  const el = rootRef.value
  if (!el || el.contains(e.target as Node)) return
  close()
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
})
</script>

<style scoped lang="scss">
.lang-switcher {
  position: relative;
  z-index: 30;
  flex-shrink: 0;

  &__box {
    display: flex;
    flex-direction: column;
    min-width: 77px;
    border-radius: 16px;
    border: 1px solid #424242;
    background: #121212;
    overflow: hidden;
    transition:
      border-color 0.15s ease,
      background-color 0.15s ease;
  }

  &--light .lang-switcher__box {
    border-color: #d3d3d3;
    background: #e4e4e4;
  }

  &__current,
  &__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 31px;
    padding: 0 16px;
    gap: 6px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-family: inherit;
    text-align: left;

    &:focus-visible {
      outline: 2px solid #ff6560;
      outline-offset: 2px;
    }
  }

  &__current {
    color: #ffffff;
  }

  &--light &__current {
    color: #262626;
  }

  &__label,
  &__option {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.02em;
  }

  &__chevron {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #8d8d93;
  }

  &__chevron-icon {
    display: block;
    transition: transform 0.15s ease;

    &--up {
      transform: rotate(180deg);
    }
  }

  &--light &__chevron {
    color: #8d8d93;
  }

  &__listbox {
    display: flex;
    flex-direction: column;
  }

  &__option {
    justify-content: flex-start;
    color: #ffffff;
    border-top: 1px solid #2a2a2a;
    font-weight: 500;

    &:hover,
    &:focus-visible {
      background: rgba(255, 255, 255, 0.06);
    }
  }

  &--light &__option {
    color: #262626;
    border-top-color: #e8e8e8;

    &:hover,
    &:focus-visible {
      background: rgba(0, 0, 0, 0.04);
    }
  }

  &--is-open .lang-switcher__box {
    border-color: #555555;
  }

  &--light.lang-switcher--is-open .lang-switcher__box {
    border-color: #c0c0c0;
  }
}
</style>
