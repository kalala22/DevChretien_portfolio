<script setup lang="ts">
import { Sun, Moon, Languages } from "lucide-vue-next";

const { t, locale, setLocale } = useI18n();
const colorMode = useColorMode();
const currentYear = new Date().getFullYear();

const toggleTheme = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};

const toggleLanguage = () => {
  setLocale(locale.value === "en" ? "fr" : "en");
};
</script>

<template>
  <footer class="py-12 border-t border-white/5 bg-white/5 dark:bg-transparent">
    <div class="max-w-7xl mx-auto px-6">
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-8 mb-8"
      >
        <div
          class="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest"
        >
          {{ t("footer.rights", { year: currentYear }) }}
        </div>

        <div class="flex flex-wrap items-center justify-center gap-6">
          <!-- Language Switcher -->
          <button
            @click="toggleLanguage"
            class="flex items-center space-x-2 text-xs font-mono text-slate-500 hover:text-brand-red transition-colors uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10 hover:border-brand-red/50"
          >
            <Languages :size="14" />
            <span>{{ locale === "en" ? "Français" : "English" }}</span>
          </button>

          <!-- Theme Switcher -->
          <button
            @click="toggleTheme"
            class="flex items-center space-x-2 text-xs font-mono text-slate-500 hover:text-brand-red transition-colors uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10 hover:border-brand-red/50"
          >
            <component
              :is="colorMode.value === 'dark' ? Sun : Moon"
              :size="14"
            />
            <span>{{
              colorMode.value === "dark" ? t("theme.light") : t("theme.dark")
            }}</span>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
