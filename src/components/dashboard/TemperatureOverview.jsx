
import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

import { fetchGlobalTemperature } from '../../services/api/globalTemperature'
import {
  Thermometer,
  TrendingUp,
  Database,
  Sparkles,
  CalendarDays,
} from 'lucide-react'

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
    <section className="cosmos-glass overflow-hidden rounded-3xl p-5 md:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.08] p-3 text-[#A9D9E8]">
            <Thermometer size={20} strokeWidth={1.7} />
          </div>

          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#A9D9E8]">
              NASA · GLOBAL CLIMATE DATA
            </div>

            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#F2F6F8] md:text-2xl">
              Global Temperature Explorer
            </h2>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-[#8796A2]">
              Discover how Earth's global surface temperature anomaly
              has changed across historical observations.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-[10px] text-[#AAB9C2]">
          <Database size={13} className="text-[#A9D9E8]" />
          GISTEMP v4
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
          <div className="flex items-center gap-3 text-sm text-[#A4B2BC]">
            <TrendingUp size={17} className="animate-pulse text-[#A9D9E8]" />
            Loading NASA temperature records...
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Empty data */}
      {!loading && !error && temperatureData.length === 0 && (
        <div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.025] p-5 text-sm text-[#9AA7B2]">
          No temperature records are currently available.
        </div>
      )}

      {/* Data */}
      {!loading && !error && latestRecord && (
        <>
          {/* Summary Cards */}
          <div className="mt-7 grid gap-4 md:grid-cols-[1fr_auto]">
            <div className="relative overflow-hidden rounded-2xl border border-[#A9D9E8]/15 bg-[radial-gradient(ellipse_at_90%_0%,rgba(109,183,204,0.15),transparent_48%),rgba(10,19,27,0.85)] p-5 md:p-6">
              <div className="flex items-center gap-2">
                <TrendingUp size={15} className="text-[#A9D9E8]" />
                <p className="text-[10px] font-semibold tracking-[0.15em] text-[#A7B6C0]">
                  LATEST COMPLETED ANNUAL ANOMALY
                </p>
              </div>

              <p className="mt-5 text-4xl font-semibold tracking-tighter text-[#B9E4F0] md:text-5xl">
                {latestRecord.anomaly > 0 ? '+' : ''}
                {latestRecord.anomaly.toFixed(2)}°C
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#8B9AA5]">
                <CalendarDays size={13} />
                <span>Year: {latestRecord.year}</span>
                <span className="text-[#56636D]">·</span>
                <span>Baseline: 1951–1980</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0B131B]/75 p-5 md:min-w-52 md:p-6">
              <div className="flex items-center gap-2 text-[#A9D9E8]">
                <Database size={14} />
                <p className="text-[10px] font-semibold tracking-[0.15em]">
                  DATA COVERAGE
                </p>
              </div>

              <p className="mt-5 text-2xl font-semibold tracking-tight text-[#E7EDF2]">
                {temperatureData[0].year}–{latestRecord.year}
              </p>

              <p className="mt-2 text-xs text-[#8796A2]">
                Historical annual records
              </p>

              <p className="mt-3 inline-flex rounded-full border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.06] px-3 py-1.5 text-[10px] text-[#B9E4F0]">
                {temperatureData.length} data points
              </p>
            </div>
          </div>

          {/* Historical Chart */}
          <div className="mt-6 rounded-2xl border border-white/[0.09] bg-[#0B131B]/75 p-4 md:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F0F4F6]">
                  Historical Temperature Trend
                </h3>

                <p className="mt-1 text-xs text-[#81909B]">
                  Global surface temperature anomaly · °C
                </p>
              </div>

              <span className="rounded-lg border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.06] px-3 py-1.5 text-[10px] font-medium text-[#B9E4F0]">
                {temperatureData[0].year}–{latestRecord.year}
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
                    stroke="rgba(183,205,218,0.10)"
                    strokeDasharray="3 5"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="year"
                    stroke="#73838F"
                    tick={{
                      fontSize: 10,
                      fill: '#91A0AA',
                    }}
                    minTickGap={35}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    stroke="#73838F"
                    tick={{
                      fontSize: 10,
                      fill: '#91A0AA',
                    }}
                    tickFormatter={(value) => `${value}°`}
                    tickLine={false}
                    axisLine={false}
                  />

                  <ReferenceLine
                    y={0}
                    stroke="rgba(190,210,220,0.35)"
                    strokeDasharray="4 4"
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101923',
                      border: '1px solid rgba(169,217,232,0.18)',
                      borderRadius: '12px',
                      color: '#F4F6F8',
                      fontSize: '12px',
                      boxShadow: '0 12px 35px rgba(0,0,0,0.3)',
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
                    strokeWidth={2.3}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: '#A9D9E8',
                      stroke: '#101923',
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded-full bg-[#A9D9E8]" />
                <span className="text-[10px] text-[#91A0AA]">
                  Annual global temperature anomaly
                </span>
              </div>

              <span className="text-[10px] text-[#71808B]">
                Reference line: 0°C anomaly
              </span>
            </div>
          </div>

          {/* AI Dataset Explanation */}
          <button
            type="button"
            onClick={handleExplain}
            disabled={!onExplain || temperatureData.length < 2}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3.5 text-sm font-medium text-[#BDE5EF] transition hover:border-[#A9D9E8]/35 hover:bg-[#A9D9E8]/[0.13] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles size={16} />
            Explain this dataset with AI
          </button>

          {/* Scientific Information */}
          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-[#8796A2]">
                <Database size={13} />
                SCIENTIFIC DATA SOURCE
              </div>

              <span className="text-xs font-medium text-[#A9D9E8]">
                NASA GISS · GISTEMP v4
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#8796A2]">
              Values represent global surface temperature anomalies
              relative to the 1951–1980 average, not absolute temperatures.
            </p>

            <p className="mt-2 text-[10px] leading-5 text-[#71808B]">
              Annual records are displayed only when completed and
              available in the source dataset. This is a stored dataset
              snapshot, not a live feed.
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default TemperatureOverview
