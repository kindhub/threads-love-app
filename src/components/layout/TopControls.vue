<template>
  <div class="top-controls">
    <LangSwitcher :theme="theme" />

    <!-- Theme toggle: track + sliding thumb (макет dark left / light right) -->
    <button
      type="button"
      class="top-controls__theme-toggle"
      :class="{ 'top-controls__theme-toggle--light': theme === 'light' }"
      role="switch"
      :aria-checked="theme === 'light'"
      aria-label="Переключить тему"
      @click="$emit('theme-toggle')"
    >
      <span class="top-controls__theme-thumb" aria-hidden="true">
        <!-- 24×24 как в макете: стекло + луна -->
        <svg
          v-show="theme === 'dark'"
          class="top-controls__thumb-graphic"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="12" fill="white" fill-opacity="0.1" />
          <path
            d="M17.9999 12.5267C17.8951 13.6615 17.4692 14.7429 16.7721 15.6445C16.075 16.5461 15.1356 17.2305 14.0637 17.6177C12.9919 18.0049 11.8319 18.0787 10.7196 17.8307C9.60728 17.5827 8.5886 17.023 7.78275 16.2172C6.97691 15.4113 6.41723 14.3927 6.16921 13.2803C5.92118 12.168 5.99508 11.0081 6.38224 9.9362C6.7694 8.86434 7.45382 7.92491 8.35541 7.22784C9.257 6.53076 10.3385 6.10487 11.4733 6C10.8089 6.89884 10.4892 8.0063 10.5723 9.12094C10.6554 10.2356 11.1358 11.2834 11.9262 12.0737C12.7166 12.8641 13.7643 13.3445 14.879 13.4276C15.9936 13.5108 17.1011 13.1911 17.9999 12.5267Z"
            stroke="white"
            stroke-width="1"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <!-- 24×24 светлая тема — макет Figma -->
        <svg
          v-show="theme === 'light'"
          class="top-controls__thumb-graphic"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="12" fill="#FF6560" />
          <g clip-path="url(#top-controls-thumb-sun-clip)">
            <path
              d="M12 15.3333C13.8409 15.3333 15.3333 13.841 15.3333 12C15.3333 10.1591 13.8409 8.66667 12 8.66667C10.159 8.66667 8.66663 10.1591 8.66663 12C8.66663 13.841 10.159 15.3333 12 15.3333Z"
              stroke="white"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path d="M12 4.66667V6.00001" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M12 18V19.3333" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6.81335 6.81334L7.76002 7.76001" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M16.24 16.24L17.1867 17.1867" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M4.66663 12H5.99996" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M18 12H19.3333" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6.81335 17.1867L7.76002 16.24" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M16.24 7.76001L17.1867 6.81334" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
          </g>
          <defs>
            <clipPath id="top-controls-thumb-sun-clip">
              <rect width="16" height="16" fill="white" transform="translate(4 4)" />
            </clipPath>
          </defs>
        </svg>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import LangSwitcher from './LangSwitcher.vue'

withDefaults(
  defineProps<{
    theme?: 'dark' | 'light'
  }>(),
  {
    theme: 'dark',
  },
)

defineEmits<{
  (e: 'theme-toggle'): void
}>()
</script>

<style scoped lang="scss">
// Размеры как в макете SVG: 47×31
$track-w: 47px;
$track-h: 31px;
$thumb: 24px;
$inset: 3px;
// (47 - 2*border) - 2*inset - thumb = 45 - 6 - 25 = 14px сдвиг
$thumb-travel: 14px;

.top-controls {
  position: absolute;
  top: calc(26.5px + var(--safe-top, env(safe-area-inset-top, 0px)));
  left: max(26.5px, var(--safe-left, env(safe-area-inset-left, 0px)));
  right: max(26.5px, var(--safe-right, env(safe-area-inset-right, 0px)));
  min-height: 31px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  pointer-events: auto;
  z-index: 10;

  &__theme-toggle {
    box-sizing: border-box;
    width: $track-w;
    height: $track-h;
    padding: 0;
    margin: 0;
    margin-left: auto;
    flex-shrink: 0;
    border: 1px solid #333333;
    border-radius: calc($track-h / 2);
    background: #1a1a1a;
    cursor: pointer;
    position: relative;
    transition:
      background 0.22s ease,
      border-color 0.22s ease;

    &:focus-visible {
      outline: 2px solid #ff6560;
      outline-offset: 2px;
    }

    &--light {
      background: #e4e4e4;
      border-color: #d3d3d3;
    }
  }

  &__theme-thumb {
    position: absolute;
    top: 50%;
    left: $inset;
    width: $thumb;
    height: $thumb;
    margin-top: calc(-1 * $thumb / 2);
    border-radius: 50%;
    overflow: hidden;
    background: #262626;
    display: block;
    line-height: 0;
    transition:
      transform 0.26s cubic-bezier(0.4, 0, 0.2, 1),
      background 0.22s ease,
      box-shadow 0.22s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);

    .top-controls__theme-toggle--light & {
      transform: translateX($thumb-travel);
      background: #ff6560;
      box-shadow: 0 1px 4px rgba(255, 107, 107, 0.45);
    }
  }

  &__thumb-graphic {
    display: block;
    width: 100%;
    height: 100%;
  }
}
</style>
