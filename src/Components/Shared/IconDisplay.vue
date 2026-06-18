<script setup>

defineProps({
  icon: {
    type: Function,
    required: true
  },
  class: {
    type: String,
    default: ''
  }
})

</script>

<template>
  <div class="flex items-center justify-center bg-lightgray-200 h-7 w-7 rounded">
    <component :is="icon" :class="class" />
  </div>
</template>

<style scoped></style>
