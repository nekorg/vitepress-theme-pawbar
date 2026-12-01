<!-- laid out like a real pawbar line: terminal cells, inverted blocks for focus -->
<script setup lang="ts">
const g = (cp: number) => String.fromCodePoint(cp)
const right = [
  ['vol', `${g(0xf057e)} 62%`],
  ['light', `${g(0xf00df)} 80%`],
  ['bat', `${g(0xf0079)} 91%`],
]
</script>

<template>
  <div class="PawBar" aria-hidden="true">
    <div class="side">
      <span class="m m-ws"><i>1</i><i class="on">2</i><i>3</i><i>4</i></span>
      <span class="m m-title"><i class="cls">kitty</i>~/src/pawbar</span>
    </div>
    <div class="mid"><span class="m m-clock">Mon 14:32</span></div>
    <div class="side end">
      <span class="m m-mpris">{{ g(0xf04b) }} snow • lofi</span>
      <span v-for="[k, t] in right" :key="k" :class="`m m-${k}`">{{ t }}</span>
    </div>
  </div>
</template>
