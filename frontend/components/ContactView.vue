<script setup lang="ts">
import {
  Mail,
  MessageSquare,
  Send,
  Github,
  Linkedin,
  Twitter,
} from "lucide-vue-next";

const handleSubmit = (e: Event) => {
  e.preventDefault();
  // Form handling logic can be added here
};
</script>

<template>
  <section id="contact" class="py-24 bg-slate-950/30">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <!-- Left: Info -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        >
          <h2 class="text-4xl font-bold mb-6">
            Parlons de <br />
            <span class="text-brand-red">quelque chose de génial</span>
          </h2>
          <p class="text-slate-400 mb-12 max-w-md">
            Vous avez un projet en tête ou voulez simplement dire bonjour ?
            N'hésitez pas à me contacter. Je suis toujours ouvert à discuter de
            nouvelles opportunités.
          </p>

          <div class="space-y-8">
            <div class="flex items-center space-x-4">
              <div
                class="w-12 h-12 rounded-xl glass flex items-center justify-center text-brand-red"
              >
                <Mail :size="20" />
              </div>
              <div>
                <p
                  class="text-xs text-slate-500 uppercase tracking-widest font-bold"
                >
                  Email
                </p>
                <a
                  href="mailto:chretienkalala22@gmail.com"
                  class="font-medium hover:text-brand-red transition-colors"
                  >chretienkalala22@gmail.com</a
                >
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <div
                class="w-12 h-12 rounded-xl glass flex items-center justify-center text-brand-red"
              >
                <MessageSquare :size="20" />
              </div>
              <div>
                <p
                  class="text-xs text-slate-500 uppercase tracking-widest font-bold"
                >
                  Socials
                </p>
                <div class="flex space-x-4 mt-1">
                  <a
                    href="https://github.com/kalala22"
                    target="_blank"
                    class="font-medium hover:text-brand-red transition-colors"
                    ><Github :size="18"
                  /></a>
                  <a
                    href="https://www.linkedin.com/in/chretienkalala"
                    target="_blank"
                    class="font-medium hover:text-brand-red transition-colors"
                    ><Linkedin :size="18"
                  /></a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Form -->
        <div
          v-motion
          :initial="{ opacity: 0, scale: 0.95 }"
          :visible-once="{
            opacity: 1,
            scale: 1,
            transition: { duration: 600 },
          }"
          class="glass p-8 md:p-10 rounded-3xl"
        >
          <form class="space-y-6" @submit="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label
                  class="text-xs font-bold text-slate-500 uppercase tracking-wider"
                  >Nom complet</label
                >
                <input
                  type="text"
                  placeholder="Esther Hadassa"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green/50 transition-colors"
                />
              </div>
              <div class="space-y-2">
                <label
                  class="text-xs font-bold text-slate-500 uppercase tracking-wider"
                  >Adresse e-mail</label
                >
                <input
                  type="email"
                  placeholder="esther@exemple.com"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green/50 transition-colors"
                />
              </div>
            </div>
            <div class="space-y-2">
              <label
                class="text-xs font-bold text-slate-500 uppercase tracking-wider"
                >Sujet</label
              >
              <input
                type="text"
                placeholder="Demande de projet"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green/50 transition-colors"
              />
            </div>
            <div class="space-y-2">
              <label
                class="text-xs font-bold text-slate-500 uppercase tracking-wider"
                >Votre message</label
              >
              <textarea
                rows="4"
                placeholder="Dites-moi en plus sur votre projet..."
                class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green/50 transition-colors resize-none"
              />
            </div>
            <button
              class="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <span>Envoyer le message</span>
              <Send :size="18" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
