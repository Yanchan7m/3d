import QRCode from 'qrcode'
import fs from 'node:fs'

// ---- change these two lines to your real values ----
const QR_URL = 'https://racine-nutrition.fr'
const EAN_BASE12 = '360111122223' // 12 digits; the 13th (check digit) is computed
// ----------------------------------------------------

const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111']
const R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100']
const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL']

function ean13Svg(base12) {
  const d = base12.split('').map(Number)
  const sum = d.reduce((a, n, i) => a + n * (i % 2 === 0 ? 1 : 3), 0)
  const check = (10 - (sum % 10)) % 10
  const digits = base12 + check

  let bits = '101'
  const pat = PARITY[Number(digits[0])]
  for (let i = 1; i <= 6; i++) bits += pat[i - 1] === 'L' ? L[Number(digits[i])] : G[Number(digits[i])]
  bits += '01010'
  for (let i = 7; i <= 12; i++) bits += R[Number(digits[i])]
  bits += '101'

  const mod = 3
  const quiet = 11
  const barH = 150
  const totalW = (bits.length + quiet * 2) * mod
  const totalH = barH + 46
  // guard bars (start/center/end) extend a bit lower
  const guardIdx = new Set()
  ;[0, 1, 2, 45, 46, 47, 48, 49, 92, 93, 94].forEach((i) => guardIdx.add(i))

  let rects = ''
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === '1') {
      const x = (quiet + i) * mod
      const h = guardIdx.has(i) ? barH + 16 : barH
      rects += `<rect x="${x}" y="0" width="${mod}" height="${h}" fill="#1b1815"/>`
    }
  }

  // human readable digits
  const y = barH + 36
  const fs = 26
  let text = `<text x="${(quiet - 2) * mod}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${fs}" fill="#1b1815">${digits[0]}</text>`
  const leftStart = (quiet + 3) * mod
  for (let i = 0; i < 6; i++) {
    text += `<text x="${leftStart + i * 7 * mod + 3 * mod}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${fs}" fill="#1b1815" text-anchor="middle">${digits[1 + i]}</text>`
  }
  const rightStart = (quiet + 3 + 42 + 5) * mod
  for (let i = 0; i < 6; i++) {
    text += `<text x="${rightStart + i * 7 * mod + 3 * mod}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${fs}" fill="#1b1815" text-anchor="middle">${digits[7 + i]}</text>`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" role="img" aria-label="Code-barres EAN ${digits}"><rect width="${totalW}" height="${totalH}" fill="#ffffff"/>${rects}${text}</svg>`
}

const qrSvg = await QRCode.toString(QR_URL, {
  type: 'svg',
  margin: 1,
  errorCorrectionLevel: 'M',
  color: { dark: '#1b1815', light: '#ffffff' },
})
const barSvg = ean13Svg(EAN_BASE12)

// standalone assets
fs.writeFileSync('public/racine-qr.svg', qrSvg)
fs.writeFileSync('public/racine-barcode.svg', barSvg)

// inject into both label templates (portrait + wide)
for (const [tplFile, outFile] of [['label.html', 'label.out.html'], ['label-wide.html', 'label-wide.out.html']]) {
  const tpl = fs.readFileSync(tplFile, 'utf-8')
  const out = tpl.replace('<!--QR-->', qrSvg).replace('<!--BARCODE-->', barSvg)
  fs.writeFileSync(outFile, out)
}

console.log('QR ->', QR_URL)
console.log('EAN13 base', EAN_BASE12, '(check digit computed)')
console.log('written: public/racine-qr.svg, public/racine-barcode.svg, label.out.html, label-wide.out.html')
