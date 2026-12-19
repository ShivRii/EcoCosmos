const GEOCODING_API =
  'https://geocoding-api.open-meteo.com/v1/search'

export async function searchCities(query) {
  const trimmedQuery = query.trim()

  if (trimmedQuery.length < 2) {
    return []
  }

  const params = new URLSearchParams({
    name: trimmedQuery,
    count: '20',
    language: 'en',
    format: 'json',
  })

  const response = await fetch(
    `${GEOCODING_API}?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error('Unable to search for cities.')
  }

  const data = await response.json()

  const results = data.results || []

  const uniqueCities = Array.from(
    new Map(
      results.map((city) => [
        `${city.name}-${city.admin1}-${city.country}`,
        city,
      ])
    ).values()
  )

  return uniqueCities.sort((a, b) => {
    const queryLower = trimmedQuery.toLowerCase()

    const aExact = a.name.toLowerCase() === queryLower
    const bExact = b.name.toLowerCase() === queryLower

    if (aExact !== bExact) {
      return aExact ? -1 : 1
    }

    const aIndia = a.country_code === 'IN'
    const bIndia = b.country_code === 'IN'

    if (aIndia !== bIndia) {
      return aIndia ? -1 : 1
    }

    return 0
  }).slice(0, 8)
}