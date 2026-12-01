<script lang="ts" setup>
// replaces vitepress' VPNavScreenAppearance (aliased in config.js) to add a cat row
import { useData } from 'vitepress'
import VPSwitchAppearance from 'vitepress/dist/client/theme-default/components/VPSwitchAppearance.vue'
import CatMenu from './CatMenu.vue'

const { site, theme } = useData()
</script>

<template>
  <div v-if="site.appearance && site.appearance !== 'force-dark' && site.appearance !== 'force-auto'" class="VPNavScreenAppearance">
    <div class="row">
      <p class="text">{{ theme.darkModeSwitchLabel || 'Appearance' }}</p>
      <VPSwitchAppearance />
    </div>
    <div class="row">
      <p class="text">Cat</p>
      <CatMenu named />
    </div>
  </div>
</template>

<style scoped>
.VPNavScreenAppearance {
  margin-top: 24px;
  border: 2px solid var(--ink);
  background: var(--vp-c-bg);
  box-shadow: var(--paw-hard);
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
}
.row + .row {
  border-top: 2px solid var(--ink);
}
.text {
  line-height: 24px;
  font: 500 16px var(--paw-font-pixel);
  color: var(--vp-c-text-1);
}
</style>
