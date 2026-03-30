<template>
  <div class="card-preview-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="card-preview-page__main">
      <button
        type="button"
        class="card-preview-page__header-btn"
        :aria-expanded="styleModalOpen"
        aria-haspopup="dialog"
        aria-controls="card-style-picker-dialog"
        @click="styleModalOpen = true"
      >
        <span class="card-preview-page__subtitle">Выбрать стиль</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            class="card-preview-page__header-pin"
            d="M7.99992 1.79333L11.7733 5.56667C12.5195 6.31241 13.0278 7.26271 13.2339 8.29737C13.4399 9.33203 13.3345 10.4046 12.9309 11.3793C12.5274 12.3541 11.8438 13.1872 10.9667 13.7734C10.0895 14.3596 9.05824 14.6725 8.00326 14.6725C6.94828 14.6725 5.91699 14.3596 5.03985 13.7734C4.16272 13.1872 3.47913 12.3541 3.07557 11.3793C2.672 10.4046 2.56659 9.33203 2.77266 8.29737C2.97873 7.26271 3.48703 6.31241 4.23326 5.56667L7.99992 1.79333Z"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div class="card-preview-page__card" :style="cardBackgroundStyle">
        <div class="card-preview-page__card-top">
          <p class="card-preview-page__card-name">Threads Sezim</p>
        </div>
        <div class="card-preview-page__card-body">
          <p class="card-preview-page__card-kind">Анонимное признание</p>
          <p class="card-preview-page__card-message">
            Как думаешь, мы могли бы все начать заново?
          </p>
        </div>
        <div class="card-preview-page__card-footer">
          <a
            class="card-preview-page__card-link"
            href="https://t.me/mahabbat_bot"
            target="_blank"
            rel="noopener noreferrer"
          >t.me/mahabbat_bot</a>
          <img
            class="card-preview-page__card-pattern"
            :src="patternLogoSrc"
            alt=""
            width="32"
            height="35"
            decoding="async"
          />
        </div>
      </div>

      <div class="card-preview-page__hint">
        <p
          class="card-preview-page__hint-line card-preview-page__hint-line--muted"
        >
        Хочешь узнать, кто это? Поделись признанием <br>в Threads
        </p>
      </div>

      <div class="card-preview-page__actions">
        <button
          class="card-preview-page__btn-primary"
          type="button"
          @click="handleShare"
        >
          <span class="card-preview-page__btn-primary-logo" aria-hidden="true">
            <img
              :src="threadsLogoSrc"
              alt=""
              width="22"
              height="22"
              decoding="async"
            />
          </span>
          <span class="card-preview-page__btn-primary-label"
            >Поделиться в Threads</span
          >
          <img
            class="card-preview-page__btn-primary-external"
            :src="externalLinkIconSrc"
            alt=""
            width="24"
            height="24"
            decoding="async"
            aria-hidden="true"
          />
        </button>
        <button
          class="card-preview-page__btn-secondary"
          type="button"
          @click="handleDownload"
        >
          <span class="card-preview-page__btn-secondary-label">
            Скачать
          </span>
          <img
            class="card-preview-page__btn-secondary-icon"
            :src="downloadIconSrc"
            alt=""
            width="24"
            height="24"
            decoding="async"
            aria-hidden="true"
          />
        </button>
      </div>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />

    <CardStylePickerModal
      v-model="cardStyleId"
      :open="styleModalOpen"
      :theme="theme"
      @update:open="styleModalOpen = $event"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import patternLogoSrc from "@/assets/pattern-logo.svg";
import threadsLogoSrc from "@/assets/threads-logo.svg";
import externalLinkIconSrc from "@/assets/icons/icon-external-link.svg";
import downloadIconSrc from "@/assets/icons/icon-download.svg";
import BackgroundPattern from "@/components/layout/BackgroundPattern.vue";
import BottomNav from "@/components/layout/BottomNav.vue";
import TopControls from "@/components/layout/TopControls.vue";
import CardStylePickerModal from "@/components/CardStylePickerModal.vue";
import {
  cardStyleImageUrl,
  DEFAULT_CARD_STYLE_ID,
  type CardStyleId,
} from "@/data/cardStyles";

const theme = ref<"dark" | "light">("dark");
const styleModalOpen = ref(false);
const cardStyleId = ref<CardStyleId>(DEFAULT_CARD_STYLE_ID);

const cardBackgroundStyle = computed(() => {
  const src = cardStyleImageUrl(cardStyleId.value);
  return {
    backgroundColor: theme.value === "light" ? "#e4e4e4" : "#121212",
    backgroundImage: `url('${src}')`,
    backgroundSize: "100% 100%",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
  };
});

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
}
const activeTab = ref("home");

function handleShare() {
  // demo
}

function handleDownload() {
  // demo
}
</script>

<style scoped lang="scss">
.card-preview-page {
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
    --title: #ffffff;
    --subtitle: rgba(255, 255, 255, 0.5);
    --hint-muted: #8d8d93;
  }

  &[data-theme="light"] {
    background: #ffffff;
    --title: #262626;
    --subtitle: rgba(38, 38, 38, 0.55);
    --hint-muted: #8d8d93;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 72px 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
  }

  &__header-btn {
    flex-shrink: 0;
    margin: 0 0 18px;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    width: 100%;
    text-align: right;
    font-family: inherit;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 2px solid #ff6761;
      outline-offset: 3px;
      border-radius: 8px;
    }

    &:active {
      opacity: 0.85;
    }
  }

  &__subtitle {
    margin: 0;
    max-width: 320px;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.45;
    color: var(--subtitle);
  }

  &__header-pin {
    stroke: var(--subtitle);
    fill: none;
  }

  &__card {
    flex-shrink: 0;
    width: 100%;
    max-width: 338px;
    align-self: center;
    height: 276px;
    min-height: 276px;
    border-radius: 16px;
    padding: 24px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
      0 1px 2px 0 #ff6a63;
  }

  &__card-top {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    min-width: 0;
  }
  &__card-body {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  &__card-name {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    color: #ffffff;
  }

  &__card-kind {
    margin: 6px 0 0;
    font-size: 12px;
    font-weight: 400;
    line-height: 1.35;
    color: rgba(255, 255, 255, 0.5);
  }

  &__card-message {
    max-width: 100%;
    font-size: 24px;
    font-weight: 600;
    line-height: 1.45;
    color: #ffffff;
  }

  &__card-footer {
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    width: 100%;
    min-width: 0;
  }

  &__card-link {
    font-size: 12px;
    font-weight: 400;
    line-height: 1.3;
    color: #ffffff;
    opacity: 0.5;
    text-decoration: underline;
    text-underline-offset: 2px;
    flex-shrink: 0;

    &:hover {
      color: rgba(255, 255, 255, 0.9);
    }

    &:active {
      opacity: 0.85;
    }
  }

  &__card-pattern {
    display: block;
    width: 32px;
    height: 35px;
    flex-shrink: 0;
    object-fit: contain;
    align-self: flex-end;
  }

  &__hint {
    flex-shrink: 0;
    width: 100%;
    max-width: 338px;
    align-self: center;
    margin-top: 24px;
    margin-bottom: 0px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__hint-line {
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
    text-align: center;
  }

  &__hint-line--primary {
    color: #ffffff;
  }

  &__hint-line--muted {
    color: var(--hint-muted);
  }

  &[data-theme="light"] &__hint-line--primary {
    color: #262626;
  }

  &__actions {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    max-width: 338px;
    align-self: center;
    margin-top: 24px;
  }

  &__btn-primary {
    width: 100%;
    height: 56px;
    padding: 0 14px;
    box-sizing: border-box;
    border: none;
    border-radius: 16px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
    box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
      0 1px 2px 0 #ff6a63;

    &:active {
      opacity: 0.92;
    }
  }

  &__btn-primary-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    img {
      display: block;
      object-fit: contain;
    }
  }

  &__btn-primary-label {
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
    text-align: center;
    justify-self: center;
    padding: 0 4px;
  }

  &__btn-primary-external {
    display: block;
  }

  &__btn-secondary {
    position: relative;
    width: 100%;
    height: 55px;
    padding: 0 20px;
    box-sizing: border-box;
    background: #1b1b1b;
    border: 1px solid #2f2f2f;
    border-radius: 15.5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    &:active {
      opacity: 0.88;
    }
  }

  &__btn-secondary-label {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    text-align: center;
    line-height: 1.25;
  }

  &__btn-secondary-icon {
    display: block;
  }

  &[data-theme="light"] &__btn-secondary {
    background: #e4e4e4;
    border-color: #d3d3d3;
  }

  &[data-theme="light"] &__btn-secondary-label {
    color: #262626;
  }

  &[data-theme="light"] &__btn-secondary-icon {
    filter: invert(1);
  }
}
</style>
