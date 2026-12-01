<!-- replaces vitepress' VPNavBarHamburger (aliased in config.js) -->
<script lang="ts" setup>
defineProps<{ active: boolean }>()
defineEmits<{ (e: 'click'): void }>()
</script>

<template>
  <button
    type="button"
    class="VPNavBarHamburger"
    :class="{ active }"
    aria-label="mobile navigation"
    :aria-expanded="active"
    aria-controls="VPNavScreen"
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
