<script setup lang="ts">
import { computed } from 'vue';
import { ChevronDown, ChartSpline, EllipsisVertical, ArrowUp } from 'lucide-vue-next';
import { formatUSDCurrency, formatBRLCurrency } from '@/Utils/formatCurrency'

const {
  currentTotalIncomeBRL = 0,
  currentTotalIncomeUSD = 0,
  currentTotalExpenses = 0,
  usdGrowth = 0,
  brlGrowth = 0
} = defineProps<{
  currentTotalIncomeBRL: number,
  currentTotalIncomeUSD: number,
  currentTotalExpenses: number,
  usdGrowth: number,
  brlGrowth: number
}>()

const formattedUSDGrowth = computed(() => usdGrowth > 0 ? `+${usdGrowth.toFixed(1)}%` : `${usdGrowth.toFixed(1)}%`);
const formattedBRLGrowth = computed(() => brlGrowth > 0 ? `+${brlGrowth.toFixed(1)}%` : `${brlGrowth.toFixed(1)}%`);

</script>

<template>
  <section class="financial-record">
    <div class="flex items-center justify-between">
      <p class="text-black font-semibold text-xl tracking-tight">Financial Record</p>

      <div>
        <button class="bg-white text-white px-3 py-2 rounded-2xl flex items-center justify-center gap-1 border-2 border-lightgray-200">
          <span class="text-black text-sm font-semibold">Month</span>
          <ChevronDown class="text-black h-4 w-4" />
        </button>
      </div>
    </div>
    <div class="flex gap-4 mt-6">
      <div class="card-green w-1/3 h-[180px] rounded-xl flex flex-col justify-between items-center p-5">
        <div class="flex items-center justify-between w-full">
          <p class="text-gray-600 font-normal text-xs">Month Income (USD)</p>
          <EllipsisVertical class="text-black h-5 w-5" />
        </div>
        <div class="flex items-center justify-center">
          <ChartSpline class="text-green-300 h-[48px] w-[48px]" />
        </div>
        <div class="flex items-center justify-between w-full">
          <p class="text-black font-semibold text-2xl tracking-tight">{{ formatUSDCurrency(currentTotalIncomeUSD) }}</p>
          <div class="flex items-center gap-[2px]">
            <ArrowUp class="text-green-500 h-4 w-4" v-if="usdGrowth > 0" />
              <ArrowDown class="text-red-500 h-4 w-4" v-else />
            <p class="text-black font-semibold text-xs">{{ formattedUSDGrowth }}</p>
          </div>
        </div>
      </div>


      <div class="card-blue w-1/3 h-[180px] rounded-xl flex flex-col justify-between items-center p-5">
        <div class="flex items-center justify-between w-full">
          <p class="text-gray-600 font-normal text-xs">Month Income (BRL)</p>
          <EllipsisVertical class="text-black h-5 w-5" />
        </div>
        <div class="flex items-center justify-center">
          <ChartSpline class="text-blue-300 h-[48px] w-[48px]" />
        </div>
        <div class="flex items-center justify-between w-full">
          <p class="text-black font-semibold text-2xl tracking-tight">{{ formatBRLCurrency(currentTotalIncomeBRL) }}</p>
          <div class="flex items-center gap-[2px]">
            <ArrowUp class="text-blue-500 h-4 w-4" v-if="brlGrowth > 0" />
            <ArrowDown class="text-red-500 h-4 w-4" v-else />
            <p class="text-black font-semibold text-xs">{{ formattedBRLGrowth }}</p>
          </div>
        </div>
      </div>

      <div class="bg-orange-100 w-1/3 h-[180px] rounded-xl flex flex-col justify-between items-center p-5">
        <div class="flex items-center justify-between w-full">
          <p class="text-gray-600 font-semibo text-xs">Total Expenses</p>
          <EllipsisVertical class="text-black h-5 w-5" />
        </div>
        <div class="flex items-center justify-center">
          <ChartSpline class="text-orange-300  h-[48px] w-[48px]" />
        </div>
        <div class="flex items-center justify-between w-full">
          <p class="text-black font-semibold text-2xl tracking-tight">{{ formatBRLCurrency(currentTotalExpenses) }}</p>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@reference "tailwindcss";

.financial-record {
  @apply w-full;
}

.card-green {
  background-color: #eafded;
}

.card-pink {
  background-color: #fdeee8;
}

.icon-pink {
  color: #e1c4b0
}

.card-blue {
  background-color: #e9f0fc;
}

</style>
