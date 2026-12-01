<!-- replaces vitepress' VPHomeFeatures (aliased in config.js), icons are ignored on purpose -->
<script setup lang="ts">
import { useData } from 'vitepress'
import VPLink from 'vitepress/dist/client/theme-default/components/VPLink.vue'

const { frontmatter: fm } = useData()
</script>

<template>
  <div v-if="fm.features" class="PawFeatures">
    <VPLink v-for="f in fm.features" :key="f.title" class="card" :href="f.link" :no-icon="true" :tag="f.link ? 'a' : 'div'">
      <h2 class="title" v-html="f.title" />
      <p v-if="f.details" class="details" v-html="f.details" />
    </VPLink>
  </div>
</template>
