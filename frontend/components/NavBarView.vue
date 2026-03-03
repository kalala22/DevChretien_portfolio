<script setup lang="ts">
import { ref } from "vue";
import { Menu, X, Github, Linkedin } from "lucide-vue-next";

const isOpen = ref(false);

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];
</script>

<template>
  <nav
    class="fixed top-0 left-0 w-full z-50 glass border-b-0 bg-bg-dark/80 backdrop-blur-md"
  >
    <div
      class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white"
    >
      <div
        v-motion
        :initial="{ opacity: 0, x: -20 }"
        :enter="{ opacity: 1, x: 0 }"
        class="text-2xl font-bold tracking-tighter"
      >
        Dev<span class="text-brand-green">Chretien</span>
      </div>

      <!-- Desktop Nav -->
      <div class="hidden md:flex items-center space-x-8">
        <a
          v-for="(link, i) in navLinks"
          :key="link.name"
          :href="link.href"
          v-motion
          :initial="{ opacity: 0, y: -10 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: i * 100 } }"
          class="text-sm font-medium text-slate-400 hover:text-brand-neon transition-colors"
        >
          {{ link.name }}
        </a>
        <div
          class="flex items-center space-x-4 ml-4 border-l border-white/10 pl-8"
        >
          <a href="#" class="text-slate-400 hover:text-white transition-colors"
            ><Github :size="18"
          /></a>
          <a href="#" class="text-slate-400 hover:text-white transition-colors"
            ><Linkedin :size="18"
          /></a>
        </div>
      </div>

      <!-- Mobile Toggle -->
      <button class="md:hidden text-white" @click="isOpen = !isOpen">
        <X v-if="isOpen" />
        <Menu v-else />
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isOpen"
        class="md:hidden glass border-x-0 border-t border-white/10 text-white"
      >
        <div class="flex flex-col p-6 space-y-4">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            class="text-lg font-medium"
            @click="isOpen = false"
          >
            {{ link.name }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>
