<template>
  <div class="loading-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="loading-page__main">
      <div class="loading-page__content">
        <div class="loading-page__spinner" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="28" r="26" stroke="#FFD9EC" stroke-opacity="0.15" stroke-width="3"/>
            <circle
              class="loading-page__arc"
              cx="28"
              cy="28"
              r="26"
              stroke="url(#spinner-grad)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-dasharray="163"
              stroke-dashoffset="100"
            />
            <defs>
              <linearGradient id="spinner-grad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="8.96%" stop-color="#FEAE97"/>
                <stop offset="54.39%" stop-color="#FF6761"/>
                <stop offset="93.34%" stop-color="#FFB26F"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        <p class="loading-page__title">Проверяем твой пост...</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import TopControls from '@/components/layout/TopControls.vue'

const theme = ref<'dark' | 'light'>('dark')



function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<style scoped lang="scss">
.loading-page {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 390px;
  min-width: 0;
  margin-inline: auto;
  overflow-x: hidden;
  overflow-y: visible;
  min-height: 724px;

  &[data-theme='dark'] {
    background: #000000;
    --title-color: #ffd9ec;
    --desc-color: #8d8d93;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --title-color: #262626;
    --desc-color: #8d8d93;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px 28px calc(32px + var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
    box-sizing: border-box;
    z-index: 2;
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 320px;
  }

  &__spinner {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
    line-height: 0;
  }

  &__arc {
    animation: spin 1.2s linear infinite;
    transform-origin: 28px 28px;
  }

  &__title {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--title-color);
    text-align: center;
  }

  &__desc {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--desc-color);
    text-align: center;
    padding: 0 22px;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
