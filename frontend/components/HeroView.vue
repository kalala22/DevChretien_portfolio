<script setup lang="ts">
import {
  Terminal,
  Code2,
  Sparkles,
  ChevronRight,
  ArrowUpRight,
} from "lucide-vue-next";
</script>

<template>
  <section
    class="relative min-h-screen flex items-center pt-20 overflow-hidden"
  >
    <!-- Background Glows -->
    <div
      class="absolute top-1/4 -left-20 w-96 h-96 bg-brand-red/10 rounded-full blur-[120px]"
    />
    <div
      class="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-red/5 rounded-full blur-[120px]"
    />

    <div
      class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      <!-- Left Content -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 800 } }"
      >
        <div
          v-motion
          :initial="{ opacity: 0, x: -20 }"
          :enter="{ opacity: 1, x: 0 }"
          class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-bold uppercase tracking-wider mb-6 mt-10"
        >
          <Sparkles :size="14" />
          <span>Disponible pour de nouveaux projets</span>
        </div>

        <h1
          class="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          The Full-Stack <br />
          <span class="text-brand-red text-glow">Developer</span> Experience
        </h1>

        <p class="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
          Je construis des applications web évolutives, performantes et
          élégantes. Spécialisé dans les architectures SaaS modernes et les
          interfaces utilisateur immersives.
        </p>

        <div class="flex flex-col gap-6">
          <div class="flex flex-wrap gap-4">
            <a
              href="/CvFiles/CVChretienKalala.pdf"
              target="_blank"
              class="btn-primary flex items-center space-x-2"
            >
              <span>Voir mon CV</span>
              <ArrowUpRight :size="20" />
            </a>
            <a href="#contact" class="btn-secondary"> Contacter-moi</a>
          </div>

          <!-- Tech Stack Badge -->
          <div class="flex items-center space-x-6 text-slate-500">
            <div class="flex items-center space-x-2">
              <Terminal :size="18" />
              <span class="text-sm font-mono tracking-tight">TypeScript</span>
            </div>
            <div class="flex items-center space-x-2">
              <Code2 :size="18" />
              <span class="text-sm font-mono tracking-tight"
                >Next.js / Nuxt</span
              >
            </div>
          </div>
        </div>
      </div>

      <!-- Right Mockup -->
      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.9, x: 50 }"
        :enter="{
          opacity: 1,
          scale: 1,
          x: 0,
          transition: { duration: 1000, ease: 'easeOut' },
        }"
        class="relative"
      >
        <div class="animate-float">
          <div
            class="glass rounded-2xl overflow-hidden border-white/20 shadow-[0_0_50px_rgba(185,28,28,0.15)]"
          >
            <!-- IDE Header -->
            <div
              class="bg-slate-900/80 px-4 py-3 flex items-center justify-between border-b border-white/10"
            >
              <div class="flex space-x-2">
                <div class="w-3 h-3 rounded-full bg-red-500/50" />
                <div class="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div class="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div
                class="flex space-x-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest"
              >
                <span>Projects.tsx</span>
                <span class="text-brand-red">Skills.vue</span>
                <span>Contact.ts</span>
              </div>
              <div class="w-12" />
            </div>

            <!-- IDE Content -->
            <div class="p-8 font-mono text-sm leading-relaxed bg-slate-950/50">
              <div class="flex space-x-4">
                <span class="text-slate-600">01</span>
                <p>
                  <span class="text-purple-400">const </span>
                  <span class="text-blue-400">developer</span> = {
                </p>
              </div>
              <div class="flex space-x-4">
                <span class="text-slate-600">02</span>
                <p class="pl-4">
                  name: <span class="text-emerald-400">'Chretien Kalala'</span>,
                </p>
              </div>
              <div class="flex space-x-4">
                <span class="text-slate-600">03</span>
                <p class="pl-4">
                  role:
                  <span class="text-emerald-400">'Full-Stack Engineer'</span>,
                </p>
              </div>
              <div class="flex space-x-4">
                <span class="text-slate-600">04</span>
                <p class="pl-4">
                  passion:
                  <span class="text-emerald-400">'Clean Code & UI/UX'</span>,
                </p>
              </div>
              <div class="flex space-x-4">
                <span class="text-slate-600">05</span>
                <p class="pl-4">
                  stack: [<span class="text-orange-400">'React'</span>,
                  <span class="text-orange-400">'Nuxt'</span>,
                  <span class="text-orange-400">'Node'</span>],
                </p>
              </div>
              <div class="flex space-x-4">
                <span class="text-slate-600">06</span>
                <p>};</p>
              </div>
              <div class="mt-6 flex space-x-4">
                <span class="text-slate-600">07</span>
                <p class="text-brand-green/80 animate-pulse">_</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Decorative elements -->
        <div
          class="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-red/20 rounded-full blur-2xl"
        />
        <div
          class="absolute -top-6 -right-6 w-32 h-32 bg-brand-red/10 rounded-full blur-3xl"
        />
      </div>
    </div>
  </section>
</template>
