(function () {
  if (window.__vpSitemapLoaded) return
  window.__vpSitemapLoaded = true

  const XHTML_NS = 'http://www.w3.org/1999/xhtml'
  // keep in sync with VitePress `APPEARANCE_KEY`
  const APPEARANCE_KEY = 'vitepress-theme-appearance'

  const root = document.documentElement
  // `currentScript` is only available while the script is being evaluated
  const script = document.currentScript
    || Array.from(document.getElementsByTagNameNS(XHTML_NS, 'script')).find(el => /sitemap\.js(?:[?#]|$)/.test(el.getAttribute('src') || ''))
  const dataset = script?.dataset || {}

  // XML documents have no <head>, mobile browsers need an XHTML viewport meta to stop laying out at ~980px
  if (!document.getElementsByTagNameNS(XHTML_NS, 'meta').length) {
    const meta = document.createElementNS(XHTML_NS, 'meta')
    meta.setAttribute('name', 'viewport')
    meta.setAttribute('content', 'width=device-width,initial-scale=1,viewport-fit=cover')
    root.insertBefore(meta, root.firstChild)
  }

  const parseJSON = (text) => {
    try { return text ? JSON.parse(text) : undefined } catch { return undefined }
  }

  /* ---------- dark mode, same as VitePress `useDark` ---------- */
  const query = window.matchMedia('(prefers-color-scheme: dark)')
  const getPreference = () => {
    try { return localStorage.getItem(APPEARANCE_KEY) || 'auto' } catch { return 'auto' }
  }
  const isDark = () => {
    const preference = getPreference()
    return preference === 'auto' ? query.matches : preference === 'dark'
  }
  let switcher
  const applyAppearance = () => {
    const dark = isDark()
    // the `class` attribute is always present, so that `sitemap.css` stops following the system preference
    root.setAttribute('class', dark ? 'dark' : '')
    if (switcher) {
      const title = dark
        ? dataset.lightModeSwitchTitle || 'Switch to light theme'
        : dataset.darkModeSwitchTitle || 'Switch to dark theme'
      switcher.setAttribute('title', title)
      switcher.setAttribute('aria-label', title)
      switcher.setAttribute('aria-checked', String(dark))
    }
  }
  const toggleAppearance = () => {
    const dark = !isDark()
    try {
      localStorage.setItem(APPEARANCE_KEY, dark === query.matches ? 'auto' : dark ? 'dark' : 'light')
    } catch {}
    applyAppearance()
  }
  applyAppearance()
  query.addEventListener('change', applyAppearance)
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key === APPEARANCE_KEY) applyAppearance()
  })

  /* ---------- lastmod, same as VitePress `VPDocFooterLastUpdated` ---------- */
  const lastUpdated = parseJSON(dataset.lastUpdated) || {}
  const formatter = new Intl.DateTimeFormat(
    lastUpdated.formatOptions?.forceLocale ? dataset.lang || navigator.language : undefined,
    lastUpdated.formatOptions ?? { dateStyle: 'short', timeStyle: 'short' }
  )
  const label = lastUpdated.text || 'Last updated'

  /* ---------- loc, same as `sitemap.xsl` ---------- */
  const getHref = el => el.getAttribute('href') || el.textContent.trim()
  const toDisplayName = (href) => {
    let name = href
    try {
      const { origin } = new URL(href)
      if (href.startsWith(origin)) name = href.slice(origin.length)
    } catch {}
    return name
      .replaceAll('.', '\u200B.')
      .replaceAll('/', '\u200B/')
      .replaceAll('%7D', '}')
      .replaceAll('%7B', '{')
  }

  const render = () => {
    const getLoc = url => url.getElementsByTagNameNS('*', 'loc')[0]
    Array.from(root.getElementsByTagNameNS('*', 'url'))
      .map(url => ({ url, href: getLoc(url) ? getHref(getLoc(url)) : '' }))
      .sort((a, b) => a.href.localeCompare(b.href))
      .forEach(({ url }) => root.appendChild(url))

    Array.from(root.getElementsByTagNameNS('*', 'loc')).forEach((el) => {
      const href = getHref(el)
      el.setAttribute('href', href)
      el.textContent = toDisplayName(href)
    })

    Array.from(root.getElementsByTagNameNS('*', 'lastmod')).forEach((el) => {
      const raw = el.getAttribute('datetime') || el.textContent.trim()
      const date = new Date(raw)
      if (Number.isNaN(date.getTime())) return
      el.setAttribute('datetime', raw)
      el.setAttribute('data-label', `${label}: ${formatter.format(date)}`)
      el.textContent = ''
    })

    switcher = document.createElementNS(XHTML_NS, 'button')
    switcher.setAttribute('type', 'button')
    switcher.setAttribute('role', 'switch')
    switcher.setAttribute('data-appearance-switch', '')
    switcher.addEventListener('click', toggleAppearance)
    root.appendChild(switcher)
    applyAppearance()

    root.addEventListener('click', (event) => {
      const loc = event.target.closest?.('loc')
      const href = loc && getHref(loc)
      if (!href) return
      if (event.metaKey || event.ctrlKey || event.shiftKey) window.open(href, '_blank', 'noopener')
      else window.location.href = href
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render)
  } else {
    render()
  }
})()
