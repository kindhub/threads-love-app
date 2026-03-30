<template>
  <div class="link-ready-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" :show-glow="false" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="link-ready-page__main">
      <div class="link-ready-page__hero">
        <div class="link-ready-page__logo">
          <div
            v-if="theme === 'dark'"
            class="link-ready-page__logo-glow"
            aria-hidden="true"
          />
          <img
            class="link-ready-page__logo-img"
            :src="logoSrc"
            alt=""
            width="67"
            height="63"
            decoding="async"
          />
        </div>
        <h1 class="link-ready-page__heading">
          Твоя
          <span class="link-ready-page__heading-accent">ссылка</span> готова 🔗
        </h1>
        <p class="link-ready-page__subtitle">
          Опубликуй пост — и начнёшь <br />получать анонимные признания
        </p>
      </div>

      <div class="link-ready-page__card">
        <div class="link-ready-page__card-intro">
          <p class="link-ready-page__card-title">
            К {{ deadlineLabel }}
            <span class="link-ready-page__card-title-accent">принимаю</span><br />
            <span class="link-ready-page__card-title-accent">признания</span>
          </p>
          <p class="link-ready-page__card-sub">
            Отправить можно здесь 👇
          </p>
        </div>

        <div class="link-ready-page__url-bar">
          <span class="link-ready-page__url-text">threads.love/someone-special</span>
          <button
            class="link-ready-page__url-copy"
            type="button"
            aria-label="Скопировать ссылку"
            @click="copyLink"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3.33337 10H2.66671C2.31309 10 1.97395 9.85952 1.72391 9.60948C1.47386 9.35943 1.33337 9.02029 1.33337 8.66667V2.66667C1.33337 2.31305 1.47386 1.97391 1.72391 1.72386C1.97395 1.47381 2.31309 1.33333 2.66671 1.33333H8.66671C9.02033 1.33333 9.35947 1.47381 9.60952 1.72386C9.85956 1.97391 10.0001 2.31305 10.0001 2.66667V3.33333M7.33337 6H13.3334C14.0697 6 14.6667 6.59695 14.6667 7.33333V13.3333C14.6667 14.0697 14.0697 14.6667 13.3334 14.6667H7.33337C6.59699 14.6667 6.00004 14.0697 6.00004 13.3333V7.33333C6.00004 6.59695 6.59699 6 7.33337 6Z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <p class="link-ready-page__hashtag">{{ campaignHashtag }}</p>

        <button
          class="link-ready-page__btn-primary"
          type="button"
          @click="handleShare"
        >
          <span class="link-ready-page__btn-primary-logo" aria-hidden="true">
            <img
              :src="threadsLogoSrc"
              alt=""
              width="22"
              height="22"
              decoding="async"
            />
          </span>
          <span class="link-ready-page__btn-primary-label">Поделиться в Threads</span>
          <img
            class="link-ready-page__btn-primary-external"
            :src="externalLinkIconSrc"
            alt=""
            width="18"
            height="18"
            decoding="async"
            aria-hidden="true"
          />
        </button>

        <button
          class="link-ready-page__btn-secondary"
          type="button"
          @click="handleContinue"
        >
          <span>Я опубликовал пост</span>
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import logoSrc from "@/assets/logo.svg";
import threadsLogoSrc from "@/assets/threads-logo.svg";
import externalLinkIconSrc from "@/assets/icons/icon-external-link.svg";
import BackgroundPattern from "@/components/layout/BackgroundPattern.vue";
import TopControls from "@/components/layout/TopControls.vue";

const router = useRouter();
const theme = ref<"dark" | "light">("dark");

/** Дата дедлайна для текста в карточке (можно заменить на проп/стейт с бэка) */
const deadlineLabel = "15 апреля";
const campaignHashtag = "#КозыКорпешБаянСулу";

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
}

function copyLink() {
  // demo only
}

function handleShare() {
  // demo only
}

function handleContinue() {
  router.push("/card-preview");
}
</script>

<style scoped lang="scss">
.link-ready-page {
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

  &[data-theme="dark"] {
    background: #000000;
    --heading: #ffd9ec;
    --subtitle: #8d8d93;
    --card-bg: #121212;
    --card-title: #ffffff;
    --url-bar-bg: #0d0d0d;
    --url-bar-border: rgba(255, 255, 255, 0.08);
    --url-icon: #8d8d93;
    --btn-secondary-bg: #1b1b1b;
    --btn-secondary-border: #3a3a3a;
    --btn-secondary-text: #ffffff;
    --accent: #ff6560;
  }

  &[data-theme="light"] {
    background: #ffffff;
    --heading: #262626;
    --subtitle: #8d8d93;
    --card-bg: #e4e4e4;
    --card-title: #262626;
    --url-bar-bg: #e4e4e4;
    --url-bar-border: rgba(0, 0, 0, 0.08);
    --url-icon: #6b6b6b;
    --btn-secondary-bg: #c2c2c2;
    --btn-secondary-border: #ffffff;
    --btn-secondary-text: #ffffff;
    --accent: #ff6560;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 72px 28px calc(24px + var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
    box-sizing: border-box;
    z-index: 2;
  }

  &__hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  &__logo {
    position: relative;
    width: 67px;
    height: 63px;
    flex-shrink: 0;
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
    margin: 0;
    text-align: center;
    font-size: 40px;
    font-weight: 700;
    line-height: 1.15;
    color: var(--heading);
  }
  &__heading-accent {
    color: var(--accent);
  }

  &__subtitle {
    margin: 0;
    text-align: center;
    font-size: 13px;
    line-height: 1.5;
    color: var(--subtitle);
    max-width: 280px;
  }

  &__card {
    width: 100%;
    max-width: 332px;
    margin-top: 8px;
    background: var(--card-bg);
    border-radius: 24px;
    padding: 32px 16px 16px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  &__card-intro {
    text-align: center;
    display: flex;
    flex-direction: column;
  }

  &__card-title {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.35;
    color: var(--card-title);
  }

  &__card-title-accent {
    color: var(--accent);
  }

  &__card-sub {
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
    color: #8d8d93;
  }

  &__url-bar {
    height: 36px;
    background: var(--url-bar-bg);
    border: 1px solid var(--url-bar-border);
    border-radius: 12px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    gap: 10px;
    box-sizing: border-box;
  }

  &__url-text {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    color: #8d8d93;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__url-copy {
    color: var(--url-icon);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    flex-shrink: 0;
    line-height: 0;

    &:active {
      opacity: 0.7;
    }
  }

  &__hashtag {
    margin: 0;
    text-align: center;
    font-size: 12px;
    line-height: 1.65;
    font-weight: 500;
    color: #8D8D93;
  }

  &__btn-primary {
    width: 100%;
    height: 56px;
    padding: 0 14px 0 12px;
    box-sizing: border-box;
    background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
    box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
      0 1px 2px 0 #ff6a63;
    border: none;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    &:active {
      opacity: 0.92;
    }
  }

  &__btn-primary-logo {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    img {
      display: block;
      width: 22px;
      height: 22px;
      object-fit: contain;
    }
  }

  &__btn-primary-label {
    justify-self: center;
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
    text-align: center;
    padding: 0 4px;
  }

  &__btn-primary-external {
    flex-shrink: 0;
    justify-self: end;
    display: block;
    width: 18px;
    height: 18px;
    object-fit: contain;
  }

  &__btn-secondary {
    width: 100%;
    height: 56px;
    background: var(--btn-secondary-bg);
    border: 1px solid var(--btn-secondary-border);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-sizing: border-box;

    span {
      font-size: 16px;
      font-weight: 600;
      color: var(--btn-secondary-text);
    }

    &:active {
      opacity: 0.85;
    }
  }
}
</style>
