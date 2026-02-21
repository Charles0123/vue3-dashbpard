<script setup>
import { ref, computed } from 'vue';
import BaseEChart from '@/components/Common/BaseEChart.vue'; 
// 引入剛剛寫好的工具
import { 
  financialData, 
  productionData, 
  rndData, 
  getChartOption 
} from '@/utils/chartHelpers';

// 狀態
const currentMetric = ref('finance'); // 當前選擇的指標 (finance, production, rnd)
const currentChartType = ref('bar');  // 當前選擇的圖表 (bar, line, pie)

// 計算屬性：根據選擇，動態算出當前的數據包
const currentData = computed(() => {
  if (currentMetric.value === 'production') return productionData;
  if (currentMetric.value === 'rnd') return rndData;
  return financialData;
});

// 計算屬性：最終傳給 ECharts 的 Option
const chartOption = computed(() => {
  return getChartOption(currentData.value, currentChartType.value);
});
</script>

<template>
  <div class="analysis-view">
    <section class="controls-card card">
      <h2 class="controls-title">篩選條件</h2>
      <div class="controls-row">
        <div class="field">
          <label class="field-label">資料指標</label>
          <select v-model="currentMetric" class="select">
            <option value="finance">會計報表</option>
            <option value="production">生產稼動率</option>
            <option value="rnd">研發完成度</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label">圖表類型</label>
          <select v-model="currentChartType" class="select">
            <option value="bar">長條圖</option>
            <option value="line">折線圖</option>
            <option value="pie">圓餅圖</option>
          </select>
        </div>
      </div>
    </section>

    <section class="chart-card card">
      <div class="chart-container">
        <BaseEChart :option="chartOption" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.analysis-view {
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.controls-card {
  padding: 1.25rem 1.5rem;
}

.controls-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0 0 1rem 0;
}

.controls-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: flex-end;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  min-width: 160px;
}

.field-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.select {
  padding: 0.5rem 2rem 0.5rem 0.75rem;
  font-size: 0.9375rem;
  color: var(--color-text);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23475569' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.6rem center;
}

.select:hover {
  border-color: var(--color-border-hover);
}

.select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-muted);
}

.chart-card {
  padding: 1.25rem 1.5rem;
}

.chart-container {
  height: 400px;
  min-height: 320px;
}
</style>