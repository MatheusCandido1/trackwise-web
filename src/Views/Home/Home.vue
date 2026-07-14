<script setup>

import { ref, onMounted } from 'vue';

import MainCard from '@/Views/Home/Components/MainCard.vue';
import FinancialRecord from '@/Views/Home/Components/FinancialRecord.vue';
import Transactions from '@/Views/Home/Components/Transactions.vue';

import { useQuery } from '@vue/apollo-composable'
import { DASHBOARD_QUERY } from '@/graphql/dashboard'


const month  = 7;

const {
  result,
  loading,
  error
} = useQuery(
  DASHBOARD_QUERY,
  {
    month: 7
  }
)

</script>

<template>
  <div class="flex flex-1 pt-6">
    <section class="flex w-full gap-6">
      <div class="flex flex-col gap-6 w-4/6">
        <MainCard :totalIncome="result?.dashboard.total_income" />
        <FinancialRecord
          :currentTotalIncomeBRL="result?.dashboard.current_total_income_brl"
          :currentTotalIncomeUSD="result?.dashboard.current_total_income_usd"
          :currentTotalExpenses="result?.dashboard.current_total_expenses"
          :usdGrowth="result?.dashboard.usd_growth"
          :brlGrowth="result?.dashboard.brl_growth"
        />
      </div>
      <div class="flex flex-col gap-6 w-2/6">

      </div>
    </section>
  </div>
</template>

<style scoped>
</style>
