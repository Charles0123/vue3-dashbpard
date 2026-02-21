// src/composables/useChartResize.js
import { onMounted, onUnmounted } from "vue";

/**
 * 自動處理 ECharts 圖表隨視窗縮放的 Hook
 * @param {Ref} chartInstance - ECharts 實例的 ref 物件
 */
export function useChartResize(chartInstance) {
  // 定義重繪函式
  const resizeHandler = () => {
    // 如果實例存在，就呼叫 resize
    chartInstance?.resize();
  };

  // 組件掛載時，開始監聽視窗大小變化
  onMounted(() => {
    window.addEventListener("resize", resizeHandler);
  });

  // 組件卸載時，移除監聽（這很重要，避免記憶體洩漏）
  onUnmounted(() => {
    window.removeEventListener("resize", resizeHandler);
  });
}
