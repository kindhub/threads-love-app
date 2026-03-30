<template>
  <div class="start-page" :data-theme="currentTheme">
    <!-- Background pattern + glow -->
    <BackgroundPattern :theme="currentTheme" :show-glow="false" />

    <!-- Top controls -->
    <TopControls
      :theme="currentTheme"
      @theme-toggle="toggleTheme"
    />

    <main class="start-page__main">
      <div class="start-page__hero">
        <div class="start-page__logo">
          <div
            v-if="currentTheme === 'dark'"
            class="start-page__logo-glow"
            aria-hidden="true"
          />
          <img
            class="start-page__logo-img"
            :src="logoSrc"
            alt=""
            width="67"
            height="63"
            decoding="async"
          />
        </div>
        <div class="start-page__heading">
          <span class="start-page__heading-main">Threads</span>
          <span class="start-page__heading-accent">&nbsp;Sezim</span>
        </div>
      </div>

      <div class="start-page__body">
        <p>Создай свою страницу и узнай, <br>что о тебе думают в Threads</p>
      </div>

      <div class="start-page__cta">
        <PrimaryButton label="Создать страницу признаний" @click="handleStart" />
      </div>
      <div class="start-page__note">
        <p>Это займет меньше 30 секунд</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logoSrc from '@/assets/logo.svg'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import TopControls from '@/components/layout/TopControls.vue'
import PrimaryButton from '@/components/actions/PrimaryButton.vue'

const router = useRouter()
const currentTheme = ref<'dark' | 'light'>('dark')

function toggleTheme() {
  currentTheme.value = currentTheme.value === 'dark' ? 'light' : 'dark'
}

function handleStart() {
  router.push('/username')
}
</script>

<style scoped lang="scss">
.start-page {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 390px;
  min-width: 0;
  margin-inline: auto;
  overflow-x: hidden;
  overflow-y: visible;
  min-height: 724px;
  display: flex;
  flex-direction: column;

  &[data-theme='dark'] {
    background: #000000;
    .start-page__heading-main { color: #ffd9ec; }
    .start-page__heading-accent { color: #ff6560; }
    .start-page__body p,
    .start-page__note p { color: #8d8d93; }
  }

  &[data-theme='light'] {
    background: #ffffff;
    .start-page__heading-main { color: #262626; }
    .start-page__heading-accent { color: #ff6560; }
    .start-page__body p,
    .start-page__note p { color: #8d8d93; }
  }

  // Первый контент — 128px от верха экрана; по горизонтали по центру
  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding: 128px 28px calc(24px + var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
    box-sizing: border-box;
    z-index: 2;
  }

  &__hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  &__logo {
    position: relative;
    flex-shrink: 0;
    width: 67px;
    height: 63px;
  }

  &__logo-glow {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 0;
    width: 64px;
    height: 64px;
    margin: -32px 0 0 -32px;
    border-radius: 50%;
    background: #ffd9ec;
    opacity: 0.26;
    filter: blur(18px);
    pointer-events: none;
  }

  &__logo-img {
    position: relative;
    z-index: 1;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__heading {
    text-align: center;
    white-space: nowrap;

    &-main {
      font-size: 40px;
      font-weight: 700;
      line-height: 1.1;
    }

    &-accent {
      font-size: 40px;
      font-weight: 700;
      line-height: 1.1;
    }
  }

  &__body {
    width: 100%;
    margin-top: 8px;
    text-align: center;
    padding: 0 28px;
    box-sizing: border-box;

    p {
      color: #8d8d93;
      font-size: 12px;
      line-height: 1.5;
    }
  }

  &__cta {
    margin-top: 24px;
    display: flex;
    justify-content: center;
    width: 100%;
  }

  &__note {
    margin-top: 24px;
    width: 100%;
    text-align: center;
    padding: 0 28px;
    box-sizing: border-box;

    p {
      font-size: 12px;
      line-height: 1.5;
      color: #8d8d93;
    }
  }
}
</style>
