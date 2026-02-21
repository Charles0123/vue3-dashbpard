import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    meta: { title: '儀表板', breadcrumb: ['首頁', '儀表板'] },
    component: () => import('@/views/DashboardView.vue'),
  },
  {
    path: '/tasks',
    name: 'Tasks',
    meta: { title: '任務管理', breadcrumb: ['Tasks', 'Today'] },
    component: () => import('@/views/TasksView.vue'),
  },
  {
    path: '/analysis',
    name: 'Analysis',
    meta: { title: '數據分析', breadcrumb: ['首頁', '數據分析'] },
    component: () => import('@/views/AnalysisView.vue'),
  },
  {
    path: '/pricing',
    name: 'Pricing',
    meta: { title: '方案與定價', breadcrumb: ['首頁', '方案與定價'] },
    component: () => import('@/views/PricingView.vue'),
  },
  {
    path: '/about',
    name: 'About',
    meta: { title: '關於我們', breadcrumb: ['首頁', '關於我們'] },
    component: () => import('@/views/AboutView.vue'),
  },
  {
    path: '/language',
    name: 'Language',
    meta: { title: '語言設定', breadcrumb: ['首頁', '語言設定'] },
    component: () => import('@/views/LanguageView.vue'),
  },
  {
    path: '/conditions',
    name: 'Conditions',
    meta: { title: '條款與條件', breadcrumb: ['首頁', '條款與條件'] },
    component: () => import('@/views/ConditionsView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
