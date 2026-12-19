
import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { fetchGlobalTemperature } from '../../services/api/globalTemperature'
import { Thermometer, TrendingUp } from 'lucide-react'

function TemperatureOverview({ onExplain }) {
  const [temperatureData, setTemperatureData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadTemperature() {
      try {
        setLoading(true)
        setError('')

        const data = await fetchGlobalTemperature()
        setTemperatureData(data)
      } catch (err) {
        setError(err.message || 'Unable to load temperature data.')
      } finally {
        setLoading(false)
      }
    }

    loadTemperature()
  }, [])

  const latestRecord = temperatureData.at(-1)
const previousRecord = temperatureData.at(-2)

function handleExplain() {
  if (!latestRecord || !previousRecord || !onExplain) return

  const recentRecords = temperatureData
    .slice(-10)
    .map(
      (record) =>
        `${record.year}: ${record.anomaly.toFixed(2)} °C`
    )
    .join('\n')

  const context = `
DATASET: NASA GISS GISTEMP v4
DATA TYPE: Annual global surface temperature anomalies
UNIT: Degrees Celsius (°C)
BASELINE: 1951–1980 average
SOURCE: NASA Goddard Institute for Space Studies, GISTEMP v4
DATA COVERAGE: ${temperatureData[0].year}–${latestRecord.year}

LATEST COMPLETED YEAR:
${latestRecord.year}: ${latestRecord.anomaly.toFixed(2)} °C

PREVIOUS COMPLETED YEAR:
${previousRecord.year}: ${previousRecord.anomaly.toFixed(2)} °C

CHANGE FROM PREVIOUS YEAR:
${(latestRecord.anomaly - previousRecord.anomaly).toFixed(2)} °C

LATEST 10 ANNUAL RECORDS:
${recentRecords}

INSTRUCTIONS:
Use these supplied observations for your explanation.
Distinguish temperature anomaly from absolute temperature.
Do not invent missing values or claim this is live data.
Explain the comparison at the student's learning level.
`

  onExplain(context.trim())
}
  return (
    <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101216] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] md:p-7">

      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="rounded-xl border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.07] p-2.5 text-[#A9D9E8]">
          <Thermometer size={19} strokeWidth={1.7} />
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A9D9E8]">
            NASA · GLOBAL CLIMATE DATA
          </p>

          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#F4F5F6] md:text-2xl">
            Global Temperature Explorer
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-5 text-[#858D97]">
            Explore how Earth's global surface temperature anomaly
            has changed throughout recorded history.
          </p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-8 text-sm text-[#858D97]">
          Loading NASA temperature data...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Data */}
      {!loading && !error && latestRecord && (
        <>
          {/* Latest Temperature */}
          <div className="mt-7 grid gap-4 md:grid-cols-[1fr_auto]">

            <div className="rounded-2xl border border-white/[0.07] bg-[#191D23] p-5 md:p-6">
              <div className="flex items-center gap-2">
                <TrendingUp size={15} className="text-[#A9D9E8]" />
                <p className="text-[10px] font-medium tracking-[0.15em] text-[#A1A7B0]">
                  LATEST COMPLETED ANNUAL ANOMALY
                </p>
              </div>

              <p className="mt-4 text-4xl font-semibold tracking-tight text-[#B9E4F0] md:text-5xl">
                {latestRecord.anomaly > 0 ? '+' : ''}
                {latestRecord.anomaly.toFixed(2)}°C
              </p>

              <p className="mt-3 text-xs text-[#858D97]">
                Year: {latestRecord.year}
                <span className="mx-2 text-[#505761]">·</span>
                Baseline: 1951–1980
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-white/[0.07] bg-[#191D23] p-5 md:min-w-48 md:p-6">
              <p className="text-[10px] tracking-[0.15em] text-[#737B85]">
                DATA COVERAGE
              </p>

              <p className="mt-3 text-2xl font-semibold text-[#E7EDF2]">
                {temperatureData[0].year}–{latestRecord.year}
              </p>

              <p className="mt-2 text-xs text-[#858D97]">
                Historical annual records
              </p>

              <p className="mt-1 text-xs text-[#A9D9E8]">
                {temperatureData.length} data points
              </p>
            </div>
          </div>

          {/* Historical Chart */}
          <div className="mt-7 rounded-2xl border border-white/[0.07] bg-[#191D23] p-4 md:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F4F5F6]">
                  Historical Temperature Trend
                </h3>
                <p className="mt-1 text-xs text-[#737B85]">
                  Global surface temperature anomaly · °C
                </p>
              </div>

              <span className="rounded-lg border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.06] px-3 py-1.5 text-[10px] font-medium text-[#A9D9E8]">
                1880–Present
              </span>
            </div>

            <div className="h-72 w-full md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={temperatureData}
                  margin={{
                    top: 10,
                    right: 15,
                    left: -12,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    stroke="#343A43"
                    strokeDasharray="3 5"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="year"
                    stroke="#737B85"
                    tick={{
                      fontSize: 10,
                      fill: '#858D97',
                    }}
                    minTickGap={35}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    stroke="#737B85"
                    tick={{
                      fontSize: 10,
                      fill: '#858D97',
                    }}
                    tickFormatter={(value) => `${value}°`}
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101216',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      color: '#F4F5F6',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [
                      `${Number(value).toFixed(2)}°C`,
                      'Temperature anomaly',
                    ]}
                    labelFormatter={(label) => `Year: ${label}`}
                    cursor={{
                      stroke: '#A9D9E8',
                      strokeDasharray: '4 4',
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="anomaly"
                    stroke="#A9D9E8"
                    strokeWidth={2.2}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: '#A9D9E8',
                      stroke: '#101216',
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span className="h-0.5 w-5 rounded-full bg-[#A9D9E8]" />
              <span className="text-[10px] text-[#858D97]">
                Annual global temperature anomaly
              </span>
            </div>
          </div>
{/* AI Dataset Explanation */}
<button
  type="button"
  onClick={handleExplain}
  disabled={!onExplain || temperatureData.length < 2}
  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.13] disabled:cursor-not-allowed disabled:opacity-40"
>
  Explain this dataset with AI
</button>
          {/* Scientific Information */}
          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-medium tracking-[0.15em] text-[#737B85]">
                DATA SOURCE
              </span>

              <span className="text-xs font-medium text-[#A9D9E8]">
                NASA GISS · GISTEMP v4
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#858D97]">
              Values represent global surface temperature anomalies
              relative to the 1951–1980 average, not absolute temperatures.
            </p>

            <p className="mt-2 text-[10px] text-[#646B75]">
              Annual records are displayed only when completed and available
              in the source dataset.
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default TemperatureOverview
