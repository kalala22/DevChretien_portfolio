<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="py-12 border-t border-white/5">
    <div
      class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6"
    >
      <div class="text-sm text-slate-500">
        © {{ currentYear }} Designed & Developed by Chretien Kalala.
      </div>
      <div class="flex items-center space-x-8">
        <a
          href="#"
          class="text-xs font-mono text-slate-500 hover:text-white transition-colors uppercase tracking-widest"
          >Privacy Policy</a
        >
        <a
          href="#"
          class="text-xs font-mono text-slate-500 hover:text-white transition-colors uppercase tracking-widest"
          >Terms of Service</a
        >
      </div>
    </div>
  </footer>
</template>
