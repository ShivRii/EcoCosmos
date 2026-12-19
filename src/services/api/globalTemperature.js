
const TEMPERATURE_API = '/data/gistemp-v4.csv'

export async function fetchGlobalTemperature() {
  const response = await fetch(TEMPERATURE_API)

  if (!response.ok) {
    throw new Error('Unable to fetch global temperature data.')
  }

  const csv = await response.text()
  const lines = csv.split(/\r?\n/)

  const headerIndex = lines.findIndex((line) =>
    line.trim().startsWith('Year,')
  )

  if (headerIndex === -1) {
    throw new Error('Invalid temperature dataset format.')
  }

  const headers = lines[headerIndex].split(',')
  const annualIndex = headers.indexOf('J-D')

  if (annualIndex === -1) {
    throw new Error('Annual temperature data not found.')
  }

  return lines
    .slice(headerIndex + 1)
    .map((line) => {
      const columns = line.split(',')

      return {
        year: Number(columns[0]),
        anomaly: Number(columns[annualIndex]),
      }
    })
    .filter(
      (item) =>
        Number.isFinite(item.year) &&
        Number.isFinite(item.anomaly)
    )
}
