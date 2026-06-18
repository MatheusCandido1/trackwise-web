<script setup>
import { ref, onMounted } from 'vue'

const data = ref([
  {
    id: 1,
    month: 'January',
    totalBrl: 100.00,
    totalUsd: 20.00,
    date: '2026-01-01',
    payments: [
      {
        id: 1,
        amount: 100.00,
        currency: 'BRL',
        date: '2026-01-01',
        source: 'Miratech'
      },
      {
        id: 2,
        amount: 200.00,
        currency: 'USD',
        date: '2026-01-02',
        source: 'Freshability'
      }
    ]
  }
])

</script>
<template>
  <div class="border-2 border-lightgray-200 w-full h-full rounded-lg">
    <header class="bg-lightgray-200 py-2 px-4 w-full h-10  flex items-center justify-between gap-4">
      <div>
        <span>Invoice ID</span>
      </div>
      <div>
        <span>Date</span>
      </div>
      <div>
        <span>Total (USD)</span>
      </div>
      <div>
        <span>Total (BRL)</span>
      </div>
      <div>
        <span>Payments</span>
      </div>
      <div>
        <span>Actions</span>
      </div>
    </header>
    <section>
      <div v-for="item in data" :key="item.id" class="py-2 px-4 border-b border-lightgray-200">
        <div class="flex items-center justify-between gap-4">
          <div>
            <span >{{ item.id }}</span>
          </div>
          <div>
            <span>{{ item.date }}</span>
          </div>
          <div>
            <span>{{ item.totalUsd }}</span>
          </div>
          <div>
            <span>{{ item.totalBrl }}</span>
          </div>
          <div>
            <span>{{ item.payments.length }}</span>
          </div>
          <div>
            <button class="bg-blue-500 text-white py-1 px-4 rounded">View</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
</style>
