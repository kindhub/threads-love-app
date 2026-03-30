<template>
  <div class="search-results-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="search-results-page__main">
      <h1 class="search-results-page__title">Поиск 🔍</h1>

      <div class="search-results-page__search-wrap">
        <p class="search-results-page__search-icon">@</p>
        <input
          v-model="searchQuery"
          class="search-results-page__search-input"
          type="search"
          placeholder="Поиск по username..."
          autocomplete="off"
        />
      </div>

      <div class="search-results-page__results">
        <template v-if="filteredUsers.length">
          <div
            v-for="user in filteredUsers"
            :key="user.id"
            class="search-results-page__card"
            role="button"
            tabindex="0"
            :aria-label="`${user.name}, ${user.handle}`"
            @click="() => router.push('/profile-public')"
            @keydown.enter="() => router.push('/profile-public')"
          >
            <div class="search-results-page__avatar">
              <div class="search-results-page__avatar-inner">
                <span class="search-results-page__avatar-initial">{{ user.initial }}</span>
              </div>
            </div>
            <p class="search-results-page__handle">{{ user.handle }}</p>
            <button
              type="button"
              class="search-results-page__action"
              @click.stop="openSendConfession(user)"
            >
              Отправить
            </button>
          </div>
        </template>
        <p
          v-else-if="showNoResults"
          class="search-results-page__empty"
          role="status"
        >
          По вашему запросу ничего не найдено
        </p>
      </div>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import BackgroundPattern from '@/components/layout/BackgroundPattern.vue'
import TopControls from '@/components/layout/TopControls.vue'
import BottomNav from '@/components/layout/BottomNav.vue'

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')
const activeTab = ref('search')
const searchQuery = ref('anna')

type SearchUser = {
  id: number
  name: string
  handle: string
  initial: string
}

const users: SearchUser[] = [
  { id: 1, name: 'Anna Karenina', handle: '@anna.k', initial: 'A' },
  { id: 2, name: 'Andrey Petrov', handle: '@andrey.p', initial: 'A' },
  { id: 3, name: 'Anastasia M.', handle: '@nastya.m', initial: 'A' },
  { id: 4, name: 'Anastasia M.', handle: '@nastya.m', initial: 'A' },
  { id: 5, name: 'Anastasia M.', handle: '@nastya.m', initial: 'A' },
]

function openSendConfession(user: SearchUser) {
  const to = user.handle.replace(/^@+/u, '').trim()
  router.push({
    name: 'send-confession',
    query: to ? { to } : {},
  })
}

const trimmedSearchQuery = computed(() => searchQuery.value.trim())

const filteredUsers = computed(() => {
  if (!trimmedSearchQuery.value) return users
  const q = trimmedSearchQuery.value.toLowerCase()
  return users.filter(
    u =>
      u.name.toLowerCase().includes(q) ||
      u.handle.toLowerCase().includes(q),
  )
})

const showNoResults = computed(
  () =>
    trimmedSearchQuery.value.length > 0 && filteredUsers.value.length === 0,
)

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<style scoped lang="scss">
.search-results-page {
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
    --empty-text: #8d8d93;
  }

  &[data-theme='light'] {
    background: #ffffff;
    --title: #262626;
    --empty-text: #6b6b6b;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 80px 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
    min-height: 0;
  }

  &__title {
    margin: 0;
    font-size: 40px;
    font-weight: 700;
    text-align: center;
    line-height: 1.2;
    color: var(--title);
    flex-shrink: 0;
  }

  &__search-wrap {
    flex-shrink: 0;
    width: 100%;
    max-width: 337px;
    height: 54px;
    background: #212121;
    border: 1px solid #424242;
    border-radius: 16px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    gap: 10px;
    box-sizing: border-box;

    &:focus-within {
      border-color: #ADADAD;
    }
  }

  &__search-icon {
    flex-shrink: 0;
    font-size: 16px;
    line-height: 1.4;
    font-weight: 500;
    color: #FF6560;
  }

  &__search-input {
    flex: 1;
    min-width: 0;
    background: none;
    border: none;
    outline: none;
    font-size: 16px;
    color: #ffffff;
    font-family: inherit;
    &::placeholder {
      color: #8d8d93;
    }
  }

  &__results {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 337px;
    padding-bottom: 8px;
  }

  &__empty {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 32px 16px;
    text-align: center;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.45;
    color: var(--empty-text);
  }

  &__card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    transition: border-color 0.2s;
    box-sizing: border-box;

    &:hover {
      border-color: #ff6560;
    }
  }

  &__avatar {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid #ff6560;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  &__avatar-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__avatar-initial {
    font-size: 18px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1;
  }

  &__handle {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.3;
    color: #9C9C9C;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__action {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
    color: #ff6560;
    user-select: none;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 2px solid #ff6560;
      outline-offset: 2px;
      border-radius: 4px;
    }

    &:active {
      opacity: 0.88;
    }
  }

  &[data-theme='light'] &__search-wrap {
    background: #e4e4e4;
    border-color: #d3d3d3;
  }

  &[data-theme='light'] &__search-input {
    color: #262626;
  }

  &[data-theme='light'] &__card {
    background: #e4e4e4;
    border-color: #d3d3d3;

    &:hover {
      border-color: #ff6560;
    }
  }

  &[data-theme='light'] &__handle {
    color: #262626;
  }
}
</style>
