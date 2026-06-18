<script setup>
import IconDisplay from '@/Components/Shared/IconDisplay.vue'
import { CalendarSearch, Search, ListFilter } from 'lucide-vue-next'

</script>
<template>
  <header class="bg-lightgray-100 p-2 w-full rounded-lg border-2 border-lightgray-500 flex items-center justify-between">
    <section class="flex items-center justify-center">
      <IconDisplay :icon="CalendarSearch" :class="'w-5 h-5'" />
      <span class="ml-2">Results</span>
    </section>
    <section class="flex items-center justify-center gap-2">
      <div class="relative">
        <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search class="w-5 h-5 text-gray-700" />
        </div>
        <input
          type="text"
          placeholder="Search"
          class="bg-white border-2 rounded-lg border-lightgray-200 h-[44px] pl-9 text-sm outline-none"
        />
      </div>
      <div>
        <button class="bg-white border-2 border-lightgray-200 px-4 py-2 rounded-lg outline-none flex items-center justify-center gap-2 cursor-pointer">
          <span class="tracking-tight font-normal text-gray-500">Filter</span>
          <ListFilter class="w-4 h-4 text-gray-700" />
        </button>

      </div>
    </section>
  </header>
</template>
<style scoped>
</style>
