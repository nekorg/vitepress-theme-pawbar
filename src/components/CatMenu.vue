<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'
import PawCat from './PawCat.vue'

defineProps<{ named?: boolean }>()
const { isDark } = useData()
const SW = ['--vp-c-bg', '--cat-fur', '--vp-c-brand-1']
const open = ref(false)
const cur = ref('')
const btn = ref<HTMLElement>()
const pop = ref<HTMLElement>()
const at = ref({ top: '0px', right: '0px' })
const api = () => (window as any).__pawcat

const groups = computed(() => {
  if (!open.value) return []
  const D = api().D
  const cat = D.k.map((k: string, i: number) => [k, i]).filter(([k]: [string]) => k.startsWith('--cat-'))
  const out = new Map<string, any[]>()
  for (const n of D.order) {
    const t = D.t[n]
    const label = t.g === n ? n : n.startsWith(t.g + '-') ? n.slice(t.g.length + 1) : n
    const style = Object.fromEntries(cat.map(([k, i]: [string, number]) => [k, '#' + t.v[i]]))
    if (!out.has(t.g)) out.set(t.g, [])
    out.get(t.g)!.push({ n, label, style })
  }
  return [...out]
})

const sync = () => (cur.value = api()?.get() ?? '')
const place = () => {
  const r = btn.value!.getBoundingClientRect()
  const w = Math.min(340, innerWidth - 16)
  at.value = { top: `${r.bottom + 8}px`, right: `${Math.max(8, Math.min(innerWidth - r.right, innerWidth - w - 8))}px` }
}
const toggle = async () => {
  if (open.value) return close()
  open.value = true
  if (open.value) place(), await nextTick(), pop.value?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
}
const preview = (n: string | null) => api().preview(n)
const close = () => {
  open.value = false
  preview(null)
}
const pick = (n: string) => {
  const m = api().pick(n)
  if (m) isDark.value = m === 'dark'
  open.value = false
}
const away = (e: Event) => {
  const el = e.target as Node
  if (open.value && !btn.value?.contains(el) && !pop.value?.contains(el)) close()
}
const esc = (e: KeyboardEvent) => e.key === 'Escape' && open.value && (close(), btn.value?.focus())

onMounted(() => {
  sync()
  addEventListener('pawcat', sync)
  addEventListener('pointerdown', away)
  addEventListener('keydown', esc)
  addEventListener('resize', () => open.value && place())
})
onUnmounted(() => {
  removeEventListener('pawcat', sync)
  removeEventListener('pointerdown', away)
  removeEventListener('keydown', esc)
})
</script>

<template>
  <button
    ref="btn"
    class="CatMenu"
    type="button"
    :aria-label="cur ? `cat theme: ${cur}` : 'cat theme'"
    aria-haspopup="menu"
    :aria-expanded="open"
    @click.stop="toggle"
  >
    <span v-if="named" class="name">{{ cur }}</span>
    <span class="sw" aria-hidden="true"><i v-for="(k, j) in SW" :key="j" :style="{ background: `var(${k})` }" /></span>
    <span class="vpi-chevron-down chev" />
  </button>
  <Teleport to="body">
    <div v-if="open" ref="pop" class="CatMenuPop" role="menu" :style="at" @mouseleave="preview(null)">
      <div v-for="[g, items] in groups" :key="g" class="row">
        <p class="fam">{{ g }}</p>
        <div class="items">
          <button
            v-for="it in items"
            :key="it.n"
            class="item"
            type="button"
            role="menuitemradio"
            :aria-checked="it.n === cur"
            :aria-label="it.n"
            :style="it.style"
            @click="pick(it.n)"
            @mouseenter="preview(it.n)"
            @focus="preview(it.n)"
          >
            <PawCat inert class="mini" />
            <span>{{ it.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
.CatMenu {
  display: flex;
  align-items: center;
  padding: 2px 4px;
  height: 28px;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.CatMenu:hover,
.CatMenu[aria-expanded='true'] {
  background: var(--vp-c-default-soft);
}
.CatMenu .chev {
  width: 12px;
  height: 12px;
  color: var(--vp-c-text-2);
}
</style>

<style>
.CatMenuPop {
  position: fixed;
  z-index: 100;
  width: min(340px, calc(100vw - 16px));
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 8px;
  border: 2px solid var(--ink);
  background: var(--vp-c-bg);
  box-shadow: var(--paw-hard);
}
.CatMenuPop .row {
  padding: 6px 4px;
}
.CatMenuPop .row + .row {
  border-top: 2px dashed var(--vp-c-divider);
}
.CatMenuPop .fam {
  margin: 0 0 4px 4px;
  font: 600 13px var(--paw-font-pixel);
  color: var(--vp-c-text-2);
}
.CatMenuPop .items {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.CatMenuPop .item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px 4px 4px;
  border: 2px solid transparent;
  font-size: 13px;
  color: var(--vp-c-text-1);
}
.CatMenuPop .item:hover,
.CatMenuPop .item:focus-visible {
  background: var(--vp-c-default-soft);
}
.CatMenuPop .item[aria-checked='true'] {
  border-color: var(--ink);
  background: var(--vp-c-brand-soft);
}
.CatMenuPop .mini {
  height: 22px;
}
.CatMenu .sw {
  display: inline-flex;
  flex: none;
  overflow: hidden;
  border: 2px solid var(--ink);
}
.CatMenu .sw i {
  width: 12px;
  height: 18px;
}
</style>
