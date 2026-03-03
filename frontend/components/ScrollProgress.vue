<script setup lang="ts">
import { useWindowScroll, useWindowSize } from "@vueuse/core";
import { computed, reactive, watch } from "vue";
import { useSpring } from "@vueuse/motion";

const { y } = useWindowScroll();
const { height: windowHeight } = useWindowSize();

// Progress value between 0 and 1
const progress = computed(() => {
  if (import.meta.client) {
    const docHeight = document.documentElement.scrollHeight;
    const scrollableHeight = docHeight - windowHeight.value;
    return scrollableHeight > 0 ? y.value / scrollableHeight : 0;
  }
  return 0;
});

// Spring animation for the progress value
const springValues = reactive({ scaleX: 0 });
const { set } = useSpring(springValues, {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001,
});

// Sync spring with scroll progress
watch(progress, (val) => {
  set({ scaleX: val });
});
</script>

<template>
  <div
    class="fixed top-0 left-0 right-0 h-1 bg-brand-neon z-[100] origin-left"
    :style="{ transform: `scaleX(${springValues.scaleX})` }"
  ></div>
</template>

<style scoped>
.bg-brand-neon {
  background-color: #00ff88;
  box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
}
</style>
