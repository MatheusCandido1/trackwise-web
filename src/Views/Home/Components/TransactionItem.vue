<script setup lang="ts">

import { formatBRLCurrency, formatUSDCurrency } from '@/Utils/formatCurrency';
import { formatTransactionDate } from '@/Utils/formatDate';
import { BanknoteArrowUp, BanknoteArrowDown } from 'lucide-vue-next';
import type { Transaction } from '@/Entities/Transaction';

defineProps<{transaction: Transaction}>();

</script>
<template>
  <div class="flex items-center justify-between cursor-pointer">
    <div class="bg-gray-100  h-[40px] w-[40px] rounded-lg flex items-center justify-center w-1/4">
      <BanknoteArrowUp v-if="transaction.type === 'payment'" class="text-green-500 h-5 w-5" />
      <BanknoteArrowDown v-else class="text-red-500 h-5 w-5" />
    </div>
    <div class="w-2/4">
      <p class="text-sm text-black font-semibold">{{transaction.description}}</p>
      <p class="text-xs text-gray-500">{{formatTransactionDate(transaction.transaction_date)}}</p>
    </div>
    <div class="w-1/4">
      <p class="text-sm text-black font-semibold">
        {{formatBRLCurrency(transaction.brl_amount)}}
      </p>
      <p class="text-xs text-gray-500" v-if="transaction.usd_amount">
        {{formatUSDCurrency(transaction.usd_amount)}}
      </p>
    </div>
  </div>
</template>
