<script setup>

import Sidebar from '@/components/Layout/Sidebar.vue'
import Header from '@/Components/Layout/Header.vue'

</script>

<template>
  <div class="layout">
    <Sidebar />
    <main>
      <div class="p-6 bg-white rounded-l-[20px] -ml-4 flex-1">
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
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
