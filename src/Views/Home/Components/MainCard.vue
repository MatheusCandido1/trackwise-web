<script setup lang="ts">
import { ref } from 'vue'

import { BanknoteArrowUp, BanknoteArrowDown } from 'lucide-vue-next'
import { formatBRLCurrency } from '@/Utils/formatCurrency'

import PaymentModal from '@/Views/Home/Components/PaymentModal.vue'


const isPaymentModalOpen = ref(false)

const { totalIncome = 0 } = defineProps<{
  totalIncome: number
}>()

function openPaymentModal() {
  isPaymentModalOpen.value = true
}

</script>

<template>
  <section class="main-card">
    <div class="flex flex-col items-start justify-between">
      <p class="text-white text-sm tracking-tight">Total Income</p>
      <h3 class="text-white text-2xl font-bold">{{ formatBRLCurrency(totalIncome) }}</h3>
    </div>
    <div class="flex flex-col items-center justify-end">
      <div></div>
      <footer class="flex gap-4 items-start">
        <button class="bg-white text-white px-3 py-2 rounded-2xl flex items-center gap-1 cursor-pointer" @click="openPaymentModal">
          <BanknoteArrowUp class="w-4 h-4 text-black" />
          <span class="text-black text-sm font-semibold">Payment</span>
        </button>
        <button class="bg-black border border-white px-3 py-2 rounded-2xl flex items-center gap-1 cursor-pointer" @click="openPaymentModal">
          <BanknoteArrowDown class="w-4 h-4 text-white" />
          <span class="text-white text-sm font-semibold">Expense</span>
        </button>
      </footer>

    </div>
  </section>


    <PaymentModal v-model="isPaymentModalOpen" />


</template>

<style scoped>
@reference "tailwindcss";

.main-card {
  @apply rounded-[24px] shadow-md p-6 bg-black w-[100%] h-[144px] flex justify-between;
}
</style>
