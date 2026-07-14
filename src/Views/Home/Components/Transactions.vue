<script setup lang="ts">
import { ref, onMounted } from 'vue'

import type { Transaction } from '@/Entities/Transaction.ts'

import TransactionItem from './TransactionItem.vue'
import TransactionItemSkeleton from './TransactionItemSkeleton.vue'

import { getTransactions } from '@/Services/transactionsService';

import { ChevronDown } from 'lucide-vue-next'


const isLoading = ref(false);
const transactions = ref<Transaction[]>([]);

const currentMonth = ref(7);

const fetchTransactions = async () => {
  isLoading.value = true;
  try {
    const data = await getTransactions(currentMonth.value);
    transactions.value = data.data;
  } catch (error) {
    console.error('Error fetching dashboard:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchTransactions();
});

</script>

<template>
  <section class="w-full min-h-[200px] border-2 border-lightgray-200 rounded-[24px] py-4 px-6">
    <header class="flex items-center justify-between">
      <h2 class="text-lg font-semibold">Transactions</h2>
      <div>
        <button class="bg-white text-white px-3 py-2 rounded-2xl flex items-center justify-center gap-[2px] border-2 border-lightgray-200 cursor-pointer">
          <span class="text-black text-sm font-semibold">June</span>
          <ChevronDown class="text-black h-4 w-4" />
        </button>
      </div>
    </header>
    <div class="h-[1px] bg-lightgray-200 w-fulls my-4"></div>
    <div v-if="isLoading" class="">
      <TransactionItemSkeleton v-for="i in 2" :key="i" />
    </div>
    <div class="flex flex-col gap-4" v-else>
      <TransactionItem
        v-for="transaction in transactions"
        :key="transaction.id"
        :transaction="transaction"
      />
    </div>
  </section>
</template>

<style scoped>
</style>
