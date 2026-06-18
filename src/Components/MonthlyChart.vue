<script setup>
import { ref, watch } from 'vue'
import { formatBRLCurrency, formatUSDCurrency } from '@/Utils/formatCurrency.ts'

const props = defineProps({
  dates: {
    type: Array,
    required: true
  },
  amounts: {
    type: Array,
    required: true
  }
})

const formatLabel = (val) => `${formatUSDCurrency(val)}`

const chartOptions = ref({
  chart: {
    type: 'bar',
    toolbar: {
      show: false
    }
  },
  grid: {
    borderColor: '#F2F2F2'
  },
  colors: [
    'var(--color-kajae-500)',
    'var(--color-miratech-500)'
  ],
  dataLabels: {
    enabled: true,
    formatter: formatLabel
  },
  legend: {
    show: true,
    position: 'top',
    horizontalAlign: 'right'
  },
  xaxis: {
    tickPlacement: 'on',
    categories: props.dates
  },
  yaxis: {
    labels: {
      formatter: formatLabel
    }
  },
  plotOptions: {
    bar: {
      horizontal: false,
      borderRadius: 8,
      borderRadiusApplication: 'end',
      borderRadiusWhenStacked: 'last',
      distributed: true
    }
  }
})

const series = [
  {
    name: 'Amount',
    data: [2150, 5200, 2150]
  }
]

watch(() => [props.dates, props.amounts], ([newDates, newAmounts]) => {
  chartOptions.value = {
    ...chartOptions.value,
    xaxis: { ...chartOptions.value.xaxis, categories: newDates },
    dataLabels: {
      enabled: true,
      formatter: formatLabel
    }
  }
  series.value = newAmounts
})
</script>

<template>
  <apexchart
    type="bar"
    height="350"
    :options="chartOptions"
    :series="series"
  />
</template>
