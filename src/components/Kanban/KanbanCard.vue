<template>
  <article
    class="kanban-card"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <div class="card-header">
      <h4 class="card-title">{{ task.title }}</h4>
      <button type="button" class="card-more" aria-label="更多選項">⋯</button>
    </div>

    <div class="card-subtasks">
      <span
        v-for="(st, i) in task.subTasks"
        :key="i"
        class="subtask-tag"
        :class="{ done: st.done }"
        :style="{ '--tag-color': st.color }"
      >
        <span class="subtask-check" v-if="st.done" aria-hidden>✓</span>
        {{ st.text }}
      </span>
    </div>

    <div v-if="task.progress != null" class="card-progress">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: task.progress + '%' }"></div>
      </div>
      <span class="progress-label">Progress {{ task.progress }}%</span>
    </div>

    <div v-if="task.showSupervisor" class="card-supervisor">
      <span class="supervisor-label">Supervisor</span>
      <div class="supervisor-checks">
        <span class="check" v-for="n in 3" :key="n">✓</span>
      </div>
    </div>

    <div class="card-actions">
      <button type="button" class="action-btn" aria-label="留言">💬</button>
      <button type="button" class="action-btn" aria-label="附件">📎</button>
      <button type="button" class="action-btn" aria-label="分享">↗</button>
      <button type="button" class="action-btn" aria-label="標星">★</button>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  task: { type: Object, required: true },
})

const emit = defineEmits(['dragstart', 'dragend'])

function onDragStart(e) {
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', props.task.id)
  e.dataTransfer.setData('application/json', JSON.stringify({ id: props.task.id }))
  emit('dragstart', props.task.id)
}

function onDragEnd(e) {
  emit('dragend', e)
}
</script>

<style scoped>
.kanban-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1rem;
  margin-bottom: 0.75rem;
  cursor: grab;
  transition: box-shadow 0.2s, border-color 0.2s;
}

.kanban-card:active {
  cursor: grabbing;
}

.kanban-card:hover {
  border-color: var(--color-border-hover);
  box-shadow: var(--shadow-md);
}

.kanban-card.dragging {
  opacity: 0.6;
  box-shadow: var(--shadow-lg);
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.card-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
  flex: 1;
  min-width: 0;
}

.card-more {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: var(--color-text-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
  font-size: 1rem;
  line-height: 1;
}

.card-more:hover {
  color: var(--color-text);
  background: var(--color-background-mute);
}

.card-subtasks {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.subtask-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tag-color, var(--accent)) 18%, transparent);
  color: var(--color-text);
  border: 1px solid color-mix(in srgb, var(--tag-color, var(--accent)) 35%, transparent);
}

.subtask-tag.done {
  opacity: 0.85;
}

.subtask-check {
  color: #10b981;
  font-weight: bold;
}

.card-progress {
  margin-bottom: 0.75rem;
}

.progress-bar {
  height: 6px;
  background: var(--color-background-mute);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 0.25rem;
}

.progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
  transition: width 0.2s;
}

.progress-label {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

.card-supervisor {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  padding: 0.35rem 0;
}

.supervisor-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.supervisor-checks {
  display: flex;
  gap: 0.25rem;
}

.supervisor-checks .check {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
  border-radius: 50%;
  font-size: 0.6875rem;
  font-weight: bold;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);
}

.action-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: var(--color-text-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
}

.action-btn:hover {
  color: var(--accent);
  background: var(--accent-muted);
}
</style>
