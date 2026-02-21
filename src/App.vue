<script setup>
import AnalysisView from '@/views/AnalysisView.vue'
</script>

<template>
  <div id="app">
    <header>
      <div class="wrapper">
        <h1>儀表板</h1>
      </div>
    </header>
    <main>
      <AnalysisView />
    </main>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
