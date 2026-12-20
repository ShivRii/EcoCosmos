
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  const apiKey = process.env.PIXABAY_API_KEY

  if (!apiKey) {
    return res.status(503).json({
      error: 'Pixabay API key is not configured.',
    })
  }

  const query = req.query.q
  const requestedLimit = Number(req.query.limit || 8)

  if (
    typeof query !== 'string' ||
    !query.trim() ||
    query.trim().length > 100
  ) {
    return res.status(400).json({
      error: 'Invalid image search query.',
    })
  }

  if (
    !Number.isInteger(requestedLimit) ||
    requestedLimit < 1 ||
    requestedLimit > 20
  ) {
    return res.status(400).json({
      error: 'Invalid image result limit.',
    })
  }

  const params = new URLSearchParams({
    key: apiKey,
    q: query.trim(),
    image_type: 'illustration',
    category: 'education',
    safesearch: 'true',
    per_page: String(requestedLimit),
    order: 'popular',
  })

  try {
    const response = await fetch(
      `https://pixabay.com/api/?${params.toString()}`
    )

    if (!response.ok) {
      return res.status(
        response.status === 429 ? 429 : 502
      ).json({
        error: 'Pixabay image search is temporarily unavailable.',
      })
    }

    const data = await response.json()

    const images = (data.hits || [])
      .filter((item) => item.webformatURL && item.pageURL)
      .map((item) => ({
        id: String(item.id),
        title: item.tags || 'Educational illustration',
        description: item.tags || '',
        imageUrl: item.webformatURL,
        pageUrl: item.pageURL,
        credit: item.user || 'Pixabay contributor',
        source: 'Pixabay',
        licenseNote: 'Pixabay Content License',
        imageType: item.type,
      }))

    // Cache the search response for 24 hours.
    res.setHeader(
      'Cache-Control',
      'public, max-age=86400, s-maxage=86400'
    )

    return res.status(200).json({
      images,
      totalHits: data.totalHits || 0,
    })
  } catch {
    return res.status(502).json({
      error: 'Unable to connect to Pixabay.',
    })
  }
}
