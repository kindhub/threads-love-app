<template>
  <div class="theme-toggle" role="tablist" aria-label="Theme">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      class="theme-toggle__button"
      :class="{ 'theme-toggle__button--selected': item.value === modelValue }"
      @click="emit('update:modelValue', item.value)"
    >
      <BaseIcon :src="item.icon" alt="" size="sm" />
      <span>{{ item.label }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import moonIcon from '../../assets/icons/icon-theme-moon.svg'
import sunIcon from '../../assets/icons/icon-theme-sun.svg'
import BaseIcon from '../BaseIcon.vue'

defineProps<{
  modelValue: 'light' | 'dark'
}>()

const emit = defineEmits<{
  'update:modelValue': [value: 'light' | 'dark']
}>()

const items = [
  { value: 'light', label: 'Light', icon: sunIcon },
  { value: 'dark', label: 'Dark', icon: moonIcon },
] as const
</script>

<style scoped lang="scss">
.theme-toggle {
  display: inline-grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: var(--colors-surface);
  border: 1px solid var(--colors-border);
  backdrop-filter: blur(20px);

  &__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 74px;
    padding: 10px 12px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--colors-text-secondary);
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      color: var(--colors-text-primary);
      background: rgba(255, 255, 255, 0.22);
    }

    &:focus-visible {
      outline: none;
      box-shadow: var(--shadows-focus);
    }

    &:active {
      transform: scale(0.98);
    }

    &--selected {
      background: var(--gradients-primary);
      color: #fff;
      box-shadow: var(--shadows-soft);
    }
  }
}
</style>
