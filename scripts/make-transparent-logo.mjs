import sharp from 'sharp'

async function extractPureLineArt() {
  const image = sharp('public/images/logo/logo-badge.jpg')
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })

  const width = info.width
  const height = info.height
  const channels = info.channels

  const rgbaBuffer = Buffer.alloc(width * height * 4)

  const cx = width / 2
  const cy = height / 2
  const maxR = Math.min(width, height) / 2

  // In the logo:
  // Dark background is black/dark charcoal (rgb values between 15 and 45).
  // Line art is peach / gold / white (rgb values: r > 110, g > 80, b > 50).
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const srcIdx = (y * width + x) * channels
      const dstIdx = (y * width + x) * 4

      const r = data[srcIdx]
      const g = data[srcIdx + 1]
      const b = data[srcIdx + 2]

      const dx = x - cx
      const dy = y - cy
      const dist = Math.sqrt(dx * dx + dy * dy)

      // Outside outer boundary
      if (dist > maxR * 0.985) {
        rgbaBuffer[dstIdx] = 0
        rgbaBuffer[dstIdx + 1] = 0
        rgbaBuffer[dstIdx + 2] = 0
        rgbaBuffer[dstIdx + 3] = 0
        continue
      }

      // Calculate perceived luminance
      const lum = 0.299 * r + 0.587 * g + 0.114 * b

      // If luminance is below 60, it is the dark background -> 100% transparent
      if (lum < 55) {
        rgbaBuffer[dstIdx] = 0
        rgbaBuffer[dstIdx + 1] = 0
        rgbaBuffer[dstIdx + 2] = 0
        rgbaBuffer[dstIdx + 3] = 0
      } else {
        // Line art pixel
        // Calculate smooth alpha for anti-aliasing (smooth transition from lum 55 to 110)
        let alpha = 255
        if (lum < 110) {
          alpha = Math.round(((lum - 55) / 55) * 255)
        }

        // Rich brand peach color: #EBBB92 (r: 235, g: 187, b: 146)
        // Normalize line pixels towards the warm brand peach so it looks stunning on navy
        rgbaBuffer[dstIdx] = Math.min(255, Math.round(r * 1.05))
        rgbaBuffer[dstIdx + 1] = Math.min(255, Math.round(g * 1.05))
        rgbaBuffer[dstIdx + 2] = Math.min(255, Math.round(b * 1.05))
        rgbaBuffer[dstIdx + 3] = alpha
      }
    }
  }

  // Save pure line art PNG
  await sharp(rgbaBuffer, { raw: { width, height, channels: 4 } })
    .png()
    .toFile('public/images/logo/logo-transparent.png')

  console.log('Saved 100% transparent line art to public/images/logo/logo-transparent.png')

  // Also update logo.png
  await sharp('public/images/logo/logo-transparent.png')
    .toFile('public/images/logo/logo.png')

  console.log('Updated public/images/logo/logo.png')
}

extractPureLineArt().catch(console.error)
