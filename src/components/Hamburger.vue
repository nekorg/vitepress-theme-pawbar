<!-- replaces vitepress' VPNavBarHamburger (aliased in config.js) -->
<script lang="ts" setup>
import { useTemplateRef, watchEffect } from 'vue'
import { useData } from 'vitepress'
import { useNav } from 'vitepress/dist/client/theme-default/composables/nav'

defineProps<{ active: boolean }>()
defineEmits<{ (e: 'click'): void }>()
const { theme } = useData()
const el = useTemplateRef<HTMLButtonElement>('el')
const { screenTriggerEl } = useNav()
watchEffect(() => (screenTriggerEl.value = el.value))
</script>

<template>
  <button
    ref="el"
    type="button"
    class="VPNavBarHamburger"
    :class="{ active }"
    :aria-label="theme.mobileMenuLabel || 'Menu'"
    :aria-expanded="active"
    @click="$emit('click')"
  >
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path v-if="active" d="M4 4l10 10M14 4 4 14" />
      <path v-else d="M3 4.5h12M3 9h12M3 13.5h12" />
    </svg>
  </button>
</template>

<style scoped>
@media (min-width: 768px) {
  .VPNavBarHamburger {
    display: none;
  }
}
</style>
