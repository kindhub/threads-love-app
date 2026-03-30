<template>
  <div class="profile-owner-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="profile-owner-page__main">
      <section class="profile-owner-page__hero">
        <div class="profile-owner-page__avatar-ring">
          <div
            class="profile-owner-page__avatar"
            :class="{ 'profile-owner-page__avatar--photo': profile.avatarUrl }"
          >
            <img
              v-if="profile.avatarUrl"
              class="profile-owner-page__avatar-img"
              :src="profile.avatarUrl"
              alt=""
            />
            <span v-else class="profile-owner-page__avatar-initial">{{
              profile.avatarInitial
            }}</span>
          </div>
        </div>

        <div class="profile-owner-page__identity">
          <h1 class="profile-owner-page__name">{{ profile.displayName }}</h1>
          <span class="profile-owner-page__handle-pill">{{ profile.handle }}</span>
        </div>
      </section>

      <div class="profile-owner-page__stats">
        <div class="profile-owner-page__stat-card">
          <p class="profile-owner-page__stat-val">{{ profile.points }}</p>
          <p class="profile-owner-page__stat-label">Получено</p>
        </div>
        <div class="profile-owner-page__stat-card">
          <p class="profile-owner-page__stat-val">{{ profile.answersCount }}</p>
          <p class="profile-owner-page__stat-label">Отправлено</p>
        </div>
      </div>

      <div class="profile-owner-page__profile-actions">
        <button
          type="button"
          class="profile-owner-page__action-pill profile-owner-page__action-pill--share"
        >
          <span class="profile-owner-page__action-pill-inner">
            <span>Поделиться профилем</span>
            <img
              class="profile-owner-page__action-pill-icon"
              :src="iconExternalLinkSrc"
              alt=""
              width="20"
              height="20"
              decoding="async"
            />
          </span>
        </button>
        <button
          type="button"
          class="profile-owner-page__action-pill profile-owner-page__action-pill--customize"
          @click="router.push('/card-preview')"
        >
          <span class="profile-owner-page__action-pill-inner">
            <span>Кастомизация профиля</span>
            <img
              class="profile-owner-page__action-pill-icon"
              :src="iconProfileCustomizationSrc"
              alt=""
              width="20"
              height="20"
              decoding="async"
            />
          </span>
        </button>
        <p class="profile-owner-page__action-hint">
          Сделай свой стиль таким, чтобы на тебя смотрели
        </p>
      </div>

      <section class="profile-owner-page__my-questions" aria-label="Входящие и ответы">
        <div
          class="profile-owner-page__segmented"
          role="tablist"
          aria-label="Раздел вопросов"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="questionsTab === 'inbox'"
            class="profile-owner-page__segment"
            :class="{ 'profile-owner-page__segment--active': questionsTab === 'inbox' }"
            @click="questionsTab = 'inbox'"
          >
            Входящие {{ inboxQuestions.length }}
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="questionsTab === 'answers'"
            class="profile-owner-page__segment"
            :class="{ 'profile-owner-page__segment--active': questionsTab === 'answers' }"
            @click="questionsTab = 'answers'"
          >
            Ответы
          </button>
        </div>

        <div class="profile-owner-page__questions-cards" role="tabpanel">
          <article
            v-for="q in activeQuestionsList"
            :key="`${questionsTab}-${q.id}`"
            class="profile-owner-page__iq-card"
            :aria-label="q.text"
          >
            <div class="profile-owner-page__iq-head">
              <span class="profile-owner-page__iq-date">{{ q.date }}</span>
              <span class="profile-owner-page__iq-tag">{{ q.badge }}</span>
            </div>
            <p class="profile-owner-page__iq-text">{{ q.text }}</p>
            <div class="profile-owner-page__iq-divider" aria-hidden="true" />
            <div class="profile-owner-page__iq-footer">
              <button
                type="button"
                class="profile-owner-page__iq-action profile-owner-page__iq-action--reply"
                @click="router.push('/answer')"
              >
                <img
                  class="profile-owner-page__iq-action-icon"
                  :src="iconCornerUpLeftSrc"
                  alt=""
                  width="18"
                  height="18"
                  decoding="async"
                />
                <span>Ответить</span>
              </button>
              <button type="button" class="profile-owner-page__iq-action profile-owner-page__iq-action--reveal">
                <img
                  class="profile-owner-page__iq-action-icon"
                  :src="iconEyeSrc"
                  alt=""
                  width="18"
                  height="18"
                  decoding="async"
                />
                <span>Узнать кто</span>
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import TopControls from '@/components/layout/TopControls.vue'
import {
  currentUserProfile,
  fetchCurrentUserProfile,
  type CurrentUserProfile,
} from '@/data/currentUserProfile'
import iconExternalLinkSrc from '@/assets/icons/icon-external-link.svg'
import iconProfileCustomizationSrc from '@/assets/icons/icon-profile-customization.svg'
import iconCornerUpLeftSrc from '@/assets/icons/icon-corner-up-left.svg'
import iconEyeSrc from '@/assets/icons/icon-eye.svg'

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
const activeTab = ref('profile')
const profile = ref<CurrentUserProfile>({ ...currentUserProfile })

type OwnerQuestionCard = {
  id: number
  date: string
  badge: string
  text: string
}

const questionsTab = ref<'inbox' | 'answers'>('inbox')

const inboxQuestions: OwnerQuestionCard[] = [
  { id: 1, date: '17.03.2026', badge: 'Anonymous', text: 'Салам' },
  { id: 2, date: '17.03.2026', badge: 'Anonymous', text: 'Как дела?' },
  {
    id: 3,
    date: '16.03.2026',
    badge: 'Anonymous',
    text: 'Если бы ты могла встретить любого человека в истории — кого?',
  },
]

const answersQuestions: OwnerQuestionCard[] = [
  { id: 1, date: '15.03.2026', badge: 'Anonymous', text: 'Что тебя делает счастливой?' },
  { id: 2, date: '14.03.2026', badge: 'Anonymous', text: 'Какую суперспособность ты бы выбрала?' },
]

const activeQuestionsList = computed(() =>
  questionsTab.value === 'inbox' ? inboxQuestions : answersQuestions,
)

onMounted(async () => {
  profile.value = await fetchCurrentUserProfile()
})
</script>

<style scoped lang="scss">
.profile-owner-page {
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
    --po-surface: #121212;
    --po-border: #2f2f2f;
    --po-border-hover: #424242;
    --po-heading: #ffd9ec;
    --po-identity-name: #fde8e8;
    --po-handle-pill-bg: #1c1c1c;
    --po-handle-pill-text: #ffffff;
    --po-avatar-border: #ffb6b6;
    --po-avatar-ring-bg: #0a0a0a;
    --po-avatar-fallback-bg: linear-gradient(
      126deg,
      #feae97 8.96%,
      #ff6761 54.39%,
      #ffb26f 93.34%
    );
    --po-card-text: #ffffff;
    --po-action-hint: #8D8D93;
    --po-action-secondary-bg: #1c1c1c;
    --po-action-secondary-border: #2f2f2f;
    --po-segment-track-border: #2f2f2f;
    --po-segment-active-bg: #1c1c1c;
    --po-segment-active-text: #ff6560;
    --po-segment-inactive-text: #ffffff;
    --po-iq-meta: #8d8d93;
    --po-iq-tag-bg: #252525;
    --po-iq-tag-text: #555555;
    --po-iq-divider: #313131;
    --po-iq-reply: #f87171;
    --po-iq-reveal: #8d8d93;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --po-surface: #e4e4e4;
    --po-border: #d3d3d3;
    --po-border-hover: #c0c0c0;
    --po-heading: #262626;
    --po-identity-name: #5c3d3d;
    --po-handle-pill-bg: #1c1c1c;
    --po-handle-pill-text: #ffffff;
    --po-avatar-border: #ffb6b6;
    --po-avatar-ring-bg: #f0f0f0;
    --po-avatar-fallback-bg: linear-gradient(
      126deg,
      #feae97 8.96%,
      #ff6761 54.39%,
      #ffb26f 93.34%
    );
    --po-card-text: #262626;
    --po-action-hint: #6b6b6b;
    --po-action-secondary-bg: #1c1c1c;
    --po-action-secondary-border: #3a3a3a;
    --po-segment-track-border: #d3d3d3;
    --po-segment-active-bg: #e4e4e4;
    --po-segment-active-text: #ff6560;
    --po-segment-inactive-text: #262626;
    --po-iq-meta: #6b6b6b;
    --po-iq-tag-bg: #d8d8d8;
    --po-iq-tag-text: #6b6b6b;
    --po-iq-divider: #d0d0d0;
    --po-iq-reply: #f87171;
    --po-iq-reveal: #6b6b6b;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
  }

  &__hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 64px;
    padding-bottom: 4px;
    flex-shrink: 0;
  }

  &__avatar-ring {
    width: 100px;
    height: 100px;
    flex-shrink: 0;
    border-radius: 50%;
    border: 2px solid var(--po-avatar-border);
    box-sizing: border-box;
    overflow: hidden;
    background: var(--po-avatar-ring-bg);
  }

  &__avatar {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--po-avatar-fallback-bg);

    &--photo {
      background: transparent;
    }
  }

  &__avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &__avatar-initial {
    font-size: 40px;
    font-weight: 700;
    line-height: 1;
    color: #ffffff;
  }

  &__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    margin-top: 20px;
    text-align: center;
    max-width: 100%;
  }

  &__name {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--po-identity-name);
  }

  &__handle-pill {
    margin-top: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    border-radius: 9999px;
    background: var(--po-handle-pill-bg);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--po-handle-pill-text);
    box-sizing: border-box;
  }

  &__stats {
    display: flex;
    gap: 16px;
    width: 100%;
    max-width: 338px;
    align-self: center;
    flex-shrink: 0;
  }

  &__stat-card {
    flex: 1;
    min-width: 0;
    height: 88px;
    background: var(--po-surface);
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }

  &__stat-val {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    color: var(--po-heading);
  }

  &__stat-label {
    margin: 0;
    font-size: 12px;
    color: #8d8d93;
  }

  &__profile-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    max-width: 338px;
    align-self: center;
    flex-shrink: 0;
  }

  &__action-pill {
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 16px;
    cursor: pointer;
    font-family: inherit;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 2px solid #ff6560;
      outline-offset: 3px;
    }

    &--share {
      padding: 16px 22px;
      background: linear-gradient(90deg, #ff6560 0%, #ffb26f 100%);
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.2;
      box-shadow:
        0 6px 20px rgba(255, 101, 96, 0.35),
        0 2px 8px rgba(255, 178, 111, 0.28);

      &:hover {
        filter: brightness(1.04);
      }

      &:active {
        filter: brightness(0.96);
      }
    }

    &--customize {
      padding: 16px 22px;
      background: var(--po-action-secondary-bg);
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.2;
      border: 1px solid var(--po-action-secondary-border);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);

      &:hover {
        border-color: var(--po-border-hover);
      }

      &:active {
        opacity: 0.92;
      }
    }
  }

  &__action-pill-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  &__action-pill-icon {
    flex-shrink: 0;
    display: block;
    width: 24px;
    height: 24px;
    object-fit: contain;
  }

  &__action-hint {
    padding: 0 8px;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.45;
    text-align: center;
    color: var(--po-action-hint);
  }

  &__my-questions {
    width: 100%;
    max-width: 338px;
    align-self: center;
    padding-bottom: 8px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__segmented {
    display: flex;
    align-items: stretch;
    gap: 4px;
    padding: 4px;
    border: 1px solid var(--po-segment-track-border);
    background: #121212;
    border-radius: 9999px;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  &__segment {
    flex: 1;
    margin: 0;
    padding: 10px 12px;
    border: none;
    border-radius: 9999px;
    background: transparent;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.2;
    color: var(--po-segment-inactive-text);
    cursor: pointer;
    transition:
      background 0.15s ease,
      color 0.15s ease;
    -webkit-tap-highlight-color: transparent;

    &--active {
      background: rgba(255, 255, 255, 0.1);
      color: var(--po-segment-active-text);
    }

    &:focus-visible {
      outline: 2px solid var(--po-segment-active-text);
      outline-offset: 2px;
    }
  }

  &__questions-cards {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__iq-card {
    display: flex;
    flex-direction: column;
    background: var(--po-surface);
    border: 1px solid var(--po-border);
    border-radius: 18px;
    padding: 20px 22px 18px;
    box-sizing: border-box;
    transition: border-color 0.2s;

    &:hover {
      border-color: var(--po-border-hover);
    }
  }

  &__iq-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__iq-date {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--po-iq-meta);
    flex-shrink: 0;
  }

  &__iq-tag {
    flex-shrink: 0;
    padding: 6px 12px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 12px;
    line-height: 1.2;
    color: var(--po-iq-tag-text);
  }

  &__iq-text {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--po-card-text);
    text-align: left;
  }

  &__iq-divider {
    height: 1px;
    margin: 18px 0 14px;
    background: var(--po-iq-divider);
    border-radius: 1px;
    flex-shrink: 0;
  }

  &__iq-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__iq-action {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 15px;
    line-height: 1.2;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    &--reply {
      color: var(--po-iq-reply);
    }

    &--reveal {
      color: var(--po-iq-reveal);
    }

    &:focus-visible {
      outline: 2px solid var(--po-iq-reply);
      outline-offset: 3px;
      border-radius: 4px;
    }

    &--reveal:focus-visible {
      outline-color: var(--po-iq-reveal);
    }
  }

  &__iq-action-icon {
    flex-shrink: 0;
    display: block;
    width: 18px;
    height: 18px;
    object-fit: contain;
  }
}
</style>
