<script setup>
import { Settings, MessageCircleMore, Search, Bell } from 'lucide-vue-next'
</script>

<template>
  <header class="flex items-center justify-between ">
    <div>
      <span class="text-2xl font-semibold"> Hello, Matheus 👋🏻</span>
    </div>
    <div class="flex items-center gap-2">
      <button class="bg-gray-200 p-2 rounded-full text-black ">
        <Search class="h-5 w-5" />
      </button>
      <button class="bg-gray-200 p-2 rounded-full text-black ">
        <Settings class="h-5 w-5" />
      </button>
      <button class="bg-gray-200 p-2 rounded-full text-black ">
        <MessageCircleMore class="h-5 w-5" />
      </button>
      <button class="bg-gray-200 p-2 rounded-full text-black ">
        <Bell class="h-5 w-5" />
      </button>
    </div>
  </header>
  <div class="h-[1px] w-full bg-gray-200 mt-4"></div>
</template>

<style scoped>

</style>
