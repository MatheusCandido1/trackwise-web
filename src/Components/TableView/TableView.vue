<script setup>
import { formatDate } from '@/Utils/formatDate.ts'
import { formatUSDCurrency, formatBRLCurrency} from '@/Utils/formatCurrency.ts'
import { ref, onMounted } from 'vue'
import IconDisplay from '../Shared/IconDisplay.vue'
import { ZoomIn, ChevronsUpDown } from 'lucide-vue-next'

const data = ref([
  {
    id: 1,
    month: 'March',
    totalBrl: 8264,
    totalUsd: 1654.64,
    date: '2026-04-10',
    payments: [
      {
        id: 1,
        totalBrl: 8264,
        totalUsd: 1654.64,
        feeRate: 0.05,
        conversionRate: 5.0197,
        date: '2026-06-10',
        source: 'Miratech'
      }
    ]
  },
  {
    id: 2,
    month: 'May',
    totalBrl: 25249.62,
    totalUsd: 5190,
    date: '2026-05-01',
    payments: [
      {
        id: 1,
        totalBrl: 25249.62,
        totalUsd: 5190,
        feeRate: 0.05,
        conversionRate: 4.8895,
        date: '2026-05-10',
        source: 'Miratech'
      }
    ]
  },
  {
    id: 3,
    month: 'June',
    totalBrl: 29609.46,
    totalUsd: 5760,
    date: '2026-06-01',
    payments: [
      {
        id: 1,
        totalBrl: 26752.17,
        totalUsd: 5200,
        feeRate: 0.05,
        conversionRate: 5.1705,
        date: '2026-06-10',
        source: 'Miratech'
      },
      {
        id: 2,
        totalBrl: 2857.29,
        totalUsd: 560,
        feeRate: 0.05,
        conversionRate: 5.1023,
        date: '2026-06-15',
        source: 'Freshability'
      }
    ]
  },
  {
    id: 4,
    month: 'July',
    totalBrl: 32000.46,
    totalUsd: 6320,
    date: '2026-07-01',
    payments: [
      {
        id: 1,
        totalBrl: 26436.43,
        totalUsd: 5200,
        feeRate: 0.05,
        conversionRate: 5.0543,
        date: '2026-06-10',
        source: 'Miratech'
      },
      {
        id: 2,
        totalBrl: 2857.29,
        totalUsd: 560,
        feeRate: 0.05,
        conversionRate: 5.1802,
        date: '2026-06-15',
        source: 'Freshability'
      },
      {
        id: 3,
        totalBrl: 2857.29,
        totalUsd: 560,
        feeRate: 0.05,
        conversionRate: 5.1023,
        date: '2026-06-30',
        source: 'Freshability'
      }
    ]
  }
])

function expandItem(item) {
  item.expanded = !item.expanded
}


</script>
<template>
  <div class="bg-white w-full h-[500px] rounded-xl p-4 flex flex-col">
    <h1 class="text-xl font-bold tracking-tight">Transactions History</h1>
    <div class="border-2 border-gray-100 rounded-xl mt-4">
      <header class="bg-lightgray-500 h-14 rounded-t-lg w-full flex items-center justify-between gap-4 px-4">
        <div class="w-1/4 flex items-center gap-1">
          <span class="text-sm font-semibold">Date</span>
          <ChevronsUpDown class="w-4 h-4" />
        </div>
        <div class="w-1/4 flex items-center gap-1">
          <span class="text-sm font-semibold">Total (USD)</span>
          <ChevronsUpDown class="w-4 h-4" />
        </div>
        <div class="w-1/4 flex items-center gap-1">
          <span class="text-sm font-semibold">Total (BRL)</span>
          <ChevronsUpDown class="w-4 h-4" />
        </div>
        <div class="w-1/4 flex items-center gap-1">
          <span class="text-sm font-semibold">Records</span>
          <ChevronsUpDown class="w-4 h-4" />
        </div>
      </header>
      <div v-for="item in data" :key="item.id" class="my-2">
        <!-- Main row -->
        <section
          class="px-4 h-10 flex items-center justify-between gap-4 cursor-pointer"
        >
          <div class="w-1/4">
            <span class="text-sm font-medium tracking-tight">
              {{ formatDate({ date: item.date }) }}
            </span>
          </div>

          <div class="w-1/4">
            <span class="text-sm font-medium tracking-tight">
              {{ formatUSDCurrency(item.totalUsd) }}
            </span>
          </div>

          <div class="w-1/4">
            <span class="text-sm font-medium tracking-tight">
              {{ formatBRLCurrency(item.totalBrl) }}
            </span>
          </div>

          <div class="w-1/4 flex">
            <span class="text-sm font-medium tracking-tight bg-green-100 text-green-700  px-2 py-1 flex items-center justify-center rounded">
              {{ item.payments.length }} {{  item.payments.length === 1 ? 'Payment' : 'Payments' }}
            </span>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
<style scoped>
</style>
