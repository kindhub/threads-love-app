<template>
  <div class="feed-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="feed-page__main">
      <div class="feed-page__header">
        <h1 class="feed-page__title">Лента признаний</h1>
      </div>

      <div class="feed-page__cards">
        <article
          v-for="card in feedCards"
          :key="card.id"
          class="feed-page__card"
        >
          <header class="feed-page__card-top-row">
            <time class="feed-page__card-date" :datetime="card.dateIso">{{
              card.dateLabel
            }}</time>
            <span
              v-if="card.showAnonymousBadge"
              class="feed-page__card-anon-badge"
              >Anonymous</span
            >
          </header>

          <div class="feed-page__card-kind">
            <img
              class="feed-page__card-kind-icon"
              :src="iconMessageSquareSrc"
              alt=""
              width="16"
              height="16"
              decoding="async"
            />
            <span class="feed-page__card-kind-label">Признание</span>
          </div>

          <p class="feed-page__card-question">
            <span class="feed-page__card-quote">«</span>{{ card.question
            }}<span class="feed-page__card-quote">»</span>
          </p>

          <div class="feed-page__card-recipient">
            <div class="feed-page__card-recipient-avatar" aria-hidden="true">
              {{ card.recipientInitial }}
            </div>
            <span class="feed-page__card-recipient-label"
              >для {{ card.recipientHandle }}</span
            >
          </div>

          <div class="feed-page__card-reply-box">
            <div
              class="feed-page__card-reply-box-head"
              :id="'feed-reply-label-' + card.id"
            >
              <img
                class="feed-page__card-reply-box-icon"
                :src="iconCornerUpLeftSrc"
                alt=""
                width="16"
                height="16"
                decoding="async"
              />
              <span>Ответить</span>
            </div>
            <textarea
              :id="'feed-reply-input-' + card.id"
              v-model="replyDraftByCardId[card.id]"
              class="feed-page__card-reply-input"
              rows="1"
              placeholder="Напишите ответ…"
              :aria-labelledby="'feed-reply-label-' + card.id"
              :ref="registerReplyTextarea"
              @input="onReplyInput"
            />
          </div>

          <footer class="feed-page__card-footer">
            <div
              class="feed-page__card-stats"
              role="group"
              aria-label="Статистика"
            >
              <button
                type="button"
                class="feed-page__stat-pill feed-page__stat-pill--like"
                :class="{
                  'feed-page__stat-pill--like-active': isCardLiked(card.id),
                }"
                :aria-pressed="isCardLiked(card.id)"
                aria-label="Нравится"
                @click="toggleLike(card.id)"
              >
                <svg
                  class="feed-page__heart-svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    class="feed-page__heart-path"
                    d="M12.1566 2.68919C11.8586 2.39111 11.5049 2.15465 11.1155 1.99333C10.7262 1.832 10.3089 1.74896 9.88741 1.74896C9.46596 1.74896 9.04863 1.832 8.65928 1.99333C8.26993 2.15465 7.91618 2.39111 7.61824 2.68919L6.99991 3.30753L6.38157 2.68919C5.77975 2.08737 4.96351 1.74927 4.11241 1.74927C3.2613 1.74927 2.44506 2.08737 1.84324 2.68919C1.24142 3.29101 0.90332 4.10726 0.90332 4.95836C0.90332 5.80946 1.24142 6.62571 1.84324 7.22753L2.46157 7.84586L6.99991 12.3842L11.5382 7.84586L12.1566 7.22753C12.4547 6.92959 12.6911 6.57584 12.8524 6.18648C13.0138 5.79713 13.0968 5.37981 13.0968 4.95836C13.0968 4.53691 13.0138 4.11959 12.8524 3.73024C12.6911 3.34089 12.4547 2.98713 12.1566 2.68919Z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="feed-page__stat-pill-value">{{
                  likeCount(card)
                }}</span>
              </button>
              <button
                type="button"
                class="feed-page__stat-pill feed-page__stat-pill--star"
                :class="{
                  'feed-page__stat-pill--star-active': isCardStarred(card.id),
                }"
                :aria-pressed="isCardStarred(card.id)"
                aria-label="В избранное"
                @click="toggleStar(card.id)"
              >
                <svg
                  class="feed-page__star-svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    class="feed-page__star-path"
                    d="M7.52193 2.3022C7.67559 1.99091 7.75242 1.83526 7.85672 1.78553C7.94746 1.74227 8.05289 1.74227 8.14363 1.78553C8.24793 1.83526 8.32476 1.99091 8.47842 2.3022L9.9362 5.25551C9.98157 5.34741 10.0042 5.39336 10.0374 5.42904C10.0667 5.46063 10.1019 5.48622 10.141 5.5044C10.1852 5.52494 10.2359 5.53235 10.3373 5.54717L13.5982 6.02379C13.9415 6.07398 14.1132 6.09908 14.1927 6.18295C14.2618 6.25592 14.2943 6.35619 14.2812 6.45584C14.266 6.57038 14.1417 6.69144 13.8931 6.93358L11.5345 9.23094C11.4609 9.30255 11.4242 9.33836 11.4004 9.38096C11.3794 9.41869 11.366 9.46013 11.3608 9.50299C11.3549 9.5514 11.3636 9.60199 11.3809 9.70315L11.9375 12.9481C11.9962 13.2903 12.0255 13.4614 11.9704 13.563C11.9224 13.6513 11.8371 13.7133 11.7382 13.7316C11.6246 13.7527 11.4709 13.6719 11.1636 13.5103L8.24841 11.9772C8.15758 11.9294 8.11217 11.9056 8.06432 11.8962C8.02196 11.8879 7.97839 11.8879 7.93602 11.8962C7.88818 11.9056 7.84276 11.9294 7.75193 11.9772L4.83678 13.5103C4.52944 13.6719 4.37577 13.7527 4.26214 13.7316C4.16328 13.7133 4.07798 13.6513 4.02999 13.563C3.97483 13.4614 4.00418 13.2903 4.06288 12.9481L4.61942 9.70315C4.63677 9.60199 4.64545 9.5514 4.63958 9.50299C4.63438 9.46013 4.6209 9.41869 4.5999 9.38096C4.57618 9.33836 4.53941 9.30255 4.46589 9.23094L2.1072 6.93358C1.8586 6.69144 1.73431 6.57038 1.71918 6.45584C1.70602 6.35619 1.73853 6.25592 1.80766 6.18295C1.88712 6.09908 2.05881 6.07398 2.40219 6.02379L5.66304 5.54717C5.76445 5.53235 5.81515 5.52494 5.85931 5.5044C5.89841 5.48622 5.9336 5.46063 5.96295 5.42904C5.9961 5.39336 6.01878 5.34741 6.06415 5.25551L7.52193 2.3022Z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span
                  class="feed-page__stat-pill-value"
                  :class="{
                    'feed-page__stat-pill-value--muted':
                      !isCardStarred(card.id),
                  }"
                  >{{ favoriteCount(card) }}</span
                >
              </button>
              <button
                type="button"
                class="feed-page__stat-pill feed-page__stat-pill--react"
                :class="{
                  'feed-page__stat-pill--react-active': isCardReacted(card.id),
                }"
                :aria-pressed="isCardReacted(card.id)"
                aria-label="Реакция"
                @click="toggleReact(card.id)"
              >
                <svg
                  class="feed-page__react-svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle class="feed-page__react-face-bg" cx="7" cy="7" r="5.83" />
                  <path
                    class="feed-page__react-face-ring"
                    d="M6.99984 12.8333C10.2215 12.8333 12.8332 10.2217 12.8332 6.99999C12.8332 3.77833 10.2215 1.16666 6.99984 1.16666C3.77818 1.16666 1.1665 3.77833 1.1665 6.99999C1.1665 10.2217 3.77818 12.8333 6.99984 12.8333Z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    class="feed-page__react-mouth"
                    d="M4.6665 8.16666C4.6665 8.16666 5.5415 9.33332 6.99984 9.33332C8.45817 9.33332 9.33317 8.16666 9.33317 8.16666"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    class="feed-page__react-eye"
                    d="M5.25 5.25H5.25583"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    class="feed-page__react-eye"
                    d="M8.75 5.25H8.75583"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span
                  class="feed-page__stat-pill-value"
                  :class="{
                    'feed-page__stat-pill-value--muted':
                      !isCardReacted(card.id),
                  }"
                  >{{ reactionCount(card) }}</span
                >
              </button>
            </div>
            <button type="button" class="feed-page__ask-btn">
              <img
                class="feed-page__ask-btn-icon"
                :src="iconSendSrc"
                alt=""
                width="14"
                height="14"
                decoding="async"
              />
              <span>Спросить</span>
            </button>
          </footer>
        </article>
      </div>
    </main>

    <BottomNav :active-tab="activeTab" :theme="theme" @change="activeTab = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, nextTick } from "vue";
import type { ComponentPublicInstance } from "vue";
import BackgroundPattern from "@/components/layout/BackgroundPattern.vue";
import BottomNav from "@/components/layout/BottomNav.vue";
import TopControls from "@/components/layout/TopControls.vue";
import iconSendSrc from "@/assets/icons/nav-cend.svg";
import iconMessageSquareSrc from "@/assets/icons/icon-message-square.svg";
import iconCornerUpLeftSrc from "@/assets/icons/icon-corner-up-left.svg";

const theme = ref<"dark" | "light">("dark");
const activeTab = ref("home");

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
}

const feedCards = [
  {
    id: 1,
    dateLabel: "17.03.2026",
    dateIso: "2026-03-17",
    showAnonymousBadge: true,
    question: "Как думаешь, мы могли бы все начать заново?",
    recipientHandle: "@lxxchi",
    recipientInitial: "L",
    replyPreview: "",
    likes: 7,
    favorites: 1,
    reactions: 3,
  },
];

type FeedCard = (typeof feedCards)[number];

const replyDraftByCardId = reactive<{ [id: number]: string }>({});
for (const c of feedCards) {
  replyDraftByCardId[c.id] = c.replyPreview;
}

/** Мин./макс. высота поля ответа (px); выше макс. — скролл внутри textarea. */
const REPLY_TA_MIN_H = 44;
const REPLY_TA_MAX_H = 132;

function syncReplyTextareaHeight(el: HTMLTextAreaElement) {
  el.style.height = "auto";
  const sh = el.scrollHeight;
  el.style.height = `${Math.min(Math.max(sh, REPLY_TA_MIN_H), REPLY_TA_MAX_H)}px`;
  el.style.overflowY = sh > REPLY_TA_MAX_H ? "auto" : "hidden";
}

function onReplyInput(e: Event) {
  syncReplyTextareaHeight(e.target as HTMLTextAreaElement);
}

function registerReplyTextarea(el: Element | ComponentPublicInstance | null) {
  if (!el) return;
  const ta = el as HTMLTextAreaElement;
  nextTick(() => syncReplyTextareaHeight(ta));
}

/** Локальный лайк текущего пользователя (+1 к базовому счётчику). */
const likedByUser = reactive<{ [id: number]: boolean }>({});

function isCardLiked(cardId: number): boolean {
  return !!likedByUser[cardId];
}

function toggleLike(cardId: number) {
  likedByUser[cardId] = !likedByUser[cardId];
}

function likeCount(card: FeedCard): number {
  return card.likes + (likedByUser[card.id] ? 1 : 0);
}

const starredByUser = reactive<{ [id: number]: boolean }>({});

function isCardStarred(cardId: number): boolean {
  return !!starredByUser[cardId];
}

function toggleStar(cardId: number) {
  starredByUser[cardId] = !starredByUser[cardId];
}

function favoriteCount(card: FeedCard): number {
  return card.favorites + (starredByUser[card.id] ? 1 : 0);
}

const reactedByUser = reactive<{ [id: number]: boolean }>({});

function isCardReacted(cardId: number): boolean {
  return !!reactedByUser[cardId];
}

function toggleReact(cardId: number) {
  reactedByUser[cardId] = !reactedByUser[cardId];
}

function reactionCount(card: FeedCard): number {
  return card.reactions + (reactedByUser[card.id] ? 1 : 0);
}
</script>

<style scoped lang="scss">
.feed-page {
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
    --feed-title: #ffffff;
    --feed-text: #ffffff;
    --feed-quote: rgba(255, 255, 255, 0.92);
    --feed-muted: #8d8d93;
    --feed-card-bg: #121212;
    --feed-card-border: #2f2f2f;
    --feed-anon-border: #515151;
    --feed-reply-bg: #1e1e1e;
    --feed-pill-bg: #1b1b1b;
    --feed-stat-strong: #ffffff;
    --feed-stat-muted: #8d8d93;
    --feed-avatar-inner1: #3a3a3a;
    --feed-avatar-inner2: #1f1f1f;
    --feed-reply-icon-filter: brightness(0) saturate(100%) invert(58%) sepia(4%)
      saturate(500%) hue-rotate(200deg);
    --feed-ask-outline: #ffffff;
  }

  &[data-theme="light"] {
    background: #ffffff;
    --feed-title: #262626;
    --feed-text: #262626;
    --feed-quote: rgba(38, 38, 38, 0.92);
    --feed-muted: #8d8d93;
    --feed-card-bg: #e4e4e4;
    --feed-card-border: #d3d3d3;
    --feed-anon-border: #c8c8c8;
    --feed-reply-bg: #e4e4e4;
    --feed-pill-bg: #e4e4e4;
    --feed-stat-strong: #262626;
    --feed-stat-muted: #6b6b6b;
    --feed-avatar-inner1: #e8e8e8;
    --feed-avatar-inner2: #d0d0d0;
    --feed-reply-icon-filter: brightness(0) saturate(100%) invert(52%) sepia(5%)
      saturate(300%) hue-rotate(180deg);
    --feed-ask-outline: #262626;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    z-index: 2;
  }

  &__header {
    position: sticky;
    top: 0;
    flex-shrink: 0;
    padding: 80px 26px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }

  &__title {
    font-size: 32px;
    font-weight: 700;
    text-align: center;
    color: var(--feed-title);
  }

  &__cards {
    padding: 8px 26px var(--content-pad-bottom-nav);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__card {
    background: var(--feed-card-bg);
    border: 1px solid var(--feed-card-border);
    border-radius: 16px;
    padding: 18px 18px 16px;
    box-sizing: border-box;
  }

  &__card-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__card-date {
    font-size: 13px;
    font-weight: 500;
    color: var(--feed-muted);
    line-height: 1.3;
  }

  &__card-anon-badge {
    flex-shrink: 0;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 500;
    background: rgba(255, 255, 255, 0.1);
    color: var(--feed-muted);
    line-height: 1.2;
  }

  &__card-kind {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 16px;
  }

  &__card-kind-icon {
    display: block;
    flex-shrink: 0;
  }

  &__card-kind-label {
    font-size: 13px;
    font-weight: 600;
    color: #ff6a63;
    line-height: 1.2;
  }

  &__card-question {
    margin: 0 0 16px;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.35;
    letter-spacing: -0.02em;
    color: var(--feed-text);
  }

  &__card-quote {
    color: var(--feed-quote);
  }

  &__card-recipient {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }

  &__card-recipient-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    color: var(--feed-stat-strong);
    background: linear-gradient(
      145deg,
      var(--feed-avatar-inner1) 0%,
      var(--feed-avatar-inner2) 100%
    );
    border: 2px solid #ff6a63;
    box-shadow: 0 0 10px rgba(255, 106, 99, 0.35);
  }

  &__card-recipient-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--feed-muted);
    line-height: 1.3;
  }

  &__card-reply-box {
    background: var(--feed-reply-bg);
    border-radius: 14px;
    padding: 16px;
    margin-bottom: 16px;
  }

  &__card-reply-box-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 16px;
    font-size: 12px;
    font-weight: 500;
    color: var(--feed-muted);
    line-height: 1.2;
  }

  &__card-reply-box-icon {
    display: block;
    flex-shrink: 0;
    filter: var(--feed-reply-icon-filter);
  }

  &__card-reply-input {
    display: block;
    width: 100%;
    margin: 0;
    padding: 0;
    min-height: 44px;
    max-height: 132px;
    border: none;
    border-radius: 0;
    background: transparent;
    outline: none;
    resize: none;
    overflow-x: hidden;
    overflow-y: hidden;
    font-family: inherit;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.45;
    color: var(--feed-text);
    box-sizing: border-box;

    &::placeholder {
      color: var(--feed-muted);
      opacity: 0.85;
    }

    &:focus-visible {
      outline: none;
    }
  }

  &__card-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-top: 4px;
  }

  &__card-stats {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  &__stat-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border: none;
    border-radius: 999px;
    background: var(--feed-pill-bg);
    cursor: pointer;
    font-family: inherit;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 2px solid #ff6761;
      outline-offset: 2px;
    }

    &:active {
      opacity: 0.9;
    }
  }

  &__stat-pill-icon {
    display: block;
    flex-shrink: 0;
  }

  &__heart-svg {
    display: block;
    flex-shrink: 0;
  }

  &__heart-path {
    fill: none;
    stroke: var(--feed-stat-muted);
    stroke-width: 1;
    transition: fill 0.16s ease, stroke 0.16s ease;
  }

  &__stat-pill--like-active &__heart-path {
    fill: #ff3b5c;
    stroke: #ff3b5c;
  }

  &__star-svg {
    display: block;
    flex-shrink: 0;
  }

  &__star-path {
    fill: none;
    stroke: var(--feed-stat-muted);
    stroke-width: 1;
    transition: fill 0.16s ease, stroke 0.16s ease;
  }

  &__stat-pill--star-active &__star-path {
    fill: #ffc936;
    stroke: #ffc936;
  }

  &__react-svg {
    display: block;
    flex-shrink: 0;
  }

  &__react-face-bg {
    fill: #3daa5c;
    opacity: 0;
    transition: opacity 0.16s ease;
  }

  &__stat-pill--react-active &__react-face-bg {
    opacity: 1;
  }

  &__react-face-ring {
    fill: none;
    stroke: var(--feed-stat-muted);
    stroke-width: 1;
    transition: opacity 0.16s ease;
  }

  &__stat-pill--react-active &__react-face-ring {
    opacity: 0;
  }

  &__react-mouth,
  &__react-eye {
    fill: none;
    stroke: var(--feed-stat-muted);
    stroke-width: 1.15;
    stroke-linecap: round;
    transition: stroke 0.16s ease;
  }

  &__stat-pill--react-active &__react-mouth,
  &__stat-pill--react-active &__react-eye {
    stroke: #d8d8d8;
  }

  &__stat-pill-value {
    font-size: 13px;
    font-weight: 600;
    color: var(--feed-stat-strong);
    line-height: 1;
  }

  &__stat-pill-value--muted {
    color: var(--feed-stat-muted);
  }

  &__ask-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 25px;
    padding: 0 8px;
    border: none;
    border-radius: 999px;
    cursor: pointer;
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    color: #7E7E7E;
    background: rgba(255, 255, 255, 0.1);
    flex-shrink: 0;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 2px solid var(--feed-ask-outline);
      outline-offset: 2px;
    }

    &:active {
      opacity: 0.92;
    }
  }

  &__ask-btn-icon {
    display: block;
    flex-shrink: 0;
  }
}
</style>
