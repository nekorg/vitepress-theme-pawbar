<!-- replaces vitepress' VPNavAppearance (aliased in config.js): no light/dark switch, the picked cat sets the mode -->
<script setup lang="ts">
import { computed } from 'vue'
import { useAppearanceSwitch } from 'vitepress/dist/client/theme-default/composables/nav'
import { useNavOverflow } from 'vitepress/dist/client/theme-default/composables/nav-overflow'
import CatMenu from './CatMenu.vue'

const props = defineProps<{ row?: boolean; screen?: boolean }>()
const show = useAppearanceSwitch()
const overflow = props.row ? null : useNavOverflow()
const collapsed = computed(() => !!overflow && !overflow.state.appearance)
</script>

<template>
  <div
    v-if="show"
    class="VPNavAppearance"
    :class="[row ? (screen ? 'VPNavScreenAppearance' : 'menu-appearance') : 'VPNavBarAppearance', { collapsed }]"
    :ref="(el) => overflow?.setClusterEl('appearance', el as HTMLElement)"
  >
    <template v-if="row">
      <p class="text">Cat</p>
      <CatMenu named />
    </template>
    <CatMenu v-else />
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
  }
}
.menu-appearance,
.VPNavScreenAppearance {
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
  padding: 4px 12px;
}
.VPNavScreenAppearance {
  margin-top: 24px;
  padding: 12px 14px;
  border: 2px solid var(--ink);
  background: var(--vp-c-bg);
  box-shadow: var(--paw-hard);
}
</style>
