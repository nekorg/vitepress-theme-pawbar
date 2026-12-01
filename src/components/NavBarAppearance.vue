<script lang="ts" setup>
// replaces vitepress' VPNavBarAppearance (aliased in config.js), desktop only
import { useData } from 'vitepress'
import VPSwitchAppearance from 'vitepress/dist/client/theme-default/components/VPSwitchAppearance.vue'
import CatMenu from './CatMenu.vue'

const { site } = useData()
</script>

<template>
  <div v-if="site.appearance && site.appearance !== 'force-dark' && site.appearance !== 'force-auto'" class="VPNavBarAppearance">
    <VPSwitchAppearance />
    <CatMenu />
  </div>
</template>

<style scoped>
.VPNavBarAppearance {
  display: none;
}
@media (min-width: 1280px) {
  .VPNavBarAppearance {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}
</style>
