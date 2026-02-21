# vue3-dashboard

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```


#資料夾結構圖
src/
├── components/
│   ├── Business/
│   │   ├── MetricSelector.vue  (指標選擇器)
│   │   └── ChartTypeSwitcher.vue (圖表類型切換)
│   ├── Common/
│   │   └── BaseEChart.vue      (封裝 ECharts 的通用組件)
├── composables/
│   └── useChartResize.js       (處理視窗響應式 hook)
├── views/
│   ├── DashboardLayout.vue     (主版型)
│   ├── AnalysisView.vue        (主要分析頁面)
├── stores/
│   └── dashboardStore.js       (資料流中心)
├── utils/
    └── chartHelpers.js

#指標 (Metrics) 與 圖表 (Charts) 對照設計  

類別 A：財務與會計 (Finance & Accounting)
指標 1：營收與淨利趨勢 (Revenue vs Net Profit)

數據特性： 時間序列、雙軸對比。

推薦圖表： 混合圖 (Mix Line & Bar)。柱狀圖表示營收，折線圖表示淨利率。

指標 2：成本結構分析 (Cost Structure)

數據特性： 部分佔整體。

推薦圖表： 南丁格爾玫瑰圖 (Nightingale Rose Chart) 或 環形圖 (Doughnut Chart)。

類別 B：生產與製造 (Production - 你提到的重點)
指標 3：設備稼動率 (OEE - Overall Equipment Effectiveness)

數據特性： 單一數值與目標值的差距 (0-100%)。

推薦圖表： 儀表板 (Gauge Chart)。這非常有視覺衝擊力，可以做三個儀表分別顯示「可用性」、「性能」、「品質」。

指標 4：生產良率與缺陷分析 (Yield Rate & Defect Types)

數據特性： 類別比較。

推薦圖表： 堆疊柱狀圖 (Stacked Bar) 或 樹狀圖 (Treemap) (用來顯示哪種缺陷佔比最大)。

類別 C：研發與專案 (R&D)
指標 5：研發完成度與燃盡圖 (Sprint Burn-down)

數據特性： 隨時間遞減或累積。

推薦圖表： 階梯折線圖 (Step Line Chart) 或 甘特圖 (Custom Profile for Gantt)。

指標 6：技術債與代碼品質 (Tech Debt)

數據特性： 多維度能力評估。

推薦圖表： 雷達圖 (Radar Chart)。維度包含：測試覆蓋率、複雜度、Bug 數量、文檔完整性等。

類別 D：補強領域 (Supplement)
指標 7 (銷售)：銷售漏斗 (Sales Pipeline)

推薦圖表： 漏斗圖 (Funnel Chart)。從「潛在客戶」到「成交」的轉化率。

指標 8 (人資)：員工流動與滿意度

推薦圖表： 散點圖 (Scatter Plot) 或 氣泡圖 (Bubble Chart)。X軸為工時，Y軸為滿意度，氣泡大小為績效。