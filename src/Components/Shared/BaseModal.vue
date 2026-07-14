<script setup lang="ts">
import { watch, onUnmounted } from 'vue'

const modelValue = defineModel<boolean>()

const close = () => {
  modelValue.value = false
}

function onEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(modelValue, (open) => {
  if (open) window.addEventListener('keydown', onEsc)
  else window.removeEventListener('keydown', onEsc)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onEsc)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center">

      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/50"
        @click="close"
      />

      <!-- Modal -->
      <div class="relative bg-white rounded-2xl shadow-lg w-full max-w-lg p-6 z-10">
        <slot />
      </div>

    </div>
  </Teleport>
</template>
