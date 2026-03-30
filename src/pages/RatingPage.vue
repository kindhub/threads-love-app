<template>
  <div class="rating-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="rating-page__main">
      <h1 class="rating-page__title">Рейтинг 🏆</h1>
      <p class="rating-page__subtitle">Список самых популярных в Threads Love</p>
      <div class="rating-page__list">
        <div
          v-for="(user, index) in ratingUsers"
          :key="user.id"
          class="rating-page__item"
          :class="{ 'rating-page__item--top': index < 3 }"
          role="button"
          tabindex="0"
          :aria-label="`${user.name}, ${user.handle}`"
          @click="() => router.push('/profile-public')"
          @keydown.enter="() => router.push('/profile-public')"
        >
          <div class="rating-page__item-main">
            <div
              class="rating-page__rank"
              :class="`rating-page__rank--${index + 1}`"
            >
              <span
                v-if="index < 3"
                class="rating-page__medal-wrap"
                aria-hidden="true"
              >
                {{ RATING_TOP_MEDALS[index] }}
              </span>
              <span
                v-else
                class="rating-page__rank-digit"
                aria-hidden="true"
              >
                {{ index + 1 }}
              </span>
            </div>
            <div class="rating-page__avatar">
              {{ user.initial }}
            </div>
            <div class="rating-page__user-info">
              <p class="rating-page__handle-top">{{ user.handle }}</p>
            </div>
          </div>
          <div class="rating-page__top-stat">
            <span class="rating-page__top-stat-label">Получил:</span>
            <span class="rating-page__top-stat-val">{{ user.confessions }}</span>
            <span class="rating-page__top-stat-sublabel">признаний</span>
          </div>
        </div>
      </div>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import TopControls from '@/components/layout/TopControls.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import { RATING_TOP_MEDALS } from '@/constants/ratingMedals'

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')
const activeTab = ref('rating')

const ratingUsers = [
  { id: 1, name: 'Алина Волкова', handle: '@alina.v', score: 2840, confessions: 199, initial: 'А' },
  { id: 2, name: 'Максим Соколов', handle: '@max.s', score: 2650, confessions: 176, initial: 'М' },
  { id: 3, name: 'Даша Романова', handle: '@dasha.r', score: 2410, confessions: 158, initial: 'Д' },
  { id: 4, name: 'Игорь Новиков', handle: '@igor.n', score: 2180, confessions: 142, initial: 'И' },
  { id: 5, name: 'Света Попова', handle: '@sveta.p', score: 1960, confessions: 128, initial: 'С' },
  { id: 6, name: 'Артём Морозов', handle: '@artem.m', score: 1750, confessions: 115, initial: 'А' },
  { id: 7, name: 'Лена Кузнецова', handle: '@lena.k', score: 1540, confessions: 99, initial: 'Л' },
]

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<style scoped lang="scss">
.rating-page {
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
  }

  &[data-theme='light'] {
    background: #ffffff;
    --title: #262626;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 80px 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
  }

  &__title {
    margin-bottom: 8px;
    font-size: 40px;
    text-align: center;
    line-height: 1.2;
    font-weight: 700;
    color: var(--title);
    flex-shrink: 0;
  }

  &__subtitle {
    margin-bottom: 32px;
    font-size: 13px;
    line-height: 1.45;
    color: #8d8d93;
    text-align: center;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 338px;
    padding-bottom: 8px;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 100px;
    padding: 10px 14px;
    background: #121212;
    border: 1px solid #424242;
    border-radius: 16px;
    cursor: pointer;
    transition: border-color 0.2s;
    box-sizing: border-box;

    &:hover {
      border-color: #424242;
    }

    &--top {
      border-color: rgba(255, 101, 96, 0.2);

      &:hover {
        border-color: rgba(255, 101, 96, 0.35);
      }
    }
  }

  &__item-main {
    display: flex;
    align-items: center;
    gap: 16px;
    flex: 1;
    min-width: 0;
  }

  &__rank {
    width: auto;
    min-width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__medal-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    line-height: 1;
    flex-shrink: 0;
  }

  &__rank-digit {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
    color: #8d8d93;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }

  &__avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 700;
    color: #ffffff;
    flex-shrink: 0;
    box-shadow:
      0 0 0 2px #ff6560,
      0 0 14px rgba(255, 101, 96, 0.45);
  }

  &__user-info {
    flex: 1;
    min-width: 0;
  }

  &__handle-top {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__top-stat {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    flex-shrink: 0;
    gap: 0;
    text-align: right;
  }

  &__top-stat-label {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.25;
    color: #8d8d93;
  }

  &__top-stat-val {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.45;
    color: #FF6560;
  }

  &__top-stat-sublabel {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.25;
    color: #8d8d93;
  }

  &[data-theme='light'] &__item {
    background: #e4e4e4;
    border-color: #d3d3d3;

    &:hover {
      border-color: #c0c0c0;
    }
  }

  &[data-theme='light'] &__handle-top {
    color: #262626;
  }

  &[data-theme='light'] &__rank-digit {
    color: #6b6b6b;
  }

  &[data-theme='light'] &__top-stat-label,
  &[data-theme='light'] &__top-stat-sublabel {
    color: #6b6b6b;
  }
}
</style>
