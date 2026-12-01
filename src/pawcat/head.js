// stringified into an inline <head> script so the cat is painted before first frame
export default function pawcat(D, svg) {
  const KEY = 'pawbar-cat'
  const root = document.documentElement
  const list = (m) => D.order.filter((n) => D.t[n].m === m)
  let s = {}
  try { s = JSON.parse(localStorage.getItem(KEY)) || {} } catch {}
  for (const m of ['dark', 'light'])
    if (!D.t[s[m]] || D.t[s[m]].m !== m) s[m] = D.def[m]
  if (!s.back || !D.t[s.back.from] || !D.t[s.back.to]) s.back = null

  // vitepress adds .dark in a later head script, so read the preference the same way it does
  const pref = localStorage.getItem('vitepress-theme-appearance') || 'auto'
  let mode = (pref === 'auto' ? matchMedia('(prefers-color-scheme: dark)').matches : pref === 'dark') ? 'dark' : 'light'

  // registered as <color> so they can be transitioned, everything using var() follows along
  if (window.CSS && CSS.registerProperty)
    for (const k of D.k)
      try { CSS.registerProperty({ name: k, syntax: '<color>', inherits: true, initialValue: 'transparent' }) } catch {}
  const fade = D.k.map((k) => `${k} .35s ease`).join(',')

  const icon = document.querySelector('link[rel~="icon"]')
  const paint = (n, anim) => {
    const t = D.t[n]
    if (anim) {
      root.style.transition = fade
      clearTimeout(apply.t)
      apply.t = setTimeout(() => (root.style.transition = ''), 400)
    }
    D.k.forEach((k, i) => root.style.setProperty(k, '#' + t.v[i]))
    if (icon) {
      const ico = svg.replace(/ID-/g, 'f-').replace(/var\((--cat-[a-z]+)\)/g, (_, k) => '#' + t.v[D.k.indexOf(k)])
      icon.href = 'data:image/svg+xml,' + encodeURIComponent(ico)
    }
    root.dataset.pawcat = n
    window.dispatchEvent(new CustomEvent('pawcat', { detail: n }))
  }
  const apply = (anim) => paint(s[mode], anim)
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} }

  // light/dark toggle: stay in the same family, else fall back to that mode's last pick,
  // and remember the fallback so toggling straight back returns to where we came from
  let previewing = false
  new MutationObserver(() => {
    const m = root.classList.contains('dark') ? 'dark' : 'light'
    if (m === mode || previewing) return
    const from = s[mode]
    const same = list(m).filter((n) => D.t[n].g === D.t[from].g)
    if (s.back && s.back.to === from && D.t[s.back.from].m === m) (s[m] = s.back.from), (s.back = null)
    else if (same.length) (s[m] = same.includes(s[m]) ? s[m] : same[0]), (s.back = null)
    else s.back = { from, to: s[m] }
    mode = m
    save()
    apply(true)
  }).observe(root, { attributes: true, attributeFilter: ['class'] })

  window.__pawcat = {
    D,
    get: () => s[mode],
    // hover preview, flips .dark under vitepress' feet and puts it back on preview(null)
    preview(n) {
      if (n && !D.t[n]) return
      previewing = !!n
      root.classList.toggle('dark', (n ? D.t[n].m : mode) === 'dark')
      paint(n || s[mode], true)
    },
    // switches mode itself, returns the new mode so the caller can tell vitepress (it persists the toggle)
    pick(n) {
      if (!D.t[n]) return
      previewing = false
      const flip = D.t[n].m !== mode
      mode = D.t[n].m
      s[mode] = n
      s.back = null
      root.classList.toggle('dark', mode === 'dark')
      save()
      apply(true)
      return flip ? mode : undefined
    },
    next() {
      const l = list(mode)
      s[mode] = l[(l.indexOf(s[mode]) + 1) % l.length]
      s.back = null
      save()
      apply(true)
    },
  }
  apply(false)
}
