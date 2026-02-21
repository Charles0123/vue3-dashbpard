<template>
  <div class="tasks-view">
    <div class="kanban-board">
      <KanbanColumn
        v-for="col in columns"
        :key="col.id"
        :column="col"
        :tasks="tasks"
        :dragged-id="draggedId"
        @dragstart="draggedId = $event"
        @dragend="draggedId = null"
        @move-task="moveTask"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KanbanColumn from '@/components/Kanban/KanbanColumn.vue'
import { KANBAN_COLUMNS, getInitialTasks } from '@/utils/kanbanData'

const columns = KANBAN_COLUMNS
const tasks = ref(getInitialTasks())
const draggedId = ref(null)

function moveTask({ taskId, columnId }) {
  const task = tasks.value.find((t) => t.id === taskId)
  if (task) task.columnId = columnId
}
</script>

<style scoped>
.tasks-view {
  padding: 0;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.kanban-board {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 0.25rem 0 1rem 0;
  flex: 1;
  min-height: 0;
  align-items: flex-start;
}

.kanban-board::-webkit-scrollbar {
  height: 8px;
}

.kanban-board::-webkit-scrollbar-track {
  background: var(--color-background-mute);
  border-radius: 999px;
}

.kanban-board::-webkit-scrollbar-thumb {
  background: var(--color-border-hover);
  border-radius: 999px;
}

.kanban-board::-webkit-scrollbar-thumb:hover {
  background: var(--color-text-muted);
}
</style>
