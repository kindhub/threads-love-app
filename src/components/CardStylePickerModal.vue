<template>
  <div
    v-show="open"
    class="card-style-picker-modal"
    :class="{ 'card-style-picker-modal--light': props.theme === 'light' }"
    role="presentation"
    @keydown.esc.prevent="handleClose"
  >
      <div
        class="card-style-picker-modal__backdrop"
        aria-hidden="true"
        @click="handleClose"
      ></div>
      <div
        id="card-style-picker-dialog"
        ref="dialogRef"
        class="card-style-picker-modal__panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
        @click.stop
        @keydown.esc.prevent="handleClose"
      >
        <div class="card-style-picker-modal__head">
          <h2 :id="titleId" class="card-style-picker-modal__title">
            Выбери стиль <br>для твоего репоста
          </h2>
          <button
            type="button"
            class="card-style-picker-modal__close"
            aria-label="Закрыть"
            @click="handleClose"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 1L13 13M13 1L1 13"
                :stroke="props.theme === 'light' ? '#262626' : 'white'"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <div class="card-style-picker-modal__grid">
          <button
            v-for="item in styles"
            :key="item.id"
            type="button"
            class="card-style-picker-modal__swatch"
            :class="{
              'card-style-picker-modal__swatch--selected': item.id === pendingId,
            }"
            :aria-pressed="item.id === pendingId"
            :aria-label="item.name"
            @click="pendingId = item.id"
          >
            <span
              class="card-style-picker-modal__swatch-img"
              :style="{ backgroundImage: `url(${item.src})` }"
            />
          </button>
        </div>

        <button
          type="button"
          class="card-style-picker-modal__apply"
          @click="handleApply"
        >
          <span class="card-style-picker-modal__apply-label">Применить</span>
        </button>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from "vue";
import {
  CARD_STYLES,
  type CardStyleId,
} from "@/data/cardStyles";

const props = withDefaults(
  defineProps<{
    open: boolean;
    modelValue: CardStyleId;
    theme?: "dark" | "light";
  }>(),
  {
    theme: "dark",
  },
);

const emit = defineEmits<{
  "update:open": [value: boolean];
  "update:modelValue": [value: CardStyleId];
}>();

const titleId = `card-style-picker-title-${Math.random().toString(36).slice(2, 9)}`;
const dialogRef = ref<HTMLElement | null>(null);

const styles = CARD_STYLES;

const pendingId = ref<CardStyleId>(props.modelValue);

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      pendingId.value = props.modelValue;
      nextTick(() => dialogRef.value?.focus());
    }
  }
);

watch(
  () => props.modelValue,
  (v) => {
    if (props.open) pendingId.value = v;
  }
);

function handleClose() {
  emit("update:open", false);
}

function handleApply() {
  emit("update:modelValue", pendingId.value);
  emit("update:open", false);
}
</script>

<style scoped lang="scss">
.card-style-picker-modal {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: calc(64px + var(--safe-top, env(safe-area-inset-top, 0px)));
  padding-left: max(0px, var(--safe-left, env(safe-area-inset-left, 0px)));
  padding-right: max(0px, var(--safe-right, env(safe-area-inset-right, 0px)));
  box-sizing: border-box;
  pointer-events: auto;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.card-style-picker-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
}

.card-style-picker-modal__panel {
  position: relative;
  z-index: 1;
  width: min(338px, calc(100% - 24px));
  max-height: min(
    420px,
    calc(100vh - 100px - var(--safe-top, env(safe-area-inset-top, 0px)) - var(--safe-bottom, env(safe-area-inset-bottom, 0px)))
  );

  @supports (height: 100dvh) {
    max-height: min(
      420px,
      calc(100dvh - 100px - var(--safe-top, env(safe-area-inset-top, 0px)) - var(--safe-bottom, env(safe-area-inset-bottom, 0px)))
    );
  }
  height: auto;
  min-height: 0;
  box-sizing: border-box;
  padding: 24px 24px 20px;
  margin-bottom: max(16px, var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
  border-radius: 16px;
  background: #121212;
  border: 1px solid #2f2f2f;
  display: flex;
  flex-direction: column;
  outline: none;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.card-style-picker-modal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
  margin-bottom: 32px;
}

.card-style-picker-modal__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
  color: #ffffff;
}

.card-style-picker-modal__close {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:focus-visible {
    outline: 2px solid #ff6761;
    outline-offset: 2px;
  }

  &:active {
    opacity: 0.88;
  }
}

.card-style-picker-modal__grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 136px));
  grid-auto-rows: 63px;
  gap: 16px;
  justify-content: center;
  align-content: start;
  margin-bottom: 24px;
  width: 100%;
  max-width: 288px;
  margin-left: auto;
  margin-right: auto;
}

.card-style-picker-modal__swatch {
  width: 136px;
  height: 63px;
  padding: 0;
  border-radius: 15.5px;
  border: 1px solid #515151;
  box-sizing: border-box;
  cursor: pointer;
  overflow: hidden;
  background: #1a1a1a;

  &--selected {
    border-color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid #ff6761;
    outline-offset: 2px;
  }

  &:active:not(&--selected) {
    opacity: 0.92;
  }
}

.card-style-picker-modal__swatch-img {
  display: block;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.card-style-picker-modal__apply {
  flex-shrink: 0;
  width: 100%;
  max-width: 290px;
  height: 56px;
  margin: 0 auto;
  padding: 0;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  background: linear-gradient(126deg, #feae97 8.96%, #ff6761 54.39%, #ffb26f 93.34%);
  box-shadow: 0 10px 28px 0 rgba(255, 108, 98, 0.5), 0 -1px 4px 0 rgba(255, 255, 255, 0.6) inset,
    0 1px 2px 0 #ff6a63;

  &:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 2px;
  }

  &:active {
    opacity: 0.92;
  }
}

.card-style-picker-modal__apply-label {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.2;
}

.card-style-picker-modal--light .card-style-picker-modal__panel {
  background: #e4e4e4;
  border-color: #d3d3d3;
}

.card-style-picker-modal--light .card-style-picker-modal__title {
  color: #262626;
}

.card-style-picker-modal--light .card-style-picker-modal__swatch {
  border-color: #c8c8c8;
  background: #e4e4e4;

  &--selected {
    border-color: #262626;
  }
}
</style>
