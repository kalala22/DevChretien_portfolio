<script setup lang="ts">
import { SKILLS } from "../constants";

const categories = ["Frontend", "Backend", "Database", "Tools", "Mobile"];

const getSkillsByCategory = (category: string) => {
  return SKILLS.filter((s) => s.category === category);
};
</script>

<template>
  <section id="skills" class="py-24 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <div class="mb-16">
        <h2
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
          class="text-4xl font-bold mb-4"
        >
          Mes <span class="text-brand-red">Expertises</span>
        </h2>
        <p class="text-slate-400 max-w-xl">
          Un ensemble complet de technologies modernes que j'utilise pour créer
          des applications performantes.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(cat, idx) in categories"
          :key="cat"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{
            opacity: 1,
            y: 0,
            transition: { delay: idx * 100, duration: 600 },
          }"
          class="glass p-8 rounded-2xl group hover:border-brand-red/30 transition-all duration-500"
        >
          <h3 class="text-xl font-bold mb-6 flex items-center justify-between">
            {{ cat }}
            <span
              class="text-[10px] font-mono text-slate-500 uppercase tracking-widest"
              >0{{ idx + 1 }}</span
            >
          </h3>

          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="skill in getSkillsByCategory(cat)"
              :key="skill.name"
              class="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <img
                :src="skill.icon"
                :alt="skill.name"
                class="w-6 h-6 grayscale group-hover:grayscale-0 transition-all"
                referrerpolicy="no-referrer"
              />
              <span class="text-sm font-medium text-slate-300">{{
                skill.name
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
