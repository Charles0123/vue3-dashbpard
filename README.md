# vue3-dashboard

製程儀表板專案：整合任務管理（Kanban）、數據分析圖表與右側資訊面板，採用 Vue 3 + Vite + Vue Router + ECharts。

## 功能概覽

- **儀表板**：首頁呈現數據分析（財務／生產稼動／研發等指標，長條圖、折線圖、圓餅圖切換）
- **任務管理**：Kanban 四欄（DRAFT → IN PROGRESS → EDITING → DONE），支援拖曳移動任務，製程常用任務描述
- **右側面板**：用戶頭像區、COMPLETED TASKS 長條圖、EFFICIENCY 環圖、PLAN 行程列表
- **頂部導航**：Pricing（方案與定價）、About（關於我們）、Language（語言設定）、Conditions（條款與條件）完整頁面與路由

## 技術棧

- Vue 3、Vite、Vue Router
- ECharts（圖表）
- 深色／淺色主題（CSS 變數）、響應式版面

## 建議開發環境

- [VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（請停用 Vetur）
- 瀏覽器安裝 [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)

## 專案設定

```sh
npm install
```

### 開發（熱重載）

```sh
npm run dev
```

### 建置正式版

```sh
npm run build
```

### 預覽正式版

```sh
npm run preview
```

更多 Vite 設定可參考 [Vite Configuration Reference](https://vite.dev/config/)。

---

## 資料夾結構

```
src/
├── assets/                 # 全域樣式與靜態資源
│   ├── base.css            # 主題變數、深色／淺色
│   └── main.css
├── components/
│   ├── Common/
│   │   └── BaseEChart.vue   # 封裝 ECharts 的通用圖表元件
│   ├── Kanban/
│   │   ├── KanbanCard.vue   # 單一任務卡片（子任務、進度、審核、操作鈕）
│   │   └── KanbanColumn.vue # 單一欄位（DRAFT / IN PROGRESS / EDITING / DONE）
│   ├── Layout/
│   │   ├── AppHeader.vue    # 頂部：麵包屑、頁標題、Pricing/About/Language/Conditions
│   │   ├── AppLayout.vue   # 整體版型：側邊欄 + 主內容 + 右側面板
│   │   ├── AppSidebar.vue  # 左側圖示導航（儀表板、任務、數據分析）
│   │   └── RightPanel.vue   # 右側：頭像、Completed tasks、Efficiency、Plan
│   └── icons/              # 圖示元件（可選用）
├── composables/
│   └── useChartResize.js   # 圖表 resize 用 hook
├── router/
│   └── index.js            # 路由：/、/tasks、/analysis、/pricing、/about、/language、/conditions
├── utils/
│   ├── chartHelpers.js     # 儀表板圖表資料與 ECharts option（財務／生產／研發）
│   ├── kanbanData.js       # Kanban 欄位定義與任務假資料（製程任務）
│   ├── rightPanelData.js   # 右側面板假資料（用戶、Completed、Efficiency、Plan）
│   └── rightPanelCharts.js # 右側長條圖與環圖 ECharts option
├── views/
│   ├── AnalysisView.vue    # 數據分析頁（指標＋圖表類型篩選）
│   ├── DashboardView.vue   # 首頁儀表板（內嵌 AnalysisView）
│   ├── TasksView.vue       # 任務管理頁（Kanban 四欄＋拖曳）
│   ├── PricingView.vue     # 方案與定價
│   ├── AboutView.vue       # 關於我們
│   ├── LanguageView.vue    # 語言設定
│   └── ConditionsView.vue  # 條款與條件
├── App.vue
├── main.js
└── vite-env.d.ts
```

## 路由一覽

| 路徑 | 說明 |
|------|------|
| `/` | 儀表板（數據分析圖表） |
| `/tasks` | 任務管理（Kanban） |
| `/analysis` | 數據分析（同儀表板內容） |
| `/pricing` | 方案與定價 |
| `/about` | 關於我們 |
| `/language` | 語言設定 |
| `/conditions` | 條款與條件 |

## 資料與擴充

- 圖表資料：`src/utils/chartHelpers.js`、`src/utils/rightPanelData.js`、`src/utils/rightPanelCharts.js`
- Kanban 任務：`src/utils/kanbanData.js` 的 `getInitialTasks()`，可改為呼叫 API
- 主題與樣式：`src/assets/base.css` 的 CSS 變數（深色預設，依 `prefers-color-scheme` 切淺色）
