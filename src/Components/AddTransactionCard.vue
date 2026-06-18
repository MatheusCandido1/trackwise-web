<script setup>

</script>
<template>
  <div class="bg-white w-full rounded-lg p-6 flex flex-col">
   <header class="mb-4">
    <h2 class="text-xl font-semibold tracking-tight">Transactions</h2>
    <p class="text-xs text-gray-400 mt-1">Quick actions</p>
   </header>

   <section class="flex gap-4 w-full mb-4">
    <button class="cursor-pointer w-full bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-kajae-600 transition-colors">
      <span class="text-xs font-medium">Payment</span>
    </button>

    <button class="cursor-pointer w-full bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-kajae-600 transition-colors">
      <span class="text-xs font-medium">Expense</span>
    </button>
   </section>

   <form class="flex flex-col gap-4 w-full">
      <input type="date" placeholder="Description" id="Email" class="mt-0.5 h-[40px] w-full pl-2 rounded border-1 border-gray-300 sm:text-sm focus:border-primary-500 focus:ring-primary-500 outline-none">
      <input type="email" placeholder="USD Value" id="Email" class="mt-0.5 h-[40px] w-full pl-2 rounded border-1 border-gray-300 sm:text-sm focus:border-primary-500 focus:ring-primary-500 outline-none">
      <input type="email" placeholder="Conversion Rate" id="Email" class="mt-0.5 h-[40px] w-full pl-2 rounded border-1 border-gray-300 sm:text-sm focus:border-primary-500 focus:ring-primary-500 outline-none">
      <input type="email" placeholder="Fee" id="Email" class="mt-0.5 h-[40px] w-full pl-2 rounded border-1 border-gray-300 sm:text-sm focus:border-primary-500 focus:ring-primary-500 outline-none">
      <select id="countries" class="mt-0.5 h-[40px] w-full pl-2 rounded border-1 border-gray-300 sm:text-sm focus:border-primary-500 focus:ring-primary-500 outline-none">
        <option value="BRL">BRL</option>
        <option value="USD">USD</option>
      </select>

      <button class="cursor-pointer w-full bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-kajae-600 transition-colors">
        <span class="text-xs font-medium">Add Transaction</span>
      </button>
    </form>
  </div>

</template>
<style scoped></style>
