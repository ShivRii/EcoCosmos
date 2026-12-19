
const AIR_QUALITY_API =
  'https://air-quality-api.open-meteo.com/v1/air-quality'

// Default location: Agra, Uttar Pradesh, India
export const DEFAULT_LOCATION = {
  name: 'Agra',
  country: 'India',
  latitude: 27.1767,
  longitude: 78.0081,
}

export async function fetchAirQuality({
  latitude,
  longitude,
}) {
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    throw new Error('Invalid geographical coordinates.')
  }

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'us_aqi',
      'european_aqi',
      'pm2_5',
      'pm10',
      'carbon_monoxide',
      'nitrogen_dioxide',
      'sulphur_dioxide',
      'ozone',
    ].join(','),
    timezone: 'auto',
  })

  const response = await fetch(
    `${AIR_QUALITY_API}?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error(
      `Air quality API error: ${response.status}`
    )
  }

  const data = await response.json()

  if (!data.current) {
    throw new Error('Air quality data is unavailable.')
  }

  return data
}
