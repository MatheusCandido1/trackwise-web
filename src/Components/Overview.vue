<script setup>

import MonthlyChart from '@/Components/MonthlyChart.vue'
import { formatUSDCurrency } from '@/Utils/formatCurrency.ts'


const props = defineProps({
  totalBrlAmount: {
    type: Number,
    required: true
  },
  totalUsdAmount: {
    type: Number,
    required: true
  },
  paymentDates: {
    type: Array,
    required: true
  },
  paymentSeries: {
    type: Array,
    required: true
  }
})

</script>
<template>
  <div class="bg-white w-[80%] rounded-lg shadow-lg p-6 z-10">
    <div class="w-[240px]">
      <h1 class="text-4xl font-semibold tracking-tight">{{ formatUSDCurrency(props.totalUsdAmount) }}</h1>
      <p class="text-sm text-gray-400 mt-2">June balance overview</p>
    </div>

    <div>
      <MonthlyChart
        :dates="props.paymentDates"
        :amounts="props.paymentSeries"
      />
    </div>

  </div>
</template>

<style scoped></style>
