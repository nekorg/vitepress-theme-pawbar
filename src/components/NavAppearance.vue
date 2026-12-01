<!-- replaces vitepress' VPNavAppearance (aliased in config.js): bar switch, '...' menu row and nav screen row, each with the cat picker -->
<script setup lang="ts">
import { computed, useId } from 'vue'
import { useData } from 'vitepress'
import { useAppearanceSwitch } from 'vitepress/dist/client/theme-default/composables/nav'
import { useNavOverflow } from 'vitepress/dist/client/theme-default/composables/nav-overflow'
import VPSwitchAppearance from 'vitepress/dist/client/theme-default/components/VPSwitchAppearance.vue'
import CatMenu from './CatMenu.vue'

const props = defineProps<{ row?: boolean; screen?: boolean }>()
const { theme } = useData()
const show = useAppearanceSwitch()
const overflow = props.row ? null : useNavOverflow()
const collapsed = computed(() => !!overflow && !overflow.state.appearance)
const label = useId()
</script>

<template>
  <div
    v-if="show"
    class="VPNavAppearance"
    :class="[row ? (screen ? 'VPNavScreenAppearance' : 'menu-appearance') : 'VPNavBarAppearance', { collapsed }]"
    :ref="(el) => overflow?.setClusterEl('appearance', el as HTMLElement)"
  >
    <template v-if="row">
      <div class="row">
        <p :id="label" class="text">{{ theme.darkModeSwitchLabel || 'Appearance' }}</p>
        <VPSwitchAppearance :aria-labelledby="label" />
      </div>
      <div class="row">
        <p class="text">Cat</p>
        <CatMenu named />
      </div>
    </template>
    <template v-else>
      <VPSwitchAppearance />
      <CatMenu />
    </template>
  </div>
</template>

<style scoped>
.VPNavBarAppearance {
  display: none;
}
@media (min-width: 768px) {
  .VPNavBarAppearance {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
.text {
  font: 500 16px var(--paw-font-pixel);
  color: var(--vp-c-text-1);
}
.menu-appearance {
  min-width: 220px;
  padding: 0 12px;
}
.menu-appearance .row {
  padding: 4px 0;
}
.VPNavScreenAppearance {
  margin-top: 24px;
  border: 2px solid var(--ink);
  background: var(--vp-c-bg);
  box-shadow: var(--paw-hard);
}
.VPNavScreenAppearance .row {
  padding: 12px 14px;
}
.VPNavScreenAppearance .row + .row {
  border-top: 2px solid var(--ink);
}
</style>
