<script setup>
import AnalysisView from '@/views/AnalysisView.vue'
</script>

<template>
  <div class="app">
    <header class="app-header">
      <div class="header-inner">
        <h1 class="app-title">儀表板</h1>
        <p class="app-subtitle">數據分析與圖表檢視</p>
      </div>
    </header>
    <main class="app-main">
      <AnalysisView />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

.app-header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: 1.25rem 0;
  margin-bottom: var(--section-gap);
  box-shadow: var(--shadow-sm);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.app-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
  margin: 0 0 0.25rem 0;
}

.app-subtitle {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin: 0;
}

.app-main {
  padding: 0;
}
</style>
