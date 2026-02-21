<template>
  <header class="app-header">
    <div class="header-left">
      <nav class="breadcrumb">
        <template v-for="(part, i) in breadcrumb" :key="i">
          <router-link v-if="i < breadcrumb.length - 1" :to="breadcrumbPath(i)" class="breadcrumb-link">{{ part }}</router-link>
          <span v-else class="breadcrumb-current">{{ part }}</span>
          <span v-if="i < breadcrumb.length - 1" class="breadcrumb-sep"> &gt; </span>
        </template>
      </nav>
      <h1 class="page-title">{{ pageTitle }}</h1>
    </div>
    <div class="header-right">
      <router-link to="/pricing" class="header-link" active-class="active">Pricing</router-link>
      <router-link to="/about" class="header-link" active-class="active">About</router-link>
      <router-link to="/language" class="header-link" active-class="active">Language</router-link>
      <router-link to="/conditions" class="header-link" active-class="active">Conditions</router-link>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = computed(() => route.meta?.title || '儀表板')
const breadcrumb = computed(() => route.meta?.breadcrumb || ['首頁'])

function breadcrumbPath(index) {
  return index === 0 ? '/' : route.path
}
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: var(--header-bg);
  border-bottom: 1px solid var(--color-border);
  min-height: 72px;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.breadcrumb-link {
  color: var(--color-text-muted);
  text-decoration: none;
}

.breadcrumb-link:hover {
  color: var(--accent);
}

.breadcrumb-current {
  color: var(--color-text);
}

.breadcrumb-sep {
  margin: 0 0.25rem;
  color: var(--color-text-muted);
}

.page-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
  letter-spacing: -0.02em;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.header-link {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.header-link:hover {
  color: var(--accent);
}

.header-link.active {
  color: var(--accent);
  font-weight: 500;
}
</style>
