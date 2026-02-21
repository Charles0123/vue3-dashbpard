// Kanban 欄位定義（製程常用階段）
export const KANBAN_COLUMNS = [
  { id: 'draft', label: 'DRAFT' },
  { id: 'in_progress', label: 'IN PROGRESS' },
  { id: 'editing', label: 'EDITING' },
  { id: 'done', label: 'DONE' },
]

// 子任務標籤用色
export const TAG_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#06b6d4']

// 任務假資料（製程常見任務，可改為 API 取得）
export function getInitialTasks() {
  return [
    {
      id: 't1',
      columnId: 'draft',
      title: '新機種 A-202 試製計畫',
      subTasks: [
        { text: '圖面與 BOM 確認', done: true, color: '#3b82f6' },
        { text: '製程參數初稿', done: false, color: '#8b5cf6' },
        { text: '治具／機台準備', done: false, color: '#10b981' },
      ],
      progress: null,
      showSupervisor: false,
    },
    {
      id: 't2',
      columnId: 'draft',
      title: '製程變更申請 ECN-1105',
      subTasks: [
        { text: '變更說明與影響評估', done: false, color: '#ec4899' },
        { text: '試跑數據整理', done: false, color: '#f59e0b' },
      ],
      progress: null,
      showSupervisor: false,
    },
    {
      id: 't3',
      columnId: 'in_progress',
      title: '產線 A 換線作業（訂單 #8821）',
      subTasks: [
        { text: '換線 SOP 確認', done: true, color: '#3b82f6' },
        { text: '首件檢驗執行', done: true, color: '#10b981' },
        { text: 'IPQC 紀錄填寫', done: false, color: '#06b6d4' },
      ],
      progress: 65,
      showSupervisor: false,
    },
    {
      id: 't4',
      columnId: 'in_progress',
      title: '良率改善專案 - 站別 3',
      subTasks: [
        { text: '不良樣本收集與分類', done: true, color: '#8b5cf6' },
        { text: '要因分析與對策', done: false, color: '#ec4899' },
      ],
      progress: 40,
      showSupervisor: false,
    },
    {
      id: 't5',
      columnId: 'in_progress',
      title: '設備月度保養 - 沖床 #02',
      subTasks: [
        { text: '保養項目執行', done: true, color: '#10b981' },
        { text: '點檢表與紀錄歸檔', done: false, color: '#f59e0b' },
      ],
      progress: 80,
      showSupervisor: false,
    },
    {
      id: 't6',
      columnId: 'editing',
      title: 'SOP 修訂 - 鍍膜作業標準',
      subTasks: [
        { text: '初稿修訂完成', done: true, color: '#3b82f6' },
        { text: '製程審核', done: false, color: '#ec4899' },
      ],
      progress: null,
      showSupervisor: true,
    },
    {
      id: 't7',
      columnId: 'editing',
      title: '異常報告 2024-0312 會簽',
      subTasks: [
        { text: '原因分析與矯正措施', done: true, color: '#06b6d4' },
        { text: '品質／製程會簽', done: false, color: '#8b5cf6' },
      ],
      progress: null,
      showSupervisor: true,
    },
    {
      id: 't8',
      columnId: 'done',
      title: '試產結案 - 機種 B-105',
      subTasks: [
        { text: '試產報告與數據歸檔', done: true, color: '#10b981' },
        { text: '量產移轉會議完成', done: true, color: '#3b82f6' },
      ],
      progress: 100,
      showSupervisor: false,
    },
    {
      id: 't9',
      columnId: 'done',
      title: '設備驗收 - 檢測機台 #07',
      subTasks: [
        { text: '驗收項目與規格確認', done: true, color: '#10b981' },
        { text: '教育訓練與文件交接', done: true, color: '#8b5cf6' },
      ],
      progress: 100,
      showSupervisor: false,
    },
  ]
}
