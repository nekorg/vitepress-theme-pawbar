<!-- copy of vitepress' VPNavBarTitle (aliased in config.js) without the hover tooltip -->
<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { useLangs } from 'vitepress/dist/client/theme-default/composables/langs'
import { useLayout } from 'vitepress/dist/client/theme-default/composables/layout'
import { normalizeLink } from 'vitepress/dist/client/theme-default/support/utils'
import VPImage from 'vitepress/dist/client/theme-default/components/VPImage.vue'

const { site, theme } = useData()
const { hasSidebar } = useLayout()
const { currentLang } = useLangs()
const logo = computed(() => (typeof theme.value.logoLink === 'string' ? { link: theme.value.logoLink } : theme.value.logoLink ?? {}))
</script>

<template>
  <div class="VPNavBarTitle" :class="{ 'has-sidebar': hasSidebar }">
    <a class="title" :href="logo.link ?? normalizeLink(currentLang.link)" :rel="logo.rel" :target="logo.target">
      <slot name="nav-bar-title-before" />
      <VPImage v-if="theme.logo" class="logo" :image="theme.logo" />
      <span v-if="theme.siteTitle" dir="auto" v-html="theme.siteTitle"></span>
      <span v-else-if="theme.siteTitle === undefined">{{ site.title }}</span>
      <slot name="nav-bar-title-after" />
    </a>
  </div>
</template>
<style scoped>
.title {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--vp-nav-height);
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  transition: opacity 0.25s;
}
.title > span {
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (min-width: 60rem) {
  .title {
    flex-shrink: 0;
  }
  .VPNavBarTitle.has-sidebar {
    max-width: calc(var(--vp-sidebar-width) - 4rem);
  }
}
:deep(.logo) {
  flex: none;
  margin-inline-end: 0.5rem;
  height: var(--vp-nav-logo-height);
}
</style>
