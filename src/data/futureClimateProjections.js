
export const FUTURE_CLIMATE_PROJECTIONS = [
  {
    scenario: 'SSP1-1.9',
    label: 'Very low emissions',
    color: '#79C9B0',
    mid: { estimate: 1.6, low: 1.2, high: 2.0 },
    long: { estimate: 1.4, low: 1.0, high: 1.8 },
  },
  {
    scenario: 'SSP1-2.6',
    label: 'Low emissions',
    color: '#A9D9E8',
    mid: { estimate: 1.7, low: 1.3, high: 2.2 },
    long: { estimate: 1.8, low: 1.3, high: 2.4 },
  },
  {
    scenario: 'SSP2-4.5',
    label: 'Intermediate emissions',
    color: '#E4C77B',
    mid: { estimate: 2.0, low: 1.6, high: 2.5 },
    long: { estimate: 2.7, low: 2.1, high: 3.5 },
  },
  {
    scenario: 'SSP3-7.0',
    label: 'High emissions',
    color: '#E69A78',
    mid: { estimate: 2.1, low: 1.7, high: 2.6 },
    long: { estimate: 3.6, low: 2.8, high: 4.6 },
  },
  {
    scenario: 'SSP5-8.5',
    label: 'Very high emissions',
    color: '#D98291',
    mid: { estimate: 2.4, low: 1.9, high: 3.0 },
    long: { estimate: 4.4, low: 3.3, high: 5.7 },
  },
]

export const PROJECTION_SOURCE = {
  name: 'IPCC Sixth Assessment Report, Working Group I',
  table: 'Table SPM.1',
  baseline: '1850–1900',
  unit: '°C',
  sourceUrl:
    'https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/',
}
