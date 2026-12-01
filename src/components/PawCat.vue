<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId } from 'vue'
import raw from '../pawcat/pawcat.svg?raw'

defineProps<{ inert?: boolean }>()
const id = useId()
const svg = raw.replace(/ID-/g, `${id}-`)
const name = ref('')
const sync = () => (name.value = (window as any).__pawcat?.get() ?? '')
const next = () => (window as any).__pawcat?.next()

onMounted(() => {
  sync()
  window.addEventListener('pawcat', sync)
})
onUnmounted(() => window.removeEventListener('pawcat', sync))
</script>

<template>
  <span v-if="inert" class="pawcat inert" aria-hidden="true" v-html="svg" />
  <span
    v-else
    class="pawcat"
    role="button"
    tabindex="0"
    :title="name ? `${name} (click for the next cat)` : undefined"
    :aria-label="name ? `theme ${name}, next cat` : 'next cat'"
    @click.prevent.stop="next"
    @keydown.enter.prevent.stop="next"
    @keydown.space.prevent.stop="next"
    v-html="svg"
  />
</template>

<style scoped>
.pawcat {
  display: inline-flex;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.pawcat :deep(svg) {
  width: 100%;
  height: 100%;
}
.pawcat.inert {
  cursor: inherit;
}
.pawcat:not(.inert):active :deep(svg) {
  transform: scale(0.96);
}
</style>
