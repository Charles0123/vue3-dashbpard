<template>
  <div class="page-view about-view">
    <section class="page-section">
      <h2 class="section-title">關於本系統</h2>
      <p class="section-desc">製程儀表板整合任務管理、數據分析與視覺化，協助產線與專案追蹤。</p>

      <div class="about-blocks">
        <div class="about-block">
          <h3>功能概覽</h3>
          <ul>
            <li><strong>儀表板</strong>：財務、生產稼動、研發等指標圖表切換</li>
            <li><strong>任務管理（Kanban）</strong>：DRAFT → IN PROGRESS → EDITING → DONE 製程任務追蹤</li>
            <li><strong>數據分析</strong>：長條圖、折線圖、圓餅圖與篩選</li>
            <li><strong>右側面板</strong>：完成數、效率環圖、行程計畫</li>
          </ul>
        </div>
        <div class="about-block">
          <h3>技術架構</h3>
          <p>Vue 3、Vite、Vue Router、ECharts。介面支援深色／淺色主題，響應式版面。</p>
        </div>
        <div class="about-block">
          <h3>聯絡我們</h3>
          <p>若有合作或客製需求，歡迎透過系統內「Conditions」頁的聯絡方式與我們聯繫。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.about-view {
  max-width: 720px;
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

.about-blocks {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.about-block {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
}

.about-block h3 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0 0 0.75rem 0;
}

.about-block p,
.about-block ul {
  font-size: 0.9375rem;
  color: var(--color-text);
  margin: 0;
  line-height: 1.6;
}

.about-block ul {
  list-style: none;
  padding: 0;
}

.about-block li {
  padding: 0.25rem 0;
  padding-left: 1.25rem;
  position: relative;
}

.about-block li::before {
  content: '·';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: bold;
}
</style>
