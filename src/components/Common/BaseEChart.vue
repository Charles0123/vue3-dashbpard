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
  /* 2. 關鍵 CSS：一定要有高度！ */
  .chart-wrapper {
    width: 100%;
    height: 400px; /* 先寫死 400px 確保能看到 */
    border: 1px dashed #ccc; /* 加個虛線框，讓你知道它在哪 */
  }
  
  .echart-container {
    width: 100%;
    height: 100%;
  }
  </style>