<script setup lang="ts">
import { PROJECTS } from "../constants";
import type { Project } from "../constants/types";
import { ExternalLink, Github } from "lucide-vue-next";
</script>

<template>
  <section id="projects" class="py-24 bg-slate-950/30">
    <div class="max-w-7xl mx-auto px-6">
      <div
        class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
      >
        <div>
          <h2
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
            class="text-4xl font-bold mb-4"
          >
            Mes <span class="text-brand-red">Projets</span>
          </h2>
          <p class="text-slate-400 max-w-xl">
            Sélection de mes réalisations les plus marquantes, des plateformes
            SaaS complexes aux expériences créatives.
          </p>
        </div>
        <a
          href="#"
          class="text-brand-red font-medium hover:text-brand-red transition-colors flex items-center space-x-2"
        >
          <span>Voir tous les projets</span>
          <ExternalLink :size="16" />
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, idx) in PROJECTS as Project[]"
          :key="project.id"
          v-motion
          :initial="{ opacity: 0, scale: 0.95 }"
          :visible-once="{
            opacity: 1,
            scale: 1,
            transition: { delay: idx * 100, duration: 600 },
          }"
          class="group relative glass rounded-2xl overflow-hidden hover:border-brand-red/40 transition-all duration-500"
        >
          <!-- Image Container -->
          <div class="relative h-56 overflow-hidden">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerpolicy="no-referrer"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-60"
            />
          </div>

          <!-- Content -->
          <div class="p-8">
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="text-[10px] font-mono px-2 py-1 rounded bg-white/5 text-slate-400 border border-white/10"
              >
                {{ tech }}
              </span>
            </div>
            <h3
              class="text-xl font-bold mb-3 group-hover:text-brand-red transition-colors"
            >
              {{ project.title }}
            </h3>
            <p class="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
              {{ project.description }}
            </p>

            <div class="flex items-center space-x-4">
              <a
                :href="project.liveUrl"
                class="flex items-center space-x-2 text-sm font-bold text-white hover:text-brand-red transition-colors"
              >
                <ExternalLink :size="16" />
                <span>Voir le projet</span>
              </a>
              <a
                :href="project.githubUrl || '#'"
                class="flex items-center space-x-2 text-sm font-bold text-slate-400 hover:text-brand-red transition-colors"
              >
                <Github :size="16" />
                <span>Code source</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
