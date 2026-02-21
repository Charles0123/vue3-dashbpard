<template>
  <div
    class="kanban-column"
    :class="{ 'drop-over': isDropOver }"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <h3 class="column-title">{{ column.label }}</h3>
    <div class="column-cards" ref="cardsRef">
      <KanbanCard
        v-for="task in columnTasks"
        :key="task.id"
        :task="task"
        :class="{ dragging: draggedId === task.id }"
        @dragstart="(id) => $emit('dragstart', id)"
        @dragend="$emit('dragend')"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import KanbanCard from './KanbanCard.vue'

const props = defineProps({
  column: { type: Object, required: true },
  tasks: { type: Array, required: true },
  draggedId: { type: String, default: null },
})

const emit = defineEmits(['move-task'])

const cardsRef = ref(null)
const isDropOver = ref(false)

const columnTasks = computed(() =>
  props.tasks.filter((t) => t.columnId === props.column.id)
)

function onDragOver(e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  isDropOver.value = true
}

function onDragLeave(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    isDropOver.value = false
  }
}

function onDrop(e) {
  e.preventDefault()
  isDropOver.value = false
  const id = e.dataTransfer.getData('text/plain')
  if (id) emit('move-task', { taskId: id, columnId: props.column.id })
}
</script>

<style scoped>
.kanban-column {
  flex: 0 0 260px;
  min-width: 260px;
  background: var(--color-background-mute);
  border-radius: var(--radius);
  padding: 1rem;
  border: 2px solid transparent;
  transition: border-color 0.2s, background 0.2s;
}

.kanban-column.drop-over {
  border-color: var(--accent);
  background: var(--accent-muted);
}

.column-title {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin: 0 0 1rem 0;
}

.column-cards {
  min-height: 120px;
}
</style>
