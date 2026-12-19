import { getLearningProfile } from '../utils/learningEngine'
import { useEffect, useState } from 'react'
import EarthScene from '../components/dashboard/EarthScene'
import {
  Activity,
  Thermometer,
  Orbit,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import {
  fetchAirQuality,
  DEFAULT_LOCATION,
} from '../services/api/airQuality'
import { fetchGlobalTemperature } from '../services/api/globalTemperature'

const dataModules = [
  {
    title: 'Air Quality',
    subtitle: 'Explore atmospheric conditions',
    icon: Activity,
    page: 'Earth Explorer',
  },
  {
    title: 'Global Temperature',
    subtitle: 'Explore NASA climate records',
    icon: Thermometer,
    page: 'Earth Explorer',
  },
  {
    title: 'Space Intelligence',
    subtitle: 'Discover space observations',
    icon: Orbit,
    page: 'Space Explorer',
  },
]

function getAQICategory(value) {
  if (value <= 50) return 'Good'
  if (value <= 100) return 'Moderate'
  if (value <= 150) return 'Unhealthy for Sensitive Groups'
  if (value <= 200) return 'Unhealthy'
  if (value <= 300) return 'Very Unhealthy'
  return 'Hazardous'
}

function Dashboard({ onNavigate, studentProfile }) {
  const classLevel = studentProfile?.classLevel || '9'
  const learningProfile = getLearningProfile(classLevel)

  const learningInsights = {
    5: {
      title: 'Why is Earth getting warmer?',
      description:
        'Earth is like a blanket-wrapped planet. Some gases trap heat and make it warmer.',
      activity: 'Discover how our atmosphere works.',
    },
    9: {
      title: 'Understanding the greenhouse effect',
      description:
        'Greenhouse gases absorb and re-emit infrared radiation, influencing Earth’s energy balance.',
      activity: 'Explore the relationship between greenhouse gases and temperature.',
    },
    11: {
      title: 'Earth’s energy balance',
      description:
        'Climate change involves changes in radiative forcing, energy absorption and outgoing longwave radiation.',
      activity: 'Investigate temperature anomalies and climate trends.',
    },
  }

  const currentInsight = learningInsights[classLevel] || learningInsights[9]
  const [aqi, setAqi] = useState(null)
  const [aqiLoading, setAqiLoading] = useState(true)
  const [aqiError, setAqiError] = useState('')

  const [temperature, setTemperature] = useState(null)
  const [temperatureLoading, setTemperatureLoading] = useState(true)
  const [temperatureError, setTemperatureError] = useState('')

  useEffect(() => {
    async function loadAQI() {
      try {
        setAqiLoading(true)
        setAqiError('')

        const data = await fetchAirQuality({
          latitude: DEFAULT_LOCATION.latitude,
          longitude: DEFAULT_LOCATION.longitude,
        })

        const value = data.current?.us_aqi

        if (!Number.isFinite(value)) {
          throw new Error('US AQI data is unavailable.')
        }

        setAqi({
          value,
          category: getAQICategory(value),
          time: data.current.time,
        })
      } catch (error) {
        setAqiError(error.message || 'Unable to load air quality data.')
      } finally {
        setAqiLoading(false)
      }
    }

    loadAQI()
  }, [])

  useEffect(() => {
    async function loadTemperature() {
      try {
        setTemperatureLoading(true)
        setTemperatureError('')

        const records = await fetchGlobalTemperature()
        const latest = records[records.length - 1]

        if (!latest) {
          throw new Error('Temperature data is unavailable.')
        }

        setTemperature(latest)
      } catch (error) {
        setTemperatureError(
          error.message || 'Unable to load temperature data.'
        )
      } finally {
        setTemperatureLoading(false)
      }
    }

    loadTemperature()
  }, [])

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-[10px] font-medium tracking-[0.2em] text-[#A9D9E8]">
          WELCOME TO ECOCOSMOS
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
          {studentProfile?.name
  ? `Welcome, ${studentProfile.name}.`
  : 'Explore Our Universe.'}
        </h1>

        <p className="mt-2 text-sm text-[#858D97]">
          Explore Earth. Discover Space. Understand Science.
        </p>
      </section>

            {/* Welcome */}
      <section>
        {/* Existing welcome content stays here */}
      </section>

      {/* Class-Adaptive Learning */}
<section className="rounded-2xl border border-white/[0.08] bg-[#111419] p-5">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
      YOUR LEARNING TRACK · CLASS {classLevel}
    </p>

    <span className="rounded-full border border-white/[0.08] px-3 py-1 text-[10px] text-[#A9D9E8]">
      {learningProfile.level}
    </span>
  </div>

  <h2 className="mt-4 text-lg font-semibold">
    {currentInsight.title}
  </h2>

  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#858D97]">
    {currentInsight.description}
  </p>

  <p className="mt-4 text-xs text-[#A9D9E8]">
    {currentInsight.activity}
  </p>
</section>

      {/* PASTE CLASS-ADAPTIVE LEARNING SECTION HERE */}

      {/* Main Dashboard */}
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]"></div>

      {/* Main Dashboard */}
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Main Content */}
        <div className="min-w-0 space-y-6">
          <section>
            <div className="mb-4">
              <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
                EARTH IN FOCUS
              </p>
              <h2 className="mt-2 text-lg font-semibold">
                Earth — Our Living Planet
              </h2>
            </div>

            <EarthScene />
          </section>

          {/* Data Modules */}
          <section>
            <div className="mb-4">
              <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
                SCIENTIFIC EXPLORATION
              </p>
              <h2 className="mt-2 text-lg font-semibold">
                Explore Data
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {dataModules.map((module) => {
                const Icon = module.icon

                return (
                  <div
                    key={module.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#111419] p-5 transition-colors hover:border-[#A9D9E8]/25"
                  >
                    <Icon size={19} className="text-[#A9D9E8]" />

                    <button
                      onClick={() =>
                        onNavigate(
                          module.page,
                          module.title === 'Air Quality'
                            ? 'aqi'
                            : module.title === 'Global Temperature'
                              ? 'temperature'
                              : undefined
                        )
                      }
                      className="mt-4 flex items-center gap-1 text-[10px] text-[#A9D9E8] hover:text-white"
                    >
                      Explore
                      <ArrowUpRight size={13} />
                    </button>

                    <p className="mt-2 text-xs leading-5 text-[#858D97]">
                      {module.subtitle}
                    </p>

                    {/* AQI Data */}
                    {module.title === 'Air Quality' && (
                      <div className="mt-4 border-t border-white/[0.07] pt-3">
                        {aqiLoading ? (
                          <p className="text-xs text-[#858D97]">
                            Loading live data...
                          </p>
                        ) : aqiError ? (
                          <p className="text-xs text-red-400">
                            {aqiError}
                          </p>
                        ) : (
                          <>
                            <p className="text-2xl font-semibold">
                              {aqi.value}
                              <span className="ml-2 text-xs font-normal text-[#858D97]">
                                US AQI
                              </span>
                            </p>

                            <p className="mt-1 text-xs text-[#A9D9E8]">
                              {aqi.category}
                            </p>

                            <p className="mt-2 text-[10px] text-[#858D97]">
                              {DEFAULT_LOCATION.name}, {DEFAULT_LOCATION.country}
                            </p>

                            <p className="mt-1 text-[10px] text-[#858D97]">
                              Updated: {aqi.time}
                            </p>
                          </>
                        )}
                      </div>
                    )}

                    {/* NASA Temperature Data */}
                    {module.title === 'Global Temperature' && (
                      <div className="mt-4 border-t border-white/[0.07] pt-3">
                        {temperatureLoading ? (
                          <p className="text-xs text-[#858D97]">
                            Loading NASA data...
                          </p>
                        ) : temperatureError ? (
                          <p className="text-xs text-red-400">
                            {temperatureError}
                          </p>
                        ) : temperature ? (
                          <>
                            <p className="text-2xl font-semibold">
                              {temperature.anomaly > 0 ? '+' : ''}
                              {temperature.anomaly.toFixed(2)}°C
                            </p>

                            <p className="mt-1 text-xs text-[#A9D9E8]">
                              Global temperature anomaly
                            </p>

                            <p className="mt-2 text-[10px] text-[#858D97]">
                              Year: {temperature.year}
                            </p>

                            <p className="mt-1 text-[10px] text-[#858D97]">
                              Baseline: 1951–1980
                            </p>
                          </>
                        ) : null}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <p className="mt-3 text-[10px] leading-5 text-[#858D97]">
              Air quality: Open-Meteo model-based estimate.
              US AQI scale; not a direct ground-station measurement.
            </p>
          </section>
        </div>

        {/* AI Assistant Panel */}
        <aside className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5">
          <div className="flex items-center gap-2 text-[#A9D9E8]">
            <Sparkles size={17} />
            <span className="text-[10px] font-semibold tracking-[0.15em]">
              AI SCIENCE ASSISTANT
            </span>
          </div>

          <h2 className="mt-5 text-lg font-semibold">
            Curious about science?
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#858D97]">
            Ask questions about Earth's climate, the atmosphere,
            space and scientific discoveries.
          </p>

          <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#191D23] p-4">
            <p className="text-xs text-[#A9D9E8]">
              AI integration pending
            </p>

            <p className="mt-2 text-xs leading-5 text-[#858D97]">
              The science assistant will be available after
              its AI service is configured.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Dashboard
