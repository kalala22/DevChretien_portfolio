<script setup lang="ts">
import { TIMELINE } from "../constants";
import { Target, Zap } from "lucide-vue-next";
</script>

<template>
  <section id="about" class="py-24 relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <!-- Left: Bio & Philosophy -->
        <div
          v-motion
          :initial="{ opacity: 0, x: -30 }"
          :visible-once="{ opacity: 1, x: 0, transition: { duration: 800 } }"
        >
          <h2 class="text-4xl font-bold mb-8">
            À propos de <span class="text-brand-red">Chretien Kalala</span>
          </h2>

          <div class="space-y-6 text-slate-400 leading-relaxed">
            <p>
              Je suis un Développeur Full-Stack avec une passion pour la
              création de produits numériques qui allient excellence technique
              et expérience utilisateur exceptionnelle.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div class="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Target class="text-brand-red mb-4" :size="24" />
              <h4 class="font-bold mb-2">Mon Objectif</h4>
              <p class="text-sm text-slate-500">
                Créer des logiciels qui sont non seulement fonctionnels, mais
                aussi agréables à utiliser.
              </p>
            </div>
            <div class="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Zap class="text-brand-red mb-4" :size="24" />
              <h4 class="font-bold mb-2">Ma Vision</h4>
              <p class="text-sm text-slate-500">
                Repousser les limites du possible sur le web grâce à
                l'innovation.
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Timeline -->
        <div
          v-motion
          :initial="{ opacity: 0, x: 30 }"
          :visible-once="{ opacity: 1, x: 0, transition: { duration: 800 } }"
          class="relative"
        >
          <div
            class="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-red/50 via-brand-red/10 to-transparent ml-4"
          />

          <div class="space-y-12 pl-12">
            <div
              v-for="(item, idx) in TIMELINE"
              :key="idx"
              v-motion
              :initial="{ opacity: 0, y: 20 }"
              :visible-once="{
                opacity: 1,
                y: 0,
                transition: { delay: idx * 100, duration: 600 },
              }"
              class="relative"
            >
              <div
                class="absolute -left-[52px] top-1 w-4 h-4 rounded-full bg-brand-red shadow-[0_0_10px_rgba(185,28,28,0.5)] border-4 border-[#020617]"
              />
              <span
                class="text-xs font-mono text-brand-red font-bold uppercase tracking-widest mb-2 block"
              >
                {{ item.year }}
              </span>
              <h3 class="text-xl font-bold mb-1">{{ item.title }}</h3>
              <p class="text-sm text-slate-500 mb-3">{{ item.company }}</p>
              <p class="text-slate-400 text-sm leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
