import { chromium } from 'playwright'

const OUT = '/private/tmp/claude-501/-Users-7mph-3d/8e9799a5-1da2-4ea5-87a3-eebf1eec45fd/scratchpad'

const browser = await chromium.launch({
  args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } })

const errors = []
const logs = []
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`) })
page.on('pageerror', (e) => errors.push(String(e)))

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
await page.waitForTimeout(1500)

// Smooth incremental scroll through the whole page (triggers whileInView),
// then back to top before the section-by-section shots.
const docH = await page.evaluate(() => document.body.scrollHeight)
for (let y = 0; y <= docH; y += 400) {
  await page.evaluate((v) => window.scrollTo(0, v), y)
  await page.waitForTimeout(120)
}
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1200)

// WebGL / canvas sanity
const canvasInfo = await page.evaluate(() => {
  const cs = [...document.querySelectorAll('canvas')]
  const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } })()
  return {
    canvasCount: cs.length,
    sizes: cs.map((c) => `${c.width}x${c.height}`),
    webgl2: gl,
    renderer: (() => { try { const g = document.createElement('canvas').getContext('webgl'); const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a' } catch { return 'err' } })(),
  }
})

await page.screenshot({ path: `${OUT}/shot-hero.png` })

// Product pinned section: scroll to ~mid so the jar is mid-rotation
const prodTop = await page.evaluate(() => document.getElementById('produit').offsetTop)
await page.evaluate((y) => window.scrollTo(0, y), prodTop + 900)
await page.waitForTimeout(1500)
const diag = await page.evaluate(() => {
  const sec = document.getElementById('produit')
  const sticky = document.querySelector('.rotate-sticky')
  const holder = document.querySelector('.canvas-holder')
  const cv = holder && holder.querySelector('canvas')
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: Math.round(b.top), h: Math.round(b.height), w: Math.round(b.width) } }
  return { scrollY: Math.round(window.scrollY), sec: r(sec), sticky: r(sticky), holder: r(holder), canvas: r(cv), stickyPos: sticky && getComputedStyle(sticky).position }
})
console.log('DIAG', JSON.stringify(diag))
await page.screenshot({ path: `${OUT}/shot-product.png` })

// Ingredients section
const ingTop = await page.evaluate(() => document.getElementById('ingredients').offsetTop)
await page.evaluate((y) => window.scrollTo(0, y - 40), ingTop)
await page.waitForTimeout(1100)
await page.screenshot({ path: `${OUT}/shot-ingredients.png` })

// Product at an earlier progress (jar facing front, label readable)
await page.evaluate((y) => window.scrollTo(0, y), prodTop + 300)
await page.waitForTimeout(1400)
await page.screenshot({ path: `${OUT}/shot-product2.png` })

// Buy section
const buyTop = await page.evaluate(() => document.getElementById('commander').offsetTop)
await page.evaluate((y) => window.scrollTo(0, y - 60), buyTop)
await page.waitForTimeout(1500)
await page.screenshot({ path: `${OUT}/shot-buy.png` })

console.log('CANVAS', JSON.stringify(canvasInfo))
console.log('PAGEERRORS', errors.length ? errors.join('\n') : 'none')
console.log('CONSOLE', logs.length ? logs.slice(0, 12).join('\n') : 'none')

await browser.close()
