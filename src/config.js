import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import pawcat from './pawcat/head.js'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const data = readFileSync(here('./pawcat/pawcat.json'), 'utf8').trim()
const svg = readFileSync(here('./pawcat/pawcat.svg'), 'utf8')

// default theme components we replace outright, the rest is restyled in css
const swaps = {
  NavBarAppearance: 'NavBarAppearance',
  NavBarExtra: 'NavBarExtra',
  NavScreenAppearance: 'NavScreenAppearance',
  NavBarHamburger: 'Hamburger',
  HomeHero: 'Hero',
  HomeFeatures: 'Features',
}

export default {
  head: [['script', {}, `(${pawcat})(${data}, ${JSON.stringify(svg)})`]],
  vite: {
    resolve: {
      alias: Object.entries(swaps).map(([vp, ours]) => ({
        find: new RegExp(`^.*/VP${vp}\\.vue$`),
        replacement: here(`./components/${ours}.vue`),
      })),
    },
    ssr: { noExternal: ['vitepress-theme-pawbar'] },
  },
}
