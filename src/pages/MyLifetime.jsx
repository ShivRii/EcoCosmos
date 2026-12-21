
import { useEffect, useMemo, useState } from 'react'

import SpaceTimeline from '../components/dashboard/SpaceTimeline'
import EnvironmentalTimeline from '../components/dashboard/EnvironmentalTimeline'
import AIScienceStory from '../components/dashboard/AIScienceStory'
import FutureClimateOutlook from '../components/dashboard/FutureClimateOutlook'

import { SPACE_MILESTONES } from '../data/spaceMilestones'
import {
  ENVIRONMENTAL_MILESTONES,
} from '../data/environmentalMilestones'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import {
  CalendarDays,
  Thermometer,
  TrendingUp,
  Earth,
  Sparkles,
  ArrowUpRight,
  Clock3,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import { fetchGlobalTemperature } from '../services/api/globalTemperature'

function formatAnomaly(value) {
  if (!Number.isFinite(value)) return 'Unavailable'
  return `${value > 0 ? '+' : ''}${value.toFixed(2)}°C`
}

function MyLifetime({ studentProfile, onExplain, onNavigate }) {
  const [temperatureData, setTemperatureData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [chartOpen, setChartOpen] = useState(false)
  const [storyOpen, setStoryOpen] = useState(false)
  const [futureOpen, setFutureOpen] = useState(false)

  const birthYear = Number(studentProfile?.birthYear)

  const hasBirthYear =
    Number.isInteger(birthYear) &&
    birthYear >= 1880 &&
    birthYear <= new Date().getFullYear()

  useEffect(() => {
    let active = true

    async function loadTemperature() {
      try {
        setLoading(true)
        setError('')

        const data = await fetchGlobalTemperature()

        if (active) setTemperatureData(data)
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load NASA climate data.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadTemperature()

    return () => {
      active = false
    }
  }, [])

  const latestRecord = temperatureData.at(-1)

  const birthYearRecord = hasBirthYear
    ? temperatureData.find((record) => record.year === birthYear)
    : null

  const anomalyDifference =
    birthYearRecord && latestRecord
      ? latestRecord.anomaly - birthYearRecord.anomaly
      : null

  const yearsCovered =
    hasBirthYear && latestRecord && birthYear <= latestRecord.year
      ? latestRecord.year - birthYear + 1
      : null

  const lifetimeData = useMemo(() => {
    if (!hasBirthYear) return temperatureData

    return temperatureData.filter(
      (record) => record.year >= birthYear
    )
  }, [temperatureData, hasBirthYear, birthYear])

  function explainClimateJourney() {
    if (!onExplain || !latestRecord) return

    const historicalRecords = lifetimeData
      .map(
        (record) =>
          `${record.year}: ${record.anomaly.toFixed(2)} °C`
      )
      .join('\n')

    const context = `
DATASET: NASA GISS GISTEMP v4
SOURCE: NASA Goddard Institute for Space Studies
UNIT: Degrees Celsius (°C)
DATA TYPE: Annual global surface temperature anomalies
BASELINE: 1951–1980 average
DATA COVERAGE: ${temperatureData[0]?.year}–${latestRecord.year}

STUDENT CLASS: ${studentProfile?.classLevel || '9'}
BIRTH YEAR: ${hasBirthYear ? birthYear : 'Not provided'}

BIRTH-YEAR OBSERVATION:
${
  birthYearRecord
    ? `${birthYearRecord.year}: ${birthYearRecord.anomaly.toFixed(2)} °C`
    : 'No exact annual observation available for the birth year.'
}

LATEST COMPLETED ANNUAL OBSERVATION:
${latestRecord.year}: ${latestRecord.anomaly.toFixed(2)} °C

DIFFERENCE BETWEEN THE TWO ANNUAL ANOMALIES:
${
  anomalyDifference !== null
    ? `${anomalyDifference > 0 ? '+' : ''}${anomalyDifference.toFixed(2)} °C`
    : 'Unavailable'
}

ANNUAL OBSERVATIONS DURING THE AVAILABLE LIFETIME:
${historicalRecords}

INSTRUCTIONS:
Explain the supplied observations at the student's class level.
Explain that anomalies are relative to the 1951–1980 baseline.
The difference is between two annual anomalies, not a direct
measurement of temperature change at the student's location.
Do not imply that the student's birth caused climate change.
Do not invent missing observations or claim this is live data.
`

    onExplain(context.trim())
  }

  const glassCard =
    'cosmos-glass cosmos-glass-hover rounded-2xl'

  const toggleButton =
    'flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-white/[0.03] sm:p-5'

  return (
    <section className="mx-auto max-w-6xl space-y-5 sm:space-y-6">

      {/* Page heading */}
      <div className={`${glassCard} p-5 sm:p-6 md:p-8`}>
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A9D9E8]">
          YOUR PERSONAL SCIENCE JOURNEY
        </p>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          My Lifetime
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A0AAB7]">
          Explore Earth's changing climate and humanity's discoveries
          through the years of your lifetime.
        </p>
      </div>

      {/* Personal statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

        <div className={`${glassCard} min-w-0 p-4 sm:p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0AAB7]">Your birth year</p>
            <CalendarDays className="text-[#A9D9E8]" size={19} />
          </div>

          <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            {hasBirthYear ? birthYear : '—'}
          </p>

          <p className="mt-1 text-xs text-[#929EAE]">
            {hasBirthYear ? 'Your journey began' : 'Optional profile detail'}
          </p>
        </div>

        <div className={`${glassCard} min-w-0 p-4 sm:p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0AAB7]">Years represented</p>
            <Clock3 className="text-[#A9D9E8]" size={19} />
          </div>

          <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            {yearsCovered ?? '—'}
          </p>

          <p className="mt-1 text-xs text-[#929EAE]">
            Available annual records, including birth year
          </p>
        </div>

        <div className={`${glassCard} min-w-0 p-4 sm:p-5 sm:col-span-2 lg:col-span-1`}>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0AAB7]">Latest data year</p>
            <Earth className="text-[#A9D9E8]" size={19} />
          </div>

          <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            {latestRecord?.year ?? '—'}
          </p>

          <p className="mt-1 text-xs text-[#929EAE]">
            Latest completed annual observation
          </p>
        </div>
      </div>

      {/* Optional birth year prompt */}
      {!hasBirthYear && (
        <div className={`${glassCard} flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5`}>
          <div className="min-w-0">
            <h2 className="font-medium text-white">
              Add your birth year
            </h2>

            <p className="mt-1 text-sm text-[#A0AAB7]">
              Explore climate observations from your lifetime.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('Profile')}
            className="shrink-0 rounded-xl border border-[#A9D9E8]/20 px-4 py-2.5 text-sm text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.08]"
          >
            Update profile
          </button>
        </div>
      )}

      {/* NASA climate data */}
      <div className={`${glassCard} overflow-hidden p-4 sm:p-5 md:p-7`}>

        <div className="flex items-start gap-3">
          <div className="cosmos-glass shrink-0 rounded-xl p-3 text-[#A9D9E8]">
            <Thermometer size={21} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.18em] text-[#A9D9E8]">
              NASA · GISTEMP V4
            </p>

            <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
              Earth's Climate During Your Lifetime
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#A0AAB7]">
              Annual global surface temperature anomalies relative
              to the 1951–1980 average.
            </p>
          </div>
        </div>

        {loading && (
          <p className="mt-8 text-sm text-[#A0AAB7]">
            Loading historical NASA observations...
          </p>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {!loading && !error && latestRecord && (
          <>
            {/* Then vs now */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div className={`${glassCard} min-w-0 p-4 sm:p-5`}>
                <p className="text-xs text-[#A0AAB7]">
                  Birth-year anomaly
                </p>

                <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  {birthYearRecord
                    ? formatAnomaly(birthYearRecord.anomaly)
                    : 'Unavailable'}
                </p>

                <p className="mt-2 text-xs text-[#929EAE]">
                  {hasBirthYear
                    ? `Year ${birthYear}`
                    : 'Add your birth year to compare'}
                </p>
              </div>

              <div className={`${glassCard} min-w-0 p-4 sm:p-5`}>
                <p className="text-xs text-[#A0AAB7]">
                  Latest completed annual anomaly
                </p>

                <p className="mt-3 text-2xl font-semibold text-[#B9E4F0] sm:text-3xl">
                  {formatAnomaly(latestRecord.anomaly)}
                </p>

                <p className="mt-2 text-xs text-[#929EAE]">
                  Year {latestRecord.year}
                </p>
              </div>
            </div>

            {/* Difference */}
            <div className={`${glassCard} mt-3 p-4 sm:p-5`}>
              <div className="flex items-center gap-2 text-[#A9D9E8]">
                <TrendingUp size={18} />

                <p className="text-[11px] font-medium tracking-wide">
                  DIFFERENCE BETWEEN ANNUAL ANOMALIES
                </p>
              </div>

              <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                {anomalyDifference === null
                  ? 'Unavailable'
                  : formatAnomaly(anomalyDifference)}
              </p>

              <p className="mt-2 text-xs leading-5 text-[#A0AAB7]">
                Latest annual anomaly minus birth-year annual anomaly.
                This compares two global observations; it is not a
                measurement of local temperature change.
              </p>
            </div>

            {/* Expandable climate chart */}
            <div className={`${glassCard} mt-4 overflow-hidden`}>
              <button
                type="button"
                onClick={() => setChartOpen((value) => !value)}
                aria-expanded={chartOpen}
                className={toggleButton}
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-white">
                    Your Climate Timeline
                  </h3>

                  <p className="mt-1 text-xs text-[#A0AAB7]">
                    Explore annual temperature observations · °C
                  </p>
                </div>

                {chartOpen ? (
                  <ChevronUp className="shrink-0 text-[#A9D9E8]" size={19} />
                ) : (
                  <ChevronDown className="shrink-0 text-[#A9D9E8]" size={19} />
                )}
              </button>

              {chartOpen && (
                <div className="border-t border-white/[0.08] p-3 sm:p-5">
                  {lifetimeData.length > 0 ? (
                    <div className="h-64 w-full min-w-0 sm:h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={lifetimeData}
                          margin={{
                            top: 10,
                            right: 12,
                            left: -15,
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
                            tick={{ fontSize: 10, fill: '#A0AAB7' }}
                            minTickGap={35}
                            tickLine={false}
                            axisLine={false}
                          />

                          <YAxis
                            stroke="#737B85"
                            tick={{ fontSize: 10, fill: '#A0AAB7' }}
                            tickFormatter={(value) => `${value}°`}
                            tickLine={false}
                            axisLine={false}
                          />

                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#101820',
                              border: '1px solid rgba(207,225,245,0.16)',
                              borderRadius: '12px',
                              color: '#F4F5F6',
                              fontSize: '12px',
                              backdropFilter: 'blur(18px)',
                            }}
                            formatter={(value) => [
                              `${Number(value).toFixed(2)}°C`,
                              'Temperature anomaly',
                            ]}
                            labelFormatter={(label) => `Year: ${label}`}
                          />

                          <Line
                            type="monotone"
                            dataKey="anomaly"
                            stroke="#A9D9E8"
                            strokeWidth={2.2}
                            dot={false}
                            activeDot={{ r: 5 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <p className="py-12 text-center text-sm text-[#A0AAB7]">
                      No annual observations are available for this period.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* AI explanation */}
            <button
              type="button"
              onClick={explainClimateJourney}
              disabled={!onExplain}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.13] disabled:opacity-40"
            >
              <Sparkles size={17} />
              <span>Explain my climate journey with AI</span>
              <ArrowUpRight size={16} />
            </button>

            {/* Source information */}
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="text-xs font-medium text-[#A9D9E8]">
                DATA SOURCE · NASA GISS GISTEMP V4
              </p>

              <p className="mt-2 text-xs leading-5 text-[#A0AAB7]">
                Annual global surface temperature anomalies relative
                to the 1951–1980 average. This is a historical dataset
                snapshot, not a live feed. Only available completed
                annual observations are displayed.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Space timeline */}
      <SpaceTimeline birthYear={studentProfile?.birthYear} />

      {/* Environmental timeline */}
      <EnvironmentalTimeline birthYear={studentProfile?.birthYear} />

      {/* Expandable AI Science Story */}
      <div className={`${glassCard} overflow-hidden`}>
        <button
          type="button"
          onClick={() => setStoryOpen((value) => !value)}
          aria-expanded={storyOpen}
          className={toggleButton}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#A9D9E8]">
              PERSONALIZED SCIENCE EXPERIENCE
            </p>

            <h2 className="mt-1 font-semibold text-white">
              AI Science Story
            </h2>

            <p className="mt-1 text-xs text-[#A0AAB7]">
              Discover your personal science journey
            </p>
          </div>

          {storyOpen ? (
            <ChevronUp className="shrink-0 text-[#A9D9E8]" size={19} />
          ) : (
            <ChevronDown className="shrink-0 text-[#A9D9E8]" size={19} />
          )}
        </button>

        {storyOpen && (
          <div className="border-t border-white/[0.08] p-3 sm:p-5">
            <AIScienceStory
              studentProfile={studentProfile}
              temperatureData={temperatureData}
              birthYearRecord={birthYearRecord}
              latestRecord={latestRecord}
              spaceMilestones={SPACE_MILESTONES}
              environmentalMilestones={ENVIRONMENTAL_MILESTONES}
            />
          </div>
        )}
      </div>

      {/* Expandable Future Climate Outlook */}
      <div className={`${glassCard} overflow-hidden`}>
        <button
          type="button"
          onClick={() => setFutureOpen((value) => !value)}
          aria-expanded={futureOpen}
          className={toggleButton}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#A9D9E8]">
              CLIMATE PROJECTIONS
            </p>

            <h2 className="mt-1 font-semibold text-white">
              Future Climate Outlook
            </h2>

            <p className="mt-1 text-xs text-[#A0AAB7]">
              Explore possible future climate scenarios
            </p>
          </div>

          {futureOpen ? (
            <ChevronUp className="shrink-0 text-[#A9D9E8]" size={19} />
          ) : (
            <ChevronDown className="shrink-0 text-[#A9D9E8]" size={19} />
          )}
        </button>

        {futureOpen && (
          <div className="border-t border-white/[0.08] p-3 sm:p-5">
            <FutureClimateOutlook
              studentProfile={studentProfile}
              onExplain={onExplain}
            />
          </div>
        )}
      </div>

    </section>
  )
}

export default MyLifetime
