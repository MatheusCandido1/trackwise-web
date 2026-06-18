<script setup>
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  }
})

</script>

<template>
  <div class="bg-white rounded-xl p-4 shadow w-1/4">
    <h2 class="text-sm text-gray-400">{{ title }}</h2>
    <p class="text-2xl font-bold tracking-tight mt-2">{{ value }}</p>
     <div class="flex items-center text-xs gap-1">
        <div class="flex items-center gap-1 bg-green-200 p-[2px] px-[4px] rounded mt-2" >
          <TrendingUp class="w-4 h-4 text-green-500" />
          <span class="text-green-500" >+6%</span>
        </div>
        <p class="text-gray-400 text-xs">From last month</p>
      </div>
  </div>
</template>

<style scoped></style>
