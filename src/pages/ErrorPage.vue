<template>
  <div class="error-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="error-page__main">
      <div class="error-page__content">
        <div class="error-page__icon" aria-hidden="true">
          <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="47" height="47" rx="23.5" fill="#E23F3F" fill-opacity="0.2"/>
            <rect width="47" height="47" rx="23.5" stroke="#E23F3F"/>
            <path d="M16 16L31 31M31 16L16 31" stroke="#E23F3F" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>

        <h1 class="error-page__title">Пост не найден</h1>

        <button class="error-page__btn" type="button" @click="handleRetry">
          <span class="error-page__btn-inner">
            <span class="error-page__btn-label">Попробовать еще раз</span>
            <img
              class="error-page__btn-icon"
              :src="iconReplySrc"
              alt=""
              width="22"
              height="22"
              decoding="async"
            />
          </span>
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import TopControls from '@/components/layout/TopControls.vue'
import iconReplySrc from '@/assets/icons/icon-reply.svg'

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function handleRetry() {
  router.push('/username')
}
</script>

<style scoped lang="scss">
.error-page {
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
    --back-color: #8d8d93;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --title-color: #262626;
    --back-color: #8d8d93;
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
    width: 100%;
    max-width: 334px;
  }

  &__icon {
    width: 47px;
    height: 47px;
    flex-shrink: 0;
    line-height: 0;
  }

  &__title {
    margin: 0;
    text-align: center;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.25;
    color: var(--title-color);
  }

  &__btn {
    width: 100%;
    min-height: 56px;
    padding: 0 22px;
    margin-top: 4px;
    background: linear-gradient(90deg, #ff6560 0%, #ffb26f 100%);
    box-shadow:
      0 6px 22px rgba(255, 101, 96, 0.45),
      0 2px 10px rgba(255, 178, 111, 0.35);
    border: none;
    border-radius: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: inherit;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      filter: brightness(1.03);
    }

    &:active {
      filter: brightness(0.96);
    }
  }

  &__btn-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  &__btn-label {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    line-height: 1.2;
  }

  &__btn-icon {
    flex-shrink: 0;
    display: block;
    width: 22px;
    height: 22px;
    object-fit: contain;
  }

  &__back {
    margin-top: 4px;
    padding: 8px 16px;
    background: none;
    border: none;
    cursor: pointer;
    text-align: center;

    span {
      font-size: 14px;
      color: var(--back-color);
    }
  }
}
</style>
