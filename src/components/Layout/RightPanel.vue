<template>
  <aside class="right-panel">
    <!-- 用戶頭像區 -->
    <section class="panel-section profile-section">
      <div class="profile-avatar" aria-hidden="true"></div>
      <h3 class="profile-name">{{ userProfile.name }}</h3>
      <p class="profile-desc">{{ userProfile.description }}</p>
    </section>

    <!-- COMPLETED TASKS 長條圖 -->
    <section class="panel-section">
      <h4 class="panel-title">COMPLETED TASKS</h4>
      <div class="completed-chart">
        <BaseEChart :option="completedTasksOption" />
      </div>
    </section>

    <!-- EFFICIENCY 環圖 -->
    <section class="panel-section">
      <h4 class="panel-title">EFFICIENCY</h4>
      <div class="efficiency-grid">
        <div
          v-for="(item, i) in efficiencyData"
          :key="i"
          class="efficiency-item"
        >
          <div class="efficiency-chart">
            <BaseEChart :option="efficiencyOptions[i]" />
          </div>
          <span class="efficiency-label">{{ item.author }}</span>
        </div>
      </div>
    </section>

    <!-- PLAN 行程 -->
    <section class="panel-section">
      <h4 class="panel-title">PLAN</h4>
      <ul class="plan-list">
        <li v-for="(item, i) in planItems" :key="i" class="plan-item">
          <span class="plan-time">{{ item.time }}</span>
          <span class="plan-task">{{ item.task }}</span>
        </li>
      </ul>
    </section>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import BaseEChart from '@/components/Common/BaseEChart.vue'
import { userProfile, planItems } from '@/utils/rightPanelData'
import {
  getCompletedTasksOption,
  getEfficiencyDonutOption,
  efficiencyData,
} from '@/utils/rightPanelCharts'

const completedTasksOption = computed(() => getCompletedTasksOption())

const efficiencyOptions = computed(() =>
  efficiencyData.map((d) => getEfficiencyDonutOption(d.value, d.color))
)
</script>

<style scoped>
.right-panel {
  width: 300px;
  min-width: 300px;
  background: var(--color-surface);
  border-left: 1px solid var(--color-border);
  overflow-y: auto;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.panel-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.panel-title {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin: 0;
}

/* 用戶頭像區 */
.profile-section {
  align-items: center;
  text-align: center;
}

.profile-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
  margin: 0 auto 0.75rem;
}

.profile-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0 0 0.25rem 0;
}

.profile-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0;
}

/* COMPLETED TASKS 圖表 */
.completed-chart {
  height: 180px;
  background: var(--chart-bg);
  border-radius: var(--radius-sm);
  padding: 8px;
}

.completed-chart :deep(.chart-wrapper) {
  min-height: 0;
  background: transparent;
}

.completed-chart :deep(.echart-container) {
  min-height: 0;
}

/* EFFICIENCY 四宮格 */
.efficiency-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.efficiency-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
}

.efficiency-chart {
  width: 100%;
  aspect-ratio: 1;
  max-width: 80px;
  background: var(--chart-bg);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.efficiency-chart :deep(.chart-wrapper),
.efficiency-chart :deep(.echart-container) {
  min-height: 0;
  height: 100%;
  background: transparent;
}

.efficiency-label {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

/* PLAN 列表 */
.plan-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.plan-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  background: var(--color-background-mute);
  border-radius: var(--radius-sm);
  font-size: 0.8125rem;
}

.plan-time {
  color: var(--color-text-muted);
  min-width: 5.5em;
  flex-shrink: 0;
}

.plan-task {
  color: var(--color-text);
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
