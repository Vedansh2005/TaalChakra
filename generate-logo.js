// Generate a 512x512 PNG with peach mandala art
import fs from 'fs'
import zlib from 'zlib'

const width = 512
const height = 512
const buffer = Buffer.alloc(width * height * 4) // RGBA

// Peach color #EBBB92 -> r: 235, g: 187, b: 146
const pr = 235, pg = 187, pb = 146

function setPixel(x, y, r, g, b, a) {
  if (x < 0 || x >= width || y < 0 || y >= height) return
  const idx = (y * width + x) * 4
  // Alpha blend
  const srcA = a / 255
  const dstA = buffer[idx + 3] / 255
  const outA = srcA + dstA * (1 - srcA)
  if (outA > 0) {
    buffer[idx] = Math.round((r * srcA + buffer[idx] * dstA * (1 - srcA)) / outA)
    buffer[idx + 1] = Math.round((g * srcA + buffer[idx + 1] * dstA * (1 - srcA)) / outA)
    buffer[idx + 2] = Math.round((b * srcA + buffer[idx + 2] * dstA * (1 - srcA)) / outA)
    buffer[idx + 3] = Math.round(outA * 255)
  }
}

const cx = width / 2
const cy = height / 2

// Draw antialiased circle outline
function drawCircle(radius, thickness, alpha) {
  for (let angle = 0; angle < Math.PI * 2; angle += 0.002) {
    for (let t = -thickness / 2; t <= thickness / 2; t += 0.5) {
      const r = radius + t
      const x = Math.round(cx + Math.cos(angle) * r)
      const y = Math.round(cy + Math.sin(angle) * r)
      setPixel(x, y, pr, pg, pb, alpha)
    }
  }
}

// Draw radial mandala petals
function drawMandala(petals, rInner, rOuter, alpha) {
  for (let i = 0; i < petals; i++) {
    const baseAngle = (i * 2 * Math.PI) / petals
    for (let t = 0; t <= 1; t += 0.005) {
      // Petal curve
      const r = rInner + (rOuter - rInner) * t
      const spread = Math.sin(t * Math.PI) * (Math.PI / petals * 0.9)
      
      const x1 = Math.round(cx + Math.cos(baseAngle + spread) * r)
      const y1 = Math.round(cy + Math.sin(baseAngle + spread) * r)
      setPixel(x1, y1, pr, pg, pb, alpha)

      const x2 = Math.round(cx + Math.cos(baseAngle - spread) * r)
      const y2 = Math.round(cy + Math.sin(baseAngle - spread) * r)
      setPixel(x2, y2, pr, pg, pb, alpha)

      // Tip dot
      if (t > 0.98) {
        setPixel(x1, y1, pr, pg, pb, Math.min(255, alpha + 60))
      }
    }
  }
}

// Draw 16 Teental beat marker dots
function drawTeentalDots(radius, dotSize, alpha) {
  for (let i = 0; i < 16; i++) {
    const angle = (i * 2 * Math.PI) / 16 - Math.PI / 2
    const dcx = cx + Math.cos(angle) * radius
    const dcy = cy + Math.sin(angle) * radius
    for (let dx = -dotSize; dx <= dotSize; dx++) {
      for (let dy = -dotSize; dy <= dotSize; dy++) {
        if (dx * dx + dy * dy <= dotSize * dotSize) {
          setPixel(Math.round(dcx + dx), Math.round(dcy + dy), pr, pg, pb, alpha)
        }
      }
    }
  }
}

// Tabla drums schematic in center
function drawTablaPair(alpha) {
  // Dayan (treble - right drum, cylindrical/conical)
  const dX = cx + 26
  const dY = cy + 4
  // Bayan (bass - left drum, rounded clay/metal)
  const bX = cx - 26
  const bY = cy + 4

  // Bayan outline
  for (let a = 0; a < Math.PI * 2; a += 0.01) {
    const rx = 32, ry = 28
    const x = Math.round(bX + Math.cos(a) * rx)
    const y = Math.round(bY + Math.sin(a) * ry)
    setPixel(x, y, pr, pg, pb, alpha)
  }
  // Bayan syahi (black spot off-center)
  for (let a = 0; a < Math.PI * 2; a += 0.02) {
    for (let r = 0; r < 12; r += 0.5) {
      const x = Math.round(bX - 4 + Math.cos(a) * r)
      const y = Math.round(bY - 3 + Math.sin(a) * r)
      setPixel(x, y, pr, pg, pb, alpha)
    }
  }

  // Dayan outline
  for (let a = 0; a < Math.PI * 2; a += 0.01) {
    const rx = 24, ry = 26
    const x = Math.round(dX + Math.cos(a) * rx)
    const y = Math.round(dY + Math.sin(a) * ry)
    setPixel(x, y, pr, pg, pb, alpha)
  }
  // Dayan syahi (concentric center)
  for (let a = 0; a < Math.PI * 2; a += 0.02) {
    for (let r = 0; r < 10; r += 0.5) {
      const x = Math.round(dX + Math.cos(a) * r)
      const y = Math.round(dY + Math.sin(a) * r)
      setPixel(x, y, pr, pg, pb, alpha)
    }
  }
}

// Compose concentric mandala rings
drawCircle(240, 2, 210)
drawCircle(232, 1, 140)
drawMandala(32, 195, 230, 220)
drawCircle(195, 2, 230)
drawTeentalDots(180, 5, 255)
drawCircle(165, 1.5, 180)
drawMandala(16, 120, 165, 200)
drawCircle(120, 2, 220)
drawCircle(112, 1, 150)
drawMandala(24, 75, 110, 180)
drawCircle(75, 2, 230)
drawTablaPair(240)

// Encode raw RGBA into PNG format
function createPng(width, height, rgbaBuffer) {
  // Add scanline filter byte (0 = None) before each row
  const rowSize = width * 4
  const rawData = Buffer.alloc(height * (rowSize + 1))
  for (let y = 0; y < height; y++) {
    rawData[y * (rowSize + 1)] = 0 // filter type
    rgbaBuffer.copy(rawData, y * (rowSize + 1) + 1, y * rowSize, (y + 1) * rowSize)
  }

  const deflated = zlib.deflateSync(rawData)

  function crc32(buf) {
    let crc = 0xffffffff
    for (let i = 0; i < buf.length; i++) {
      let byte = buf[i]
      crc = crc ^ byte
      for (let j = 0; j < 8; j++) {
        crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
      }
    }
    return (crc ^ 0xffffffff) >>> 0
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length, 0)
    const typeBuf = Buffer.from(type, 'ascii')
    const crcBuf = Buffer.alloc(4)
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
    return Buffer.concat([len, typeBuf, data, crcBuf])
  }

  const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type (RGBA)
  ihdr[10] = 0 // compression
  ihdr[11] = 0 // filter
  ihdr[12] = 0 // interlace

  const ihdrChunk = makeChunk('IHDR', ihdr)
  const idatChunk = makeChunk('IDAT', deflated)
  const iendChunk = makeChunk('IEND', Buffer.alloc(0))

  return Buffer.concat([header, ihdrChunk, idatChunk, iendChunk])
}

const png = createPng(width, height, buffer)
fs.writeFileSync('public/images/logo/logo.png', png)
console.log('Logo generated at public/images/logo/logo.png, size:', png.length)
