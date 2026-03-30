<template>
  <img :src="src" :alt="alt" class="base-icon" :class="[`base-icon--${size}`]" />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    src: string
    alt?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    alt: '',
    size: 'md',
  },
)
</script>

<style scoped lang="scss">
.base-icon {
  display: block;
  flex: 0 0 auto;

  &--sm {
    width: 16px;
    height: 16px;
  }

  &--md {
    width: 20px;
    height: 20px;
  }

  &--lg {
    width: 24px;
    height: 24px;
  }
}
</style>
