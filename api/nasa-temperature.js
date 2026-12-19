
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  try {
    const response = await fetch(
      'https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.csv'
    )

    if (!response.ok) {
      throw new Error(`NASA returned HTTP ${response.status}`)
    }

    const csv = await response.text()

    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=3600')

    return res.status(200).send(csv)
  } catch (error) {
    console.error('NASA temperature API error:', error)

    return res.status(502).json({
      error: 'Unable to retrieve NASA temperature data.',
    })
  }
}
