<script setup lang="ts">
import BaseModal from '@/Components/Shared/BaseModal.vue'

const model = defineModel<boolean>()
</script>

<template>
  <BaseModal v-model="model">
    <h2 class="text-lg font-bold mb-4">Payment</h2>

    <p class="text-gray-600 mb-4">
      Create a new payment transaction
    </p>

    <div class="flex justify-end gap-2">
      <button
        class="px-4 py-2 bg-gray-200 rounded-lg"
        @click="model = false"
      >
        Cancel
      </button>

      <button class="px-4 py-2 bg-black text-white rounded-lg">
        Confirm
      </button>
    </div>
  </BaseModal>
</template>
