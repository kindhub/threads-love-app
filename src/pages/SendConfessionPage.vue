<template>
  <div class="send-confession-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="send-confession-page__main">
      <header class="send-confession-page__header">
        <h1 class="send-confession-page__title">Отправка <span class="send-confession-page__title-highlight">признания</span> 💬</h1>
      </header>

      <div
        class="send-confession-page__field send-confession-page__field--username"
      >
        <span class="send-confession-page__at" aria-hidden="true">@</span>
        <input
          :value="toUsername"
          class="send-confession-page__input send-confession-page__input--username"
          type="text"
          inputmode="text"
          autocapitalize="none"
          autocomplete="username"
          spellcheck="false"
          placeholder="username"
          @input="onUsernameInput"
        />
      </div>

      <div class="send-confession-page__textarea-wrap">
        <textarea
          v-model="message"
          class="send-confession-page__textarea"
          placeholder="Напиши своё признание..."
          rows="6"
        />
      </div>

      <div class="send-confession-page__feed-toggle-row">
        <span
          id="send-confession-feed-toggle-label"
          class="send-confession-page__feed-toggle-label"
        >
          Показать в общей ленте
        </span>
        <button
          type="button"
          class="send-confession-page__feed-toggle"
          :class="{
            'send-confession-page__feed-toggle--on': showInPublicFeed,
          }"
          role="switch"
          :aria-checked="showInPublicFeed"
          aria-labelledby="send-confession-feed-toggle-label"
          @click="showInPublicFeed = !showInPublicFeed"
        >
          <span class="send-confession-page__feed-toggle-thumb" aria-hidden="true" />
        </button>
      </div>

      <div class="send-confession-page__notes">

        <p class="send-confession-page__info">
          Сообщение анонимное, но получатель узнает отправителя, если поделится твоим признанием в Threads
        </p>
      </div>

      <button class="send-confession-page__btn" type="button" @click="handleSend">
        <span>Отправить анонимно</span>
      </button>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import TopControls from '@/components/layout/TopControls.vue'

const route = useRoute()
const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')
const activeTab = ref('send')
const toUsername = ref('')
const message = ref('')
const showInPublicFeed = ref(false)

function normalizeUsernameInput(raw: string): string {
  return raw.replace(/^@+/u, '')
}

function onUsernameInput(e: Event) {
  const el = e.target as HTMLInputElement
  toUsername.value = normalizeUsernameInput(el.value)
}

watch(
  () => route.query.to,
  (v) => {
    if (typeof v !== 'string' || !v.trim()) return
    toUsername.value = normalizeUsernameInput(v)
  },
  { immediate: true },
)

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function handleSend() {
  router.push('/success')
}
</script>

<style scoped lang="scss">
.send-confession-page {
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
    --title: #ffd9ec;
    --field-bg: #212121;
    --field-border: #424242;
    --field-text: #ffffff;
    --feed-toggle-label: #8D8D93;
    --feed-toggle-track-bg: #1a1a1a;
    --feed-toggle-track-border: #515151;
    --feed-toggle-thumb-off: #4a4a4a;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --title: #262626;
    --field-bg: #e4e4e4;
    --field-border: #d3d3d3;
    --field-text: #262626;
    --feed-toggle-label: #6b6b6b;
    --feed-toggle-track-bg: #e4e4e4;
    --feed-toggle-track-border: #c8c8c8;
    --feed-toggle-thumb-off: #a8a8a8;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 72px 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
  }

  &__header {
    flex-shrink: 0;
    max-width: 320px;
    align-self: flex-start;
  }

  &__title {
    margin: 0 0 6px;
    text-align: center;
    line-height: 1.2;
    font-size: 40px;
    font-weight: 700;
    color: var(--title);
  }

  &__title-highlight {
    color: #ff6560;
  }

  &__subtitle {
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
    color: #8d8d93;
  }

  &__field {
    flex-shrink: 0;
    width: 100%;
    max-width: 337px;
    height: 54px;

    &--username {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      gap: 2px;
      padding-left: 18px;
      padding-right: 4px;
      background: var(--field-bg);
      border: 1px solid var(--field-border);
      border-radius: 16px;

      &:focus-within {
        border-color: #ADADAD;
      }
    }
  }

  &__at {
    flex-shrink: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1;
    color: #ff6560;
    font-family: inherit;
    user-select: none;
    pointer-events: none;
  }

  &__input {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    background: var(--field-bg);
    border: 1px solid var(--field-border);
    border-radius: 16px;
    padding: 0 20px;
    font-size: 16px;
    color: var(--field-text);
    outline: none;
    font-family: inherit;

    &::placeholder {
      color: #8d8d93;
    }

    &:focus {
      border-color: #ADADAD;
    }

    &--username {
      flex: 1;
      width: auto;
      min-width: 0;
      border: none;
      border-radius: 0;
      background: transparent;
      padding: 0 16px 0 0;
      box-shadow: none;

      &:focus {
        border-color: transparent;
      }
    }
  }

  &__textarea-wrap {
    flex-shrink: 0;
    width: 100%;
    max-width: 337px;
    height: 159px;
  }

  &__textarea {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    background: var(--field-bg);
    border: 1px solid var(--field-border);
    border-radius: 16px;
    padding: 16px 20px;
    font-size: 15px;
    color: var(--field-text);
    resize: none;
    outline: none;
    font-family: inherit;
    line-height: 1.5;

    &::placeholder {
      color: #8d8d93;
    }

    &:focus {
      border-color: #ADADAD;
    }
  }

  $feed-toggle-track-w: 47px;
  $feed-toggle-track-h: 31px;
  $feed-toggle-thumb: 24px;
  $feed-toggle-inset: 3px;
  $feed-toggle-travel: 14px;

  &__feed-toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    max-width: 337px;
    flex-shrink: 0;
  }

  &__feed-toggle-label {
    flex: 1;
    min-width: 0;
    font-size: 1,px;
    font-weight: 500;
    line-height: 1.35;
    color: var(--feed-toggle-label);
  }

  &__feed-toggle {
    box-sizing: border-box;
    flex-shrink: 0;
    width: $feed-toggle-track-w;
    height: $feed-toggle-track-h;
    padding: 0;
    margin: 0;
    border: 1px solid var(--feed-toggle-track-border);
    border-radius: calc($feed-toggle-track-h / 2);
    background: var(--feed-toggle-track-bg);
    cursor: pointer;
    position: relative;
    transition:
      background 0.22s ease,
      border-color 0.22s ease;

    &:focus-visible {
      outline: 2px solid #ff6560;
      outline-offset: 2px;
    }

    &--on {
      border-color: #ADADAD;
    }
  }

  &__feed-toggle-thumb {
    position: absolute;
    top: 50%;
    left: $feed-toggle-inset;
    width: $feed-toggle-thumb;
    height: $feed-toggle-thumb;
    margin-top: calc(-1 * $feed-toggle-thumb / 2);
    border-radius: 50%;
    background: var(--feed-toggle-thumb-off);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    transition:
      transform 0.26s cubic-bezier(0.4, 0, 0.2, 1),
      background 0.22s ease,
      box-shadow 0.22s ease;
  }

  &__feed-toggle--on &__feed-toggle-thumb {
    transform: translateX($feed-toggle-travel);
    background: #ff6560;
    box-shadow: 0 1px 4px rgba(255, 107, 107, 0.45);
  }

  &__notes {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 337px;
  }

  &__hint {
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
    color: #8d8d93;
  }

  &__info {
    margin: 0;
    font-size: 12px;
    text-align: center;
    line-height: 1.45;
    color: #9c9c9c;
  }

  &__btn {
    width: 100%;
    max-width: 338px;
    height: 56px;
    margin-top: auto;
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
    flex-shrink: 0;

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
