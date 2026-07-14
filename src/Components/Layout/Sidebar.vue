<script setup>
import Logo from '@/Assets/logo.svg'
</script>

<template>
  <nav class="bg-lightgray-400 w-[400px] rounded-lg px-10 py-8 -ml-4 gap-8 flex flex-col items-center">
    <section class="flex flex-col items-center">
      <img :src="Logo" class="ml-15 mt-2" />
    </section>

    <section class="flex flex-col items-center">
      <img
        src="https://avatars.githubusercontent.com/u/22194173"
        class="rounded-full h-[80px] w-[80px]"
      />

      <p class="text-center font-medium mt-2">Matheus Carvalho</p>
      <p class="text-center text-sm tracking-tight text-gray-400">Software Engineer </p>
    </section>

    <hr class="w-full border-t border-gray-200" />


  </nav>
</template>

<style scoped>
</style>
