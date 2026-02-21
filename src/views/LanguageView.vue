<template>
  <div class="page-view language-view">
    <section class="page-section">
      <h2 class="section-title">語言設定</h2>
      <p class="section-desc">選擇介面顯示語言（目前為前端示範，實際語系可接 i18n）。</p>

      <div class="language-card">
        <div class="current-lang">
          <span class="label">目前語言</span>
          <span class="value">{{ currentLabel }}</span>
        </div>
        <div class="lang-options">
          <button
            v-for="opt in options"
            :key="opt.code"
            type="button"
            class="lang-btn"
            :class="{ active: locale === opt.code }"
            @click="locale = opt.code"
          >
            {{ opt.label }}
          </button>
        </div>
        <p class="lang-note">切換後將更新導航、按鈕與靜態文案。圖表與數據欄位名稱可依語系檔擴充。</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const locale = ref('zh-TW')

const options = [
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
]

const currentLabel = computed(() => options.find((o) => o.code === locale.value)?.label ?? '繁體中文')
</script>

<style scoped>
.language-view {
  max-width: 480px;
  margin: 0 auto;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 0.5rem 0;
}

.section-desc {
  color: var(--color-text-muted);
  margin: 0 0 2rem 0;
  font-size: 0.9375rem;
}

.language-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.5rem;
}

.current-lang {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.current-lang .label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.current-lang .value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
}

.lang-options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.lang-btn {
  padding: 0.5rem 1rem;
  font-size: 0.9375rem;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

.lang-btn:hover {
  border-color: var(--color-border-hover);
}

.lang-btn.active {
  border-color: var(--accent);
  background: var(--accent-muted);
  color: var(--accent);
}

.lang-note {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
}
</style>
