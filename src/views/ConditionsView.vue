<template>
  <div class="page-view conditions-view">
    <section class="page-section">
      <h2 class="section-title">條款與條件</h2>
      <p class="section-desc">使用本製程儀表板與相關服務前，請閱讀以下條款。</p>

      <div class="conditions-card">
        <div class="condition-block">
          <h3>1. 服務說明</h3>
          <p>本系統提供製程儀表板、任務管理（Kanban）及數據分析等功能，供授權使用者於約定範圍內使用。</p>
        </div>
        <div class="condition-block">
          <h3>2. 使用規範</h3>
          <p>使用者應合法、合理使用服務，不得從事干擾系統運作、竊取資料或侵害他人權益之行為。違反者本公司得暫停或終止其使用。</p>
        </div>
        <div class="condition-block">
          <h3>3. 資料與隱私</h3>
          <p>我們依隱私權政策處理個人資料與製程數據。數據僅用於提供服務與改善產品，不會在未經同意下提供予第三人。</p>
        </div>
        <div class="condition-block">
          <h3>4. 免責聲明</h3>
          <p>系統以「現狀」提供，本公司不保證服務不中斷或無錯誤。因使用本服務所生之商業決策或損失，使用者需自行負責。</p>
        </div>
        <div class="condition-block contact">
          <h3>5. 聯絡方式</h3>
          <p>條款或服務相關問題，請聯絡：<br><strong>service@example.com</strong> 或 客服專線 <strong>(02) 1234-5678</strong>。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.conditions-view {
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

.conditions-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.5rem;
}

.condition-block {
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-border);
}

.condition-block:last-child {
  border-bottom: none;
}

.condition-block h3 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0 0 0.5rem 0;
}

.condition-block p {
  font-size: 0.9375rem;
  color: var(--color-text);
  margin: 0;
  line-height: 1.6;
}

.condition-block.contact p {
  margin-top: 0.25rem;
}
</style>
