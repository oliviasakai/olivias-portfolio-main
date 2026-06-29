import { mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const scanDirs = ['src/assets', 'public']
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp'])

const collectImages = async (dir) => {
  const absoluteDir = path.join(root, dir)
  const entries = await readdir(absoluteDir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const absolutePath = path.join(absoluteDir, entry.name)

    if (entry.isDirectory()) {
      files.push(...(await collectImages(path.relative(root, absolutePath))))
      continue
    }

    const extension = path.extname(entry.name).toLowerCase()
    if (entry.isFile() && supportedExtensions.has(extension)) {
      files.push(absolutePath)
    }
  }

  return files
}

const optimizeImage = async (filePath) => {
  const extension = path.extname(filePath).toLowerCase()
  const original = await readFile(filePath)
  let pipeline = sharp(original, { limitInputPixels: false }).rotate()

  if (extension === '.jpg' || extension === '.jpeg') {
    pipeline = pipeline.jpeg({
      quality: 82,
      mozjpeg: true,
      progressive: true,
    })
  }

  if (extension === '.png') {
    pipeline = pipeline.png({
      compressionLevel: 9,
      adaptiveFiltering: true,
      effort: 10,
    })
  }

  if (extension === '.webp') {
    pipeline = pipeline.webp({
      quality: 82,
      effort: 6,
    })
  }

  const optimized = await pipeline.toBuffer()

  if (optimized.length >= original.length) {
    return {
      filePath,
      before: original.length,
      after: original.length,
      skipped: true,
    }
  }

  const tempPath = `${filePath}.optimized`
  await writeFile(tempPath, optimized)
  await rename(tempPath, filePath)

  return {
    filePath,
    before: original.length,
    after: optimized.length,
    skipped: false,
  }
}

const formatKb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`

try {
  await mkdir(path.join(root, 'src/assets'), { recursive: true })
  await mkdir(path.join(root, 'public'), { recursive: true })

  const files = (await Promise.all(scanDirs.map(collectImages))).flat()

  if (files.length === 0) {
    console.log('No images found to optimize.')
    process.exit(0)
  }

  const results = []

  for (const file of files) {
    try {
      results.push(await optimizeImage(file))
    } catch (error) {
      const tempPath = `${file}.optimized`
      await unlink(tempPath).catch(() => {})
      throw new Error(`Failed to optimize ${path.relative(root, file)}: ${error.message}`)
    }
  }

  const savedBytes = results.reduce((total, result) => total + result.before - result.after, 0)

  for (const result of results) {
    const label = result.skipped ? 'kept' : 'optimized'
    console.log(
      `${label} ${path.relative(root, result.filePath)} ` +
        `(${formatKb(result.before)} -> ${formatKb(result.after)})`,
    )
  }

  console.log(`Image optimization complete. Saved ${formatKb(savedBytes)}.`)
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
