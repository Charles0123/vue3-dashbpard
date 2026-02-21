<template>
  <div class="page-view pricing-view">
    <section class="page-section">
      <h2 class="section-title">方案與定價</h2>
      <p class="section-desc">依使用規模選擇方案，支援製程儀表板、任務管理與數據分析。</p>

      <div class="pricing-cards">
        <article v-for="plan in plans" :key="plan.id" class="pricing-card" :class="{ featured: plan.featured }">
          <h3 class="plan-name">{{ plan.name }}</h3>
          <p class="plan-desc">{{ plan.desc }}</p>
          <div class="plan-price">
            <span class="currency">NT$</span>
            <span class="amount">{{ plan.price }}</span>
            <span class="period">/ {{ plan.period }}</span>
          </div>
          <ul class="plan-features">
            <li v-for="(f, i) in plan.features" :key="i">{{ f }}</li>
          </ul>
          <button type="button" class="plan-cta">選擇方案</button>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
const plans = [
  {
    id: 'starter',
    name: '入門版',
    desc: '小型團隊、單一產線',
    price: '0',
    period: '月',
    featured: false,
    features: ['1 個儀表板', '任務管理（Kanban）', '基本圖表', '社群支援'],
  },
  {
    id: 'professional',
    name: '專業版',
    desc: '多產線、多專案',
    price: '2,980',
    period: '月',
    featured: true,
    features: ['無限儀表板', '任務 + 權限管理', '進階圖表與匯出', 'Email 支援', 'API 存取'],
  },
  {
    id: 'enterprise',
    name: '企業版',
    desc: '全廠、多廠區',
    price: '洽詢',
    period: '年',
    featured: false,
    features: ['專業版全部功能', 'SSO / LDAP', '專屬客服', 'SLA 保證', '客製報表'],
  },
]
</script>

<style scoped>
.pricing-view {
  max-width: 960px;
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

.pricing-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.pricing-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pricing-card.featured {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.plan-name {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.plan-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin: 0;
}

.plan-price {
  margin: 0.5rem 0;
}

.currency {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.amount {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-heading);
}

.period {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.plan-features {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  font-size: 0.875rem;
  color: var(--color-text);
}

.plan-features li {
  padding: 0.25rem 0;
  padding-left: 1.25rem;
  position: relative;
}

.plan-features li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: bold;
}

.plan-cta {
  padding: 0.6rem 1rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: white;
  background: var(--accent);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  margin-top: 0.5rem;
}

.plan-cta:hover {
  background: var(--accent-hover);
}
</style>
