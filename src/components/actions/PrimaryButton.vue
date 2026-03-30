<template>
  <button
    class="primary-button"
    :class="{ 'primary-button--disabled': disabled }"
    :disabled="disabled"
    @click="$emit('click')"
    v-bind="$attrs"
  >
    <span class="primary-button__text">{{ label }}</span>
    <svg
      v-if="showArrow"
      class="primary-button__arrow"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 10H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10 4L16 10L10 16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    disabled?: boolean
    showArrow?: boolean
  }>(),
  {
    label: 'Продолжить',
    disabled: false,
    showArrow: true,
  },
)

defineEmits<{
  (e: 'click'): void
}>()
</script>

<style scoped lang="scss">
.primary-button {
  // From SVG: x=28, y=326, w=334, h=56, rx=16
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: 334px;
  min-height: 56px;
  height: 56px;
  border-radius: 16px;
  border: none;
  background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
  box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
    0 1px 2px 0 #ff6a63;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.92;
  }

  &:active {
    opacity: 0.85;
    transform: scale(0.99);
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &__text {
    font-size: 17px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: -0.01em;
  }

  &__arrow {
    flex-shrink: 0;
  }
}
</style>
