const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const publicDir = path.join(process.cwd(), 'public')
const masterPath = path.join(publicDir, 'brand-icon-master.png')

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

/**
 * Packages multiple PNG buffers into a standard multi-resolution .ico binary.
 */
function createIcoFromPngs(pngEntries) {
  const count = pngEntries.length
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // Reserved
  header.writeUInt16LE(1, 2) // Type: 1 = ICO
  header.writeUInt16LE(count, 4)

  const dirEntries = []
  let offset = 6 + count * 16

  for (const { size, buffer } of pngEntries) {
    const entry = Buffer.alloc(16)
    entry[0] = size >= 256 ? 0 : size
    entry[1] = size >= 256 ? 0 : size
    entry[2] = 0
    entry[3] = 0
    entry.writeUInt16LE(1, 4) // Color planes
    entry.writeUInt16LE(32, 6) // Bits per pixel
    entry.writeUInt32LE(buffer.length, 8)
    entry.writeUInt32LE(offset, 12)
    dirEntries.push(entry)
    offset += buffer.length
  }

  return Buffer.concat([header, ...dirEntries, ...pngEntries.map((e) => e.buffer)])
}

function buildSquircleMaskSvg(size) {
  const r = Math.round(size * 0.24)
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#ffffff"/>
    </svg>`
  )
}

function buildGoldRimSvg(size) {
  const stroke = Math.max(1.2, size * 0.014)
  const inset = stroke / 2 + Math.max(0.5, size * 0.008)
  const w = size - inset * 2
  const r = Math.round(size * 0.23)
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        <linearGradient id="rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fae9ab" stop-opacity="0.88"/>
          <stop offset="50%" stop-color="#c99b2a" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#f2c6c2" stop-opacity="0.85"/>
        </linearGradient>
      </defs>
      <rect x="${inset}" y="${inset}" width="${w}" height="${w}" rx="${r}" ry="${r}" fill="none" stroke="url(#rim)" stroke-width="${stroke}"/>
    </svg>`
  )
}

async function generate() {
  if (!fs.existsSync(masterPath)) {
    throw new Error(`Master icon not found at ${masterPath}`)
  }

  // Remove legacy crown icon.svg if present
  const oldSvg = path.join(publicDir, 'icon.svg')
  if (fs.existsSync(oldSvg)) {
    fs.unlinkSync(oldSvg)
  }

  // Inspect master image dimensions and gently zoom in (~80% center crop)
  // so the emblem reads boldly even at 16x16 and 32x32 favicon sizes
  const meta = await sharp(masterPath).metadata()
  const dim = Math.min(meta.width || 1024, meta.height || 1024)
  const cropSize = Math.round(dim * 0.8)
  const left = Math.round(((meta.width || dim) - cropSize) / 2)
  const top = Math.round(((meta.height || dim) - cropSize) / 2)

  const croppedMaster = await sharp(masterPath)
    .extract({ left, top, width: cropSize, height: cropSize })
    .png()
    .toBuffer()

  // Helper to render rounded squircle icon with subtle champagne-gold border
  const renderSquirclePng = async (size, addRim = true) => {
    const resized = await sharp(croppedMaster)
      .resize(size, size, { kernel: sharp.kernel.lanczos3 })
      .ensureAlpha()
      .composite([{ input: buildSquircleMaskSvg(size), blend: 'dest-in' }])
      .png()
      .toBuffer()

    if (!addRim) return resized

    return sharp(resized)
      .composite([{ input: buildGoldRimSvg(size), blend: 'over' }])
      .png({ compressionLevel: 9 })
      .toBuffer()
  }

  // Apple Touch Icon (180x180 full-bleed square — iOS applies its own mask)
  const appleIcon = await sharp(croppedMaster)
    .resize(180, 180, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toBuffer()

  const [png16, png32, png48, png64, png192, png512] = await Promise.all([
    renderSquirclePng(16, false),
    renderSquirclePng(32, true),
    renderSquirclePng(48, true),
    renderSquirclePng(64, true),
    renderSquirclePng(192, true),
    renderSquirclePng(512, true),
  ])

  fs.writeFileSync(path.join(publicDir, 'favicon-16x16.png'), png16)
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), png32)
  fs.writeFileSync(path.join(publicDir, 'icon.png'), png64)
  fs.writeFileSync(path.join(publicDir, 'apple-icon.png'), appleIcon)
  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), png192)
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), png512)

  const icoBuffer = createIcoFromPngs([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
    { size: 48, buffer: png48 },
  ])
  fs.writeFileSync(path.join(publicDir, 'default-favicon.ico'), icoBuffer)

  console.log('Successfully built Castle of Princess PNG icons & multi-resolution default-favicon.ico!')
}

generate().catch((err) => {
  console.error('Failed to generate favicons:', err)
  process.exit(1)
})
