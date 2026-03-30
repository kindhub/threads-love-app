<template>
  <nav class="bottom-nav">
    <svg class="bottom-nav__bg" width="338" height="72" viewBox="0 0 338 72" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nav-border-grad" x1="0" y1="0" x2="339.426" y2="64.493" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FF6560"/>
          <stop offset="1" stop-color="#FFAC6E"/>
        </linearGradient>
      </defs>
      <!-- Background rect -->
      <rect width="338" height="72" rx="24" :fill="navFill"/>
      <!-- Border using gradient -->
      <rect x="0.5" y="0.5" width="337" height="71" rx="23.5" stroke="url(#nav-border-grad)" stroke-opacity="0.5"/>
    </svg>

    <!-- Nav items -->
    <div class="bottom-nav__items">
      <button
        v-for="item in navItems"
        :key="item.id"
        class="bottom-nav__item"
        :class="{ 'bottom-nav__item--active': activeTab === item.id }"
        @click="handleNavClick(item.id)"
        :aria-label="item.label"
      >
        <!-- Notification badge -->
        <span v-if="item.badge" class="bottom-nav__badge" />
        <component :is="item.icon" :active="activeTab === item.id" />
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, defineComponent, h } from 'vue'
import { useRouter } from 'vue-router'

const props = withDefaults(
  defineProps<{
    activeTab?: string
    theme?: 'dark' | 'light'
  }>(),
  {
    activeTab: 'home',
    theme: 'dark',
  },
)

const navFill = computed(() =>
  props.theme === 'light' ? '#E4E4E4' : '#121212',
)

const emit = defineEmits<{
  (e: 'change', tab: string): void
}>()

const router = useRouter()

const NAV_ROUTES: Record<string, string> = {
  home: '/feed',
  search: '/search-results',
  send: '/send-confession',
  rating: '/rating',
  profile: '/profile-owner',
}

function handleNavClick(tabId: string) {
  emit('change', tabId)
  const targetPath = NAV_ROUTES[tabId]
  if (targetPath && router.currentRoute.value.path !== targetPath) {
    router.push(targetPath)
  }
}

const HomeIcon = defineComponent({
  props: { active: Boolean },
  render(ctx: any) {
    const c = ctx.active ? '#FF6560' : '#636363'
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none' }, [
      h('path', {
        d: 'M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('path', {
        d: 'M9 22V12H15V22',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ])
  },
})

const SearchIcon = defineComponent({
  props: { active: Boolean },
  render(ctx: any) {
    const c = ctx.active ? '#FF6560' : '#636363'
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none' }, [
      h('circle', {
        cx: '11',
        cy: '11',
        r: '8',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('path', {
        d: 'M21 21L16.65 16.65',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ])
  },
})

const SendIcon = defineComponent({
  props: { active: Boolean },
  render(ctx: any) {
    const c = ctx.active ? '#FF6560' : '#636363'
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none' }, [
      h('path', {
        d: 'M22 2L11 13',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('path', {
        d: 'M22 2L15 22L11 13L2 9L22 2Z',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ])
  },
})

const RatingIcon = defineComponent({
  props: { active: Boolean },
  render(ctx: any) {
    const c = ctx.active ? '#FF6560' : '#636363'
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none' }, [
      h('circle', {
        cx: '12',
        cy: '8',
        r: '6',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('path', {
        d: 'M15.477 12.89L17 22L12 19L7 22L8.523 12.89',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ])
  },
})

const ProfileIcon = defineComponent({
  props: { active: Boolean },
  render(ctx: any) {
    const c = ctx.active ? '#FF6560' : '#636363'
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none' }, [
      h('path', {
        d: 'M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('circle', {
        cx: '12',
        cy: '7',
        r: '4',
        stroke: c,
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ])
  },
})

const navItems = [
  { id: 'home', label: 'Главная', icon: HomeIcon, badge: false },
  { id: 'search', label: 'Поиск', icon: SearchIcon, badge: false },
  { id: 'send', label: 'Отправить', icon: SendIcon, badge: false },
  { id: 'rating', label: 'Рейтинг', icon: RatingIcon, badge: false },
  { id: 'profile', label: 'Профиль', icon: ProfileIcon, badge: true },
]
</script>

<style scoped lang="scss">
.bottom-nav {
  // Фиксация к viewport: не скроллится вместе с .app-phone-frame (там не должно быть transform)
  position: fixed;
  left: calc(
    var(--app-sidebar-w, 0px) + var(--app-main-pad-x, 0px) +
      (100vw - var(--app-sidebar-w, 0px) - 2 * var(--app-main-pad-x, 0px)) / 2
  );
  transform: translateX(-50%);
  bottom: calc(32px + var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
  width: min(338px, calc(100vw - 52px - var(--safe-left, 0px) - var(--safe-right, 0px)));
  height: 72px;
  border-radius: 24px;
  z-index: 30;
  box-sizing: border-box;

  &__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__items {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    // icons at x: 70,131.5,195,257.5,320 relative to screen, so relative to nav (x=26): 44,105.5,169,231.5,294
    padding: 0 24px;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: 12px;
    position: relative;
    transition: background 0.15s;

  }

  &__badge {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #e23f3f;
  }
}
</style>
