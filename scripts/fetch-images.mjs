// Downloads real book covers and bookstore photographs into public/images.
// Run: npm run images
// The app also has browser-side fallbacks, but these files make the site self-contained.
import { mkdir, writeFile, stat } from 'node:fs/promises'
import { books } from '../src/data/books.js'

const coverDir = 'public/images/covers'
const photoDir = 'public/images/bookstore'
await mkdir(coverDir, { recursive: true })
await mkdir(photoDir, { recursive: true })

const photos = {
  'bookstore-interior': 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?fit=crop&w=1400&q=85&fm=jpg',
  'bookshelves': 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?fit=crop&w=900&q=85&fm=jpg',
  'reading-space': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?fit=crop&w=900&q=85&fm=jpg',
  'book-display': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?fit=crop&w=900&q=85&fm=jpg',
}

function isImage(bytes, contentType = '') {
  if (!contentType.startsWith('image/')) return false
  if (bytes.length < 2500) return false
  // JPEG, PNG, GIF, or WebP signatures
  return (bytes[0] === 0xff && bytes[1] === 0xd8) ||
    (bytes[0] === 0x89 && bytes[1] === 0x50) ||
    (bytes[0] === 0x47 && bytes[1] === 0x49) ||
    (bytes[0] === 0x52 && bytes[1] === 0x49)
}

async function download(url) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'TheReadingRoomTemplate/1.0 (local asset setup)' },
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const type = response.headers.get('content-type') || ''
  const bytes = Buffer.from(await response.arrayBuffer())
  if (!isImage(bytes, type)) throw new Error(`Not a valid image (${type}, ${bytes.length} bytes)`)
  return bytes
}

async function getCover(book) {
  const openLibrary = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`
  try { return await download(openLibrary) } catch (error) {
    console.warn(`Open Library cover unavailable for ${book.title}: ${error.message}`)
  }

  const api = `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(book.isbn)}`
  const response = await fetch(api, { signal: AbortSignal.timeout(20000) })
  if (!response.ok) throw new Error(`Google Books lookup failed: HTTP ${response.status}`)
  const data = await response.json()
  const image = data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail ||
    data.items?.[0]?.volumeInfo?.imageLinks?.smallThumbnail
  if (!image) throw new Error(`No cover found for ${book.title}`)
  return download(image.replace(/^http:/, 'https:'))
}

let failed = 0
for (const book of books) {
  const path = `${coverDir}/${book.slug}.jpg`
  try {
    const bytes = await getCover(book)
    await writeFile(path, bytes)
    console.log(`✓ Cover saved: ${book.title}`)
  } catch (error) {
    failed++
    console.error(`✗ ${book.title}: ${error.message}`)
  }
}

for (const [name, url] of Object.entries(photos)) {
  const path = `${photoDir}/${name}.jpg`
  try {
    const bytes = await download(url)
    await writeFile(path, bytes)
    console.log(`✓ Photo saved: ${name}`)
  } catch (error) {
    failed++
    console.error(`✗ Photo ${name}: ${error.message}`)
  }
}

console.log(`\nImage setup finished. Failures: ${failed}`)
if (failed) {
  console.log('The website has browser-side fallbacks for missing images. Re-run npm run images when network access is available.')
}
