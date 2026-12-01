<!-- replaces vitepress' VPHomeHero (aliased in config.js): the cat peeks over a big pawbar -->
<script setup lang="ts">
import { useData } from 'vitepress'
import VPButton from 'vitepress/dist/client/theme-default/components/VPButton.vue'
import Bar from './Bar.vue'
import PawCat from './PawCat.vue'

const { frontmatter: fm } = useData()
</script>

<template>
  <div v-if="fm.hero" class="PawHero">
    <!-- the name is already in the nav, wrap part of text in <em> for the accent line -->
    <h1 v-if="fm.hero.text" class="heading" v-html="fm.hero.text" />
    <p v-if="fm.hero.tagline" class="tagline" v-html="fm.hero.tagline" />
    <div v-if="fm.hero.actions" class="actions">
      <VPButton
        v-for="a in fm.hero.actions"
        :key="a.link"
        tag="a"
        size="big"
        :theme="a.theme"
        :text="a.text"
        :href="a.link"
        :target="a.target"
        :rel="a.rel"
      />
    </div>
    <div class="stage">
      <PawCat class="cat" />
      <!-- paws only, drawn over the bar so the cat holds on to it -->
      <PawCat inert class="cat paws" />
      <Bar class="bar" />
    </div>
  </div>
</template>
