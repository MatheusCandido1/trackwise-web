<script setup>
import Overview from '@/Components/Overview.vue'
import Breakdown from '@/Components/Breakdown.vue'
import AddTransactionCard from '@/Components/AddTransactionCard.vue'
import TableView from '@/Components/TableView/TableView.vue'
import { ref, onMounted } from 'vue'
import { getDashboard } from '@/Services/dashboardService.ts'
import Card from './Shared/Card.vue'
import { formatUSDCurrency, formatBRLCurrency} from '@/Utils/formatCurrency.ts'

const data = ref(null)
const loading = ref(false)
const error = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    data.value = await getDashboard().then(res => res.data)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

</script>

<template>
  <div class="flex bg-gray-100 flex-col gap-4">
    <div class="flex gap-4">
      <Card title="Total Revenue (USD)" :value="formatUSDCurrency(2000)" />
    </div>
    <TableView />
  </div>
</template>

<style scoped></style>
