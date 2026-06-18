<script setup>
import { formatUSDCurrency, formatBRLCurrency} from '@/Utils/formatCurrency.ts'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'


const props = defineProps({
  totalBrlAmount: {
    type: Number,
    required: true
  },
  totalExpenses: {
    type: Number,
    required: true
  },
  balance: {
    type: Number,
    required: true
  }
})

const profitPercentage = props.totalBrlAmount > 0 ? ((props.balance / props.totalBrlAmount) * 100).toFixed(2) + '%' : 'N/A'

</script>

<template>
  <div class="bg-white w-[20%] rounded-lg px-10 py-14 -ml-4 gap-8 flex flex-col">
    <section class="flex flex-col gap-2">
      <h4 class="text-xs font-medium text-gray-500">Total Income (BRL)</h4>
      <h2 class="text-3xl tracking-tight">{{ formatBRLCurrency(props.totalBrlAmount) }}</h2>
      <div class="flex items-center text-xs gap-1">
        <span><TrendingUp class="w-4 h-4 text-green-500" /></span>
        <p class="text-gray-400 text-xs">From last month</p>
      </div>
    </section>

    <section class="flex flex-col gap-2">
      <h4 class="text-xs font-medium text-gray-500">Total Expenses (BRL)</h4>
      <h2 class="text-3xl tracking-tight">{{ formatBRLCurrency(props.totalExpenses) }}</h2>
      <div class="flex items-center text-xs gap-1">
        <span><TrendingDown class="w-4 h-4 text-red-500" /></span>
        <p class="text-gray-400 text-xs">From last month</p>
      </div>
    </section>

    <section class="flex flex-col gap-2">
      <h4 class="text-xs font-medium text-gray-500">Balance</h4>
      <h2 class="text-3xl tracking-tight">{{ formatBRLCurrency(props.balance) }}</h2>
      <div class="flex items-center text-xs gap-1">
        <span><TrendingUp class="w-4 h-4 text-green-500" /></span>
        <p class="text-gray-400 text-xs">Profit % ({{ profitPercentage }})</p>
      </div>
    </section>
  </div>
</template>

<style scoped></style>
