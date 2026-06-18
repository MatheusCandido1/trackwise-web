<script setup>

import Sidebar from '@/components/Layout/Sidebar.vue'
import Header from '@/Components/Layout/Header.vue'

</script>

<template>
  <div class="layout">
    <Sidebar/>
    <main>
      <div class="content">
        <Header />
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style scoped>

.layout {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content {
  padding: 24px;
}
</style>
