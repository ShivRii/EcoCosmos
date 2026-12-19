
async function fetchNASAData(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`NASA API returned ${response.status}`)
  }

  return response.json()
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  const apiKey = process.env.NASA_API_KEY

  if (!apiKey) {
    return res.status(503).json({
      error: 'NASA API key is not configured.',
    })
  }

  const date = req.query.date

  if (
    typeof date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date
  ) {
    return res.status(400).json({
      error: 'Invalid date.',
    })
  }

  const asteroidURL =
    `https://api.nasa.gov/neo/rest/v1/feed?start_date=${date}&end_date=${date}&api_key=${apiKey}`

  const solarURL =
    `https://api.nasa.gov/DONKI/FLR?startDate=${date}&endDate=${date}&api_key=${apiKey}`

  const [asteroidResult, solarResult] = await Promise.allSettled([
    fetchNASAData(asteroidURL),
    fetchNASAData(solarURL),
  ])

  const asteroids =
    asteroidResult.status === 'fulfilled'
      ? asteroidResult.value.near_earth_objects?.[date] || []
      : []

  const solarFlares =
    solarResult.status === 'fulfilled' &&
    Array.isArray(solarResult.value)
      ? solarResult.value
      : []

  return res.status(200).json({
    asteroids,
    solarFlares,
    asteroidError:
      asteroidResult.status === 'rejected'
        ? asteroidResult.reason.message
        : '',
    solarError:
      solarResult.status === 'rejected'
        ? solarResult.reason.message
        : '',
  })
}
