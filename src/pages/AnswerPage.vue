<template>
  <div class="answer-page" :data-theme="theme">
    <BackgroundPattern :theme="theme" />
    <TopControls :theme="theme" @theme-toggle="toggleTheme" />

    <main class="answer-page__main">
      <div class="answer-page__meta">
        <button type="button" class="answer-page__back" @click="goBack">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M12.5 5L7.5 10L12.5 15" stroke="#8D8D93" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Назад
        </button>
      </div>
      <div class="answer-page__reply-title">
        Признание:
      </div>
      <div class="answer-page__question-card">
        <div class="answer-page__question-top">
          <div class="answer-page__question-date" aria-hidden="true">17.03.2026
          </div>
          <div class="answer-page__anon-badge">Anonymous</div>
        </div>
        <p class="answer-page__question-text">
          Как думаешь, мы могли бы все начать заново?
        </p>
      </div>
      <div class="answer-page__reply-title">
        Твой ответ:
      </div>
      <div class="answer-page__reply-wrap">
        
        <textarea
          v-model="replyText"
          class="answer-page__reply"
          :class="{ 'answer-page__reply--error': replyEmptyError }"
          placeholder="Напиши свой ответ..."
          rows="5"
          :aria-invalid="replyEmptyError"
          @input="replyEmptyError = false"
        />
      </div>

      <button class="answer-page__btn-send" type="button" @click="handleSend">
        <span>Ответить</span>
      </button>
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

const router = useRouter()
const theme = ref<'dark' | 'light'>('dark')
const activeTab = ref('home')
const replyText = ref('')
const replyEmptyError = ref(false)

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function goBack() {
  router.back()
}

function handleSend() {
  if (!replyText.value.trim()) {
    replyEmptyError.value = true
    return
  }
  replyEmptyError.value = false
  router.push('/success')
}
</script>

<style scoped lang="scss">
.answer-page {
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
    --answer-card-bg: #121212;
    --answer-card-border: #2f2f2f;
    --answer-field-bg: #212121;
    --answer-field-border: #424242;
    --answer-heading: #ffffff;
    --answer-muted-on-card: #555555;
    --answer-anon-bg: rgba(255, 255, 255, 0.1);
  }

  &[data-theme='light'] {
    background: #ffffff;
    --answer-card-bg: #e4e4e4;
    --answer-card-border: #d3d3d3;
    --answer-field-bg: #e4e4e4;
    --answer-field-border: #d3d3d3;
    --answer-heading: #262626;
    --answer-muted-on-card: #6b6b6b;
    --answer-anon-bg: rgba(0, 0, 0, 0.06);
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 80px 26px var(--content-pad-bottom-nav);
    box-sizing: border-box;
    z-index: 2;
  }

  &__meta {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    max-width: 337px;
  }

  &__back {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 0;
    font-size: 14px;
    color: #8d8d93;
    cursor: pointer;
    background: none;
    border: none;
    font-family: inherit;

    &:active {
      opacity: 0.8;
    }
  }

  &__category {
    font-size: 13px;
    font-weight: 500;
    color: #ff6560;
    flex-shrink: 0;
  }

  &__question-card {
    width: 100%;
    max-width: 337px;
    min-height: 0;
    background: var(--answer-card-bg);
    border: 1px solid var(--answer-card-border);
    border-radius: 16px;
    padding: 16px 20px 20px;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  &__question-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  &__question-date {
    font-size: 12px;
    color: #8d8d93;
  }

  &__anon-badge {
    flex-shrink: 0;
    background: var(--answer-anon-bg);
    border-radius: 16px;
    padding: 4px 14px;
    font-size: 11px;
    color: var(--answer-muted-on-card);
    align-self: flex-start;
  }

  &__question-text {
    margin: 0;
    font-size: 24px;
    font-weight: 600;
    line-height: 1.5;
    color: var(--answer-heading);
  }

  &__reply-title {
    font-style: 16px;
    font-weight: 600;
    color: var(--answer-heading);
  }

  &__reply-wrap {
    flex-shrink: 0;
    width: 100%;
    max-width: 337px;
    height: 159px;
  }

  &__reply {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    background: var(--answer-field-bg);
    border: 1px solid var(--answer-field-border);
    border-radius: 16px;
    padding: 16px 20px;
    font-size: 15px;
    color: var(--answer-heading);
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

  &__btn-send {
    width: 100%;
    max-width: 338px;
    height: 55px;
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
