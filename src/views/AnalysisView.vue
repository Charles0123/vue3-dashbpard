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
  <div>
    <div class="controls">
      <select v-model="currentMetric">
        <option value="finance">會計報表</option>
        <option value="production">生產稼動率</option>
        <option value="rnd">研發完成度</option>
      </select>

      <select v-model="currentChartType">
        <option value="bar">長條圖</option>
        <option value="line">折線圖</option>
        <option value="pie">圓餅圖</option>
      </select>
    </div>

    <div class="chart-container" style="height: 400px;">
      <BaseEChart :option="chartOption" />
    </div>
  </div>
</template>