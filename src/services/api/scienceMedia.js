
const NASA_IMAGES_API = 'https://images-api.nasa.gov/search'
const WIKIMEDIA_API = 'https://commons.wikimedia.org/w/api.php'

function cleanText(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

function validateQuery(query) {
  if (typeof query !== 'string' || !query.trim()) {
    throw new Error('Please provide a valid image search query.')
  }

  return query.trim()
}

function validateLimit(limit) {
  const value = Number(limit)

  if (!Number.isFinite(value)) return 8

  return Math.min(20, Math.max(1, Math.floor(value)))
}

/**
 * Search NASA's public Image and Video Library.
 * Returns image URLs and available attribution metadata.
 */
export async function searchNASAImages(query, options = {}) {
  const searchQuery = validateQuery(query)
  const limit = validateLimit(options.limit)

  const params = new URLSearchParams({
    q: searchQuery,
    media_type: 'image',
    page_size: String(limit),
  })

  if (Number.isInteger(options.yearStart)) {
    params.set('year_start', String(options.yearStart))
  }

  if (Number.isInteger(options.yearEnd)) {
    params.set('year_end', String(options.yearEnd))
  }

  const response = await fetch(
    `${NASA_IMAGES_API}?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error(`NASA image search failed: ${response.status}`)
  }

  const data = await response.json()
  const items = data.collection?.items || []

  return items
    .map((item) => {
      const metadata = item.data?.[0]
      const preview = item.links?.find(
        (link) => link.rel === 'preview'
      )

      if (!metadata || !preview?.href) return null

      return {
        id: metadata.nasa_id || preview.href,
        title: cleanText(metadata.title || 'NASA image'),
        description: cleanText(metadata.description || ''),
        imageUrl: preview.href,
        pageUrl: metadata.nasa_id
          ? `https://images.nasa.gov/details/${encodeURIComponent(metadata.nasa_id)}`
          : 'https://images.nasa.gov/',
        date: metadata.date_created || null,
        credit:
          [
            metadata.photographer,
            metadata.secondary_creator,
            metadata.center,
          ]
            .filter(Boolean)
            .join(' · ') || 'NASA',
        source: 'NASA Image and Video Library',
        licenseNote:
          'Check item-specific credits and usage restrictions.',
      }
    })
    .filter(Boolean)
}

/**
 * Search Wikimedia Commons for publicly available images.
 * License and creator metadata are returned when available.
 */
export async function searchWikimediaImages(query, options = {}) {
  const searchQuery = validateQuery(query)
  const limit = validateLimit(options.limit)

  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: searchQuery,
    gsrnamespace: '6',
    gsrlimit: String(limit),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1200',
    format: 'json',
    origin: '*',
  })

  const response = await fetch(
    `${WIKIMEDIA_API}?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error(
      `Wikimedia image search failed: ${response.status}`
    )
  }

  const data = await response.json()
  const pages = Object.values(data.query?.pages || {})

  return pages
    .map((page) => {
      const image = page.imageinfo?.[0]

      if (!image) return null

      const metadata = image.extmetadata || {}

      return {
        id: String(page.pageid),
        title: cleanText(page.title || 'Wikimedia image'),
        description: cleanText(
          metadata.ImageDescription?.value || ''
        ),
        imageUrl: image.thumburl || image.url || null,
        pageUrl: image.descriptionurl || null,
        date:
          cleanText(metadata.DateTimeOriginal?.value || '') ||
          image.timestamp ||
          null,
        credit: cleanText(
          metadata.Artist?.value ||
          metadata.Credit?.value ||
          image.user ||
          'Unknown'
        ),
        license:
          cleanText(metadata.LicenseShortName?.value || '') ||
          'License not identified',
        licenseUrl:
          metadata.LicenseUrl?.value || null,
        source: 'Wikimedia Commons',
      }
    })
    .filter((item) => item?.imageUrl && item?.pageUrl)
}

/**
 * Search Pixabay for educational illustrations through our
 * secure Vercel serverless endpoint.
 */
export async function searchPixabayImages(query, options = {}) {
  const searchQuery = validateQuery(query)
  const limit = validateLimit(options.limit)

  const params = new URLSearchParams({
    q: searchQuery,
    limit: String(limit),
  })

  const response = await fetch(
    `/api/pixabay-images?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error(`Pixabay image search failed: ${response.status}`)
  }

  const data = await response.json()

  return Array.isArray(data.images) ? data.images : []
}
