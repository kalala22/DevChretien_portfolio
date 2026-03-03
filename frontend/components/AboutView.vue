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
            About <span class="text-brand-green">Chretien Kalala</span>
          </h2>

          <div class="space-y-6 text-slate-400 leading-relaxed">
            <p>
              I'm a Full-Stack Developer with a passion for building digital
              products that combine technical excellence with exceptional user
              experience.
            </p>
            <p>
              Creative and versatile, my experience in photography and graphic
              design brings a unique visual touch to my projects.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div class="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Target class="text-brand-green mb-4" :size="24" />
              <h4 class="font-bold mb-2">My Goal</h4>
              <p class="text-sm text-slate-500">
                To create software that is not only functional but also a joy to
                use.
              </p>
            </div>
            <div class="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Zap class="text-brand-green mb-4" :size="24" />
              <h4 class="font-bold mb-2">My Vision</h4>
              <p class="text-sm text-slate-500">
                Pushing the boundaries of what's possible on the web through
                innovation.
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
            class="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-green/50 via-brand-green/10 to-transparent ml-4"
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
                class="absolute -left-[52px] top-1 w-4 h-4 rounded-full bg-brand-green shadow-[0_0_10px_rgba(16,185,129,0.5)] border-4 border-[#020617]"
              />
              <span
                class="text-xs font-mono text-brand-green font-bold uppercase tracking-widest mb-2 block"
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
