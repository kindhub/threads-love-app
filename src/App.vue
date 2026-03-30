<template>
  <div class="app-root">
    <!-- Sidebar navigation -->
    <nav class="app-nav">
      <div class="app-nav__section-label">Онбординг</div>
      <RouterLink v-for="route in onboardingRoutes" :key="route.path" :to="route.path" class="app-nav__link">
        {{ route.label }}
      </RouterLink>

      <div class="app-nav__section-label">Основные</div>
      <RouterLink v-for="route in mainRoutes" :key="route.path" :to="route.path" class="app-nav__link">
        {{ route.label }}
      </RouterLink>

      <div class="app-nav__section-label">Профили</div>
      <RouterLink v-for="route in profileRoutes" :key="route.path" :to="route.path" class="app-nav__link">
        {{ route.label }}
      </RouterLink>

      <div class="app-nav__section-label">Статусы</div>
      <RouterLink v-for="route in statusRoutes" :key="route.path" :to="route.path" class="app-nav__link">
        {{ route.label }}
      </RouterLink>
    </nav>

    <!-- Phone frame + page -->
    <main class="app-main">
      <div class="app-phone-frame">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAppLocale } from '@/composables/useAppLocale'

useAppLocale()

const onboardingRoutes = [
  { path: '/', label: '01 — Start' },
  { path: '/username', label: '02 — Username' },
  { path: '/loading', label: '03 — Loading' },
  { path: '/link-ready', label: '04 — Link Ready' },
  { path: '/card-preview', label: '05 — Card Preview' },
]

const mainRoutes = [
  { path: '/feed', label: '07 — Feed' },
  { path: '/answer', label: '08 — Answer' },
  { path: '/send-confession', label: '09 — Send Confession' },
  { path: '/search-results', label: '10 — Search Results' },
  { path: '/rating', label: '11 — Rating' },
]

const profileRoutes = [
  { path: '/profile-public', label: '12 — Profile Public' },
  { path: '/profile-owner', label: '13 — Profile Owner' },
]

const statusRoutes = [
  { path: '/error', label: '14 — Error' },
  { path: '/success', label: '15 — Success' },
]
</script>

<style lang="scss">
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100%;
  min-height: 100%;
  min-height: 100dvh;
  background: #0a0a0a;
  font-family: 'Montserrat', sans-serif;
  -webkit-font-smoothing: antialiased;
}

.app-root {
  display: flex;
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;
  /* Центр колонки с телефоном для BottomNav (fixed к viewport) */
  --app-sidebar-w: 220px;
  --app-main-pad-x: 40px;
}

.app-nav {
  width: 220px;
  min-height: 100vh;
  min-height: 100dvh;
  background: #111111;
  border-right: 1px solid #1a1a1a;
  padding: 24px 0;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  overflow-y: auto;
  z-index: 100;

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 20px 20px;
    border-bottom: 1px solid #1a1a1a;
    margin-bottom: 16px;

    span {
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.01em;
    }
  }

  &__section-label {
    padding: 12px 20px 6px;
    font-size: 10px;
    font-weight: 600;
    color: #555555;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  &__link {
    display: block;
    padding: 8px 20px;
    font-size: 13px;
    color: #8d8d93;
    text-decoration: none;
    transition: color 0.15s, background 0.15s;
    border-radius: 0;

    &:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.04);
    }

    &.router-link-active {
      color: #ff6560;
      background: rgba(255, 101, 96, 0.08);
    }
  }
}

.app-main {
  margin-left: 220px;
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 40px 40px;
  min-height: 100vh;
  min-height: 100dvh;
  min-width: 0;
}

.app-phone-frame {
  // Phone frame - adds a subtle device shadow
  position: relative;
  width: 100%;
  max-width: 390px;
  flex-shrink: 1;
  min-width: 0;
  // Без transform: иначе position:fixed у BottomNav привязывается к этому блоку и уезжает при скролле

  // Allow scroll for tall pages (dvh — корректнее в мобильном WebView)
  max-height: calc(100vh - 80px);
  max-height: calc(100dvh - 80px);
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  overflow-wrap: break-word;

  // Hide scrollbar
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  // Вложенный main не показывает свою полосу прокрутки (если где-то остался overflow)
  main {
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
}

@media (max-width: 520px) {
  .app-root {
    --app-sidebar-w: 0px;
    --app-main-pad-x: 8px;
  }

  .app-nav {
    display: none;
  }

  .app-main {
    margin-left: 0;
    padding: 8px max(8px, var(--safe-left)) 8px max(8px, var(--safe-right));
    align-items: stretch;
  }

  .app-phone-frame {
    max-height: calc(100vh - 16px - var(--safe-top) - var(--safe-bottom));
    max-height: calc(100dvh - 16px - var(--safe-top) - var(--safe-bottom));
  }
}
</style>
