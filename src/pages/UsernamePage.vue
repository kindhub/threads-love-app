<template>
  <div class="username-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" :show-glow="false" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="username-page__main">
      <div class="username-page__hero">
        <div class="username-page__logo">
          <div
            v-if="theme === 'dark'"
            class="username-page__logo-glow"
            aria-hidden="true"
          />
          <img
            class="username-page__logo-img"
            :src="logoSrc"
            alt=""
            width="67"
            height="63"
            decoding="async"
          />
        </div>
        <div class="username-page__heading">
          <span class="username-page__heading-main">Введи свой</span>
          <span class="username-page__heading-accent"> username </span>
          <span class="username-page__heading-main">в Threads</span>
        </div>
      </div>

      <p class="username-page__subtitle">
        Мы привяжем к нему страницу <br>с анонимными признаниями
      </p>

      <div class="username-page__input-wrap">
        <input
          v-model="username"
          class="username-page__input"
          type="text"
          placeholder="@твой_username"
          autocomplete="off"
          spellcheck="false"
        />
      </div>

      <div class="username-page__cta">
        <PrimaryButton label="Продолжить" @click="handleContinue" />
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
const theme = ref<'dark' | 'light'>('dark')
const username = ref('@threads.love')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function handleContinue() {
  router.push('/loading')
}
</script>

<style scoped lang="scss">
.username-page {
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
    --heading-main: #ffd9ec;
    --heading-accent: #ff6560;
    --subtitle: #8d8d93;
    --input-bg: #212121;
    --input-border: #424242;
    --input-text: #ffffff;
    --input-placeholder: #8d8d93;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --heading-main: #262626;
    --heading-accent: #ff6560;
    --subtitle: #8d8d93;
    --input-bg: #e4e4e4;
    --input-border: #d3d3d3;
    --input-text: #262626;
    --input-placeholder: #8d8d93;
  }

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
    line-height: 1.1;

    &-main {
      font-size: 40px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--heading-main);
    }

    &-accent {
      font-size: 40px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--heading-accent);
    }
  }
  
  &__subtitle {
    width: 100%;
    margin-top: 24px;
    text-align: center;
    font-size: 13px;
    line-height: 1.5;
    color: var(--subtitle);
    box-sizing: border-box;
  }

  &__input-wrap {
    width: 100%;
    max-width: 334px;
    margin-top: 24px;
    height: 54px;
    box-sizing: border-box;
  }

  &__input {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    background: var(--input-bg);
    border: 1px solid var(--input-border);
    border-radius: 16px;
    padding: 0 20px;
    font-size: 16px;
    font-weight: 400;
    color: var(--input-text);
    outline: none;

    &::placeholder {
      color: var(--input-placeholder);
    }

    &:focus {
      border-color: #ff6560;
    }
  }

  &__cta {
    margin-top: 24px;
    display: flex;
    justify-content: center;
    width: 100%;
  }
}
</style>