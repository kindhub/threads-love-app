<template>
  <div class="success-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="success-page__main">
      <div class="success-page__content">
        <div class="success-page__icon" aria-hidden="true">
          <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="47" height="47" rx="23.5" fill="#52E23F" fill-opacity="0.2"/>
            <rect width="47" height="47" rx="23.5" stroke="#52E23F"/>
            <path d="M15 23.5L20.5 29L32 18" stroke="#52E23F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <h1 class="success-page__title">Успех!</h1>

        <p class="success-page__desc">
          Твой профиль подтвержден! <br>Добро пожаловать.
        </p>

        <button class="success-page__btn" type="button" @click="handleContinue">
          <span>Признаться первым</span>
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

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function handleContinue() {
  router.push('/feed')
}
</script>

<style scoped lang="scss">
.success-page {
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
    line-height: 1.2;
    color: var(--title-color);
  }

  &__desc {
    margin: 0;
    text-align: center;
    font-size: 14px;
    line-height: 1.5;
    color: var(--desc-color);
    max-width: 290px;
  }

  &__btn {
    width: 100%;
    height: 55px;
    margin-top: 8px;
    background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
    box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
      0 1px 2px 0 #ff6a63;
    border: none;
    border-radius: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;

    span {
      font-size: 17px;
      font-weight: 600;
      color: #ffffff;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
