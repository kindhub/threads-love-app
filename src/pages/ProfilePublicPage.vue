<template>
  <div class="profile-public-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="profile-public-page__main">
      <section class="profile-public-page__hero">
        <div class="profile-public-page__avatar-ring">
          <div class="profile-public-page__avatar">
            {{ profile.initial }}
          </div>
        </div>

        <div class="profile-public-page__identity">
          <h1 class="profile-public-page__name">{{ profile.displayName }}</h1>
          <span class="profile-public-page__handle-pill">{{ profile.handle }}</span>
          <div
            class="profile-public-page__rating-row"
            :aria-label="`Рейтинг, место ${profile.ratingRank}`"
          >
            <span
              class="profile-public-page__rating-medal"
              :class="{
                'profile-public-page__rating-medal--digit': profile.ratingRank > 3,
              }"
              aria-hidden="true"
            >
              {{
                profile.ratingRank >= 1 && profile.ratingRank <= 3
                  ? RATING_TOP_MEDALS[profile.ratingRank - 1]
                  : profile.ratingRank
              }}
            </span>
            <span class="profile-public-page__rating-label">{{ profile.ratingLabel }}</span>
          </div>
        </div>
      </section>

      <div class="profile-public-page__stats">
        <div class="profile-public-page__stat-card">
          <p class="profile-public-page__stat-val">{{ profile.points }}</p>
          <p class="profile-public-page__stat-label">Получено</p>
        </div>
        <div class="profile-public-page__stat-card">
          <p class="profile-public-page__stat-val">{{ profile.answers }}</p>
          <p class="profile-public-page__stat-label">Отправлено</p>
        </div>
      </div>

      <section class="profile-public-page__questions" aria-label="Открытые вопросы">

        <div class="profile-public-page__questions-list">
          <article
            v-for="q in questions"
            :key="q.id"
            class="profile-public-page__question-card"
            :aria-label="q.text"
          >
            <div class="profile-public-page__q-head">
              <span class="profile-public-page__q-date">{{ q.date }}</span>
              <span class="profile-public-page__q-anon-pill">{{ q.badge }}</span>
            </div>
            <p class="profile-public-page__q-text">{{ q.text }}</p>
            <div class="profile-public-page__q-divider" aria-hidden="true" />
            <div class="profile-public-page__q-footer">
              <button
                type="button"
                class="profile-public-page__q-action profile-public-page__q-action--reply"
                @click="router.push('/answer')"
              >
                <img
                  class="profile-public-page__q-action-icon"
                  :src="iconCornerUpLeftSrc"
                  alt=""
                  width="18"
                  height="18"
                  decoding="async"
                />
                <span>Ответить</span>
              </button>
              <button
                type="button"
                class="profile-public-page__q-action profile-public-page__q-action--stories"
              >
                <img
                  class="profile-public-page__q-action-icon"
                  :src="iconShareSrc"
                  alt=""
                  width="18"
                  height="18"
                  decoding="async"
                />
                <span>В сторис</span>
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>

    <BottomNav
      :active-tab="activeTab"
      :theme="theme"
      @change="activeTab = $event"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import TopControls from '@/components/layout/TopControls.vue'
import iconCornerUpLeftSrc from '@/assets/icons/icon-corner-up-left.svg'
import iconShareSrc from '@/assets/icons/icon-share.svg'
import { RATING_TOP_MEDALS } from '@/constants/ratingMedals'

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
const activeTab = ref('profile')

const profile = {
  displayName: 'Алина Волкова',
  handle: '@alina.v',
  ratingRank: 1,
  ratingLabel: 'В списке рейтинга',
  initial: 'А',
  points: 2840,
  answers: 147,
}

const questions = [
  { id: 1, date: '17.03.2026', badge: 'Anonymous', text: 'Салам' },
  {
    id: 2,
    date: '16.03.2026',
    badge: 'Anonymous',
    text: 'Если бы ты могла встретить любого человека в истории — кого?',
  },
  {
    id: 3,
    date: '15.03.2026',
    badge: 'Anonymous',
    text: 'Какую суперспособность ты бы выбрала?',
  },
  { id: 4, date: '14.03.2026', badge: 'Anonymous', text: 'Что для тебя значит успех?' },
]
</script>

<style scoped lang="scss">
.profile-public-page {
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
    --pp-surface: #121212;
    --pp-surface-muted: #1b1b1b;
    --pp-border: #2f2f2f;
    --pp-border-hover: #424242;
    --pp-name: #ffffff;
    --pp-identity-name: #fde8e8;
    --pp-handle-pill-bg: #1B1B1B;
    --pp-handle-pill-text: #ffffff;
    --pp-rating-text: #ffffff;
    --pp-rating-rank-digit: #8d8d93;
    --pp-handle: #8d8d93;
    --pp-stat-num: #ff6560;
    --pp-stat-label: #8d8d93;
    --pp-q-divider: #2a2a2a;
    --pp-q-meta: #555555;
    --pp-q-anon-pill-bg: #1c1c1c;
    --pp-q-reply: #f87171;
    --pp-pill-bg: rgba(255, 255, 255, 0.1);
    --pp-replies-text: #ff6560;
    --pp-section-head-bg: #121212;
    --pp-section-pill-text: #ffffff;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --pp-surface: #e4e4e4;
    --pp-surface-muted: #e4e4e4;
    --pp-border: #d3d3d3;
    --pp-border-hover: #c0c0c0;
    --pp-name: #262626;
    --pp-identity-name: #5c3d3d;
    --pp-handle-pill-bg: #1c1c1c;
    --pp-handle-pill-text: #ffffff;
    --pp-rating-text: #262626;
    --pp-rating-rank-digit: #6b6b6b;
    --pp-handle: #6b6b6b;
    --pp-stat-num: #ff6560;
    --pp-stat-label: #6b6b6b;
    --pp-q-divider: #d0d0d0;
    --pp-q-meta: #6b6b6b;
    --pp-q-anon-pill-bg: #1c1c1c;
    --pp-q-reply: #f87171;
    --pp-pill-bg: rgba(0, 0, 0, 0.06);
    --pp-replies-text: #ff6560;
    --pp-section-head-bg: #e4e4e4;
    --pp-section-pill-text: #262626;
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
    padding-bottom: 0;
    flex-shrink: 0;
  }

  /* Reference: 88×88 avatar, stroke gradient #FF6560 → #FFB0BB */
  &__avatar-ring {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    padding: 3px;
    box-sizing: border-box;
    background: linear-gradient(135deg, #ff6560 0%, #ffb0bb 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(
      126deg,
      #feae97 8.96%,
      #ff6761 54.39%,
      #ffb26f 93.34%
    );
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    font-weight: 700;
    color: #ffffff;
  }

  &__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-top: 12px;
    text-align: center;
    max-width: 100%;
  }

  &__name {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--pp-identity-name);
  }

  &__handle-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 4px 8px;
    background: var(--pp-handle-pill-bg);
    border-radius: 9999px;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--pp-handle-pill-text);
    box-sizing: border-box;
  }

  &__rating-row {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin: 0;
  }

  &__rating-medal {
    font-size: 18px;
    line-height: 1;
    flex-shrink: 0;

    &--digit {
      min-width: 1.15em;
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em;
      color: var(--pp-rating-rank-digit);
    }
  }

  &__rating-label {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.2;
    color: var(--pp-rating-text);
  }

  /* Reference: two 161×88 cards, 16px gap, x=26 full width 338 */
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
    width: 161px;
    height: 88px;
    background: var(--pp-surface);
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    box-sizing: border-box;
  }

  &__stat-val {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.1;
    color: var(--pp-stat-num);
  }

  &__stat-label {
    margin: 0;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--pp-stat-label);
  }

  &__questions {
    width: 100%;
    max-width: 338px;
    align-self: center;
    padding-bottom: 8px;
  }

  &__questions-list {
    display: flex;
    flex-direction: column;
    gap: 17px;
  }

  &__question-card {
    display: flex;
    flex-direction: column;
    background: var(--pp-surface);
    border: 1px solid var(--pp-border);
    border-radius: 24px;
    padding: 22px 22px 18px;
    box-sizing: border-box;
    transition: border-color 0.2s;

    &:hover {
      border-color: var(--pp-border-hover);
    }
  }

  &__q-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }

  &__q-date {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--pp-q-meta);
    flex-shrink: 0;
  }

  &__q-anon-pill {
    flex-shrink: 0;
    padding: 6px 14px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--pp-q-meta);
  }

  &__q-text {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--pp-name);
    text-align: left;
  }

  &__q-divider {
    height: 1px;
    margin: 20px 0 16px;
    background: var(--pp-q-divider);
    border-radius: 1px;
    flex-shrink: 0;
  }

  &__q-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__q-action {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.2;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    &--reply {
      color: var(--pp-q-reply);
    }

    &--stories {
      color: var(--pp-q-meta);
    }

    &:focus-visible {
      outline: 2px solid var(--pp-q-reply);
      outline-offset: 3px;
      border-radius: 4px;
    }

    &--stories:focus-visible {
      outline-color: var(--pp-q-meta);
    }
  }

  &__q-action-icon {
    flex-shrink: 0;
    display: block;
    width: 18px;
    height: 18px;
    object-fit: contain;
  }
}
</style>
