<template>
    <div class="chart-wrapper">
      <div ref="chartRef" class="echart-container"></div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, watch, onUnmounted } from 'vue';
  import * as echarts from 'echarts'; // 確保你是引入全部
  
  const props = defineProps({
    option: {
      type: Object,
      default: () => ({})
    }
  });
  
  const chartRef = ref(null);
  let chartInstance = null;
  
  // 初始化圖表
  const initChart = () => {
    // 防呆：如果 DOM 不存在，就不執行
    if (!chartRef.value) return;
  
    // 避免重複 init
    if (chartInstance) {
      chartInstance.dispose();
    }
  
    chartInstance = echarts.init(chartRef.value);
    
    // 如果 props.option 是空的，給一個預設的空狀態或 loading
    chartInstance.setOption(props.option || {});
  };
  
  onMounted(() => {
    initChart();
    
    // 簡單的 resize 監聽
    window.addEventListener('resize', () => chartInstance?.resize());
  });
  
  onUnmounted(() => {
    window.removeEventListener('resize', () => chartInstance?.resize());
    chartInstance?.dispose();
  });
  
  // 監聽數據變化
  watch(() => props.option, (newVal) => {
    if (chartInstance) {
      chartInstance.setOption(newVal, true); // true = 不合併，強制更新
    }
  }, { deep: true });
  </script>
  
  <style scoped>
.chart-wrapper {
  width: 100%;
  height: 100%;
  min-height: 320px;
  border-radius: var(--radius-sm);
  background: var(--color-background-mute);
}

.echart-container {
  width: 100%;
  height: 100%;
  min-height: 320px;
}
</style>