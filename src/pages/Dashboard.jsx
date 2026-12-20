
import {
  getLearningProfile,
  buildLearningContext,
} from '../utils/learningEngine'
import { getTopicPerformance } from '../utils/quizHistory'
import { generateLearningPlan } from '../services/api/learningPlan'
import { useEffect, useMemo, useState } from 'react'
import AIChat from '../components/ai/AIChat'
import NasaEarthView from '../components/dashboard/NasaEarthView'
import {
  Activity,
  Thermometer,
  Orbit,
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

const LEARNING_TOPICS = [
  'Earth Science',
  'Climate Science',
  'Atmospheric Science',
  'Environmental Science',
  'Astronomy',
  'Space Science',
  'Orbital Mechanics',
  'Solar Physics',
]

const learningPlanRequests = new Map()

function getTodayKey() {
  const date = new Date()

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function createFallbackPlan(classLevel, insight, performance) {
  const defaults = {
    5: ['Earth Science', 'Climate Science', 'Astronomy'],
    9: ['Climate Science', 'Atmospheric Science', 'Solar Physics'],
    11: ['Atmospheric Science', 'Orbital Mechanics', 'Solar Physics'],
  }

  const validPerformance = performance.filter((item) =>
    LEARNING_TOPICS.includes(item.topic)
  )

  const prioritised = [
    ...validPerformance.filter((item) => item.accuracy < 80),
    ...validPerformance.filter((item) => item.accuracy >= 80),
    ...(defaults[classLevel] || defaults[9]).map((topic) => ({ topic })),
  ]

  const uniqueTopics = [
    ...new Map(
      prioritised.map((item) => [item.topic, item])
    ).values(),
  ].slice(0, 3)

  return {
    discovery: {
      title: insight.title,
      description: insight.description,
      topic: 'Climate Science',
    },
    recommendations: uniqueTopics.map((item) => ({
      topic: item.topic,
      reason: Number.isFinite(item.accuracy)
        ? `Your quiz accuracy is ${item.accuracy}% across ${item.attempted} attempts.`
        : 'Explore this topic to build your scientific understanding.',
    })),
    activity: {
      title: 'Explore and observe',
      instructions: insight.activity,
    },
  }
}

async function requestLearningPlan(cacheKey, payload) {
  if (!learningPlanRequests.has(cacheKey)) {
    const request = generateLearningPlan(payload)
      .then((result) => {
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({
              signature: payload.signature,
              plan: result.plan,
            })
          )
        } catch {
          // The plan remains usable if browser storage is unavailable.
        }

        return result.plan
      })
      .finally(() => {
        learningPlanRequests.delete(cacheKey)
      })

    learningPlanRequests.set(cacheKey, request)
  }

  return learningPlanRequests.get(cacheKey)
}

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
    activity:
      'Explore the relationship between greenhouse gases and temperature.',
  },
  11: {
    title: 'Earth’s energy balance',
    description:
      'Climate change involves changes in radiative forcing, energy absorption and outgoing longwave radiation.',
    activity: 'Investigate temperature anomalies and climate trends.',
  },
}

function Dashboard({ onNavigate, studentProfile }) {
  const classLevel = studentProfile?.classLevel || '9'
  const learningProfile = getLearningProfile(classLevel)

  const topicPerformance = useMemo(
    () =>
      getTopicPerformance(classLevel).filter((item) =>
        LEARNING_TOPICS.includes(item.topic)
      ),
    [classLevel]
  )

  const currentInsight =
    learningInsights[classLevel] || learningInsights[9]

  const [aqi, setAqi] = useState(null)
  const [aqiLoading, setAqiLoading] = useState(true)
  const [aqiError, setAqiError] = useState('')

  const [temperature, setTemperature] = useState(null)
  const [temperatureLoading, setTemperatureLoading] = useState(true)
  const [temperatureError, setTemperatureError] = useState('')

  const [learningPlan, setLearningPlan] = useState(null)
  const [learningPlanLoading, setLearningPlanLoading] = useState(true)
  const [learningPlanError, setLearningPlanError] = useState('')

  const displayPlan =
    learningPlan ||
    createFallbackPlan(classLevel, currentInsight, topicPerformance)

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
        setAqiError(
          error.message || 'Unable to load air quality data.'
        )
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

  useEffect(() => {
    if (aqiLoading || temperatureLoading) return

    let active = true

    async function loadLearningPlan() {
      setLearningPlanLoading(true)
      setLearningPlanError('')

      const context = buildLearningContext({
        classLevel,
        topicPerformance,
        aqi,
        temperature,
      })

      const date = getTodayKey()
      const cacheKey = `ecocosmos_learning_plan_${date}_${classLevel}`

      const signature = JSON.stringify({
        date,
        classLevel,
        topicPerformance,
        aqi: aqi ? { value: aqi.value, time: aqi.time } : null,
        temperature: temperature
          ? { year: temperature.year, anomaly: temperature.anomaly }
          : null,
      })

      try {
        const cached = localStorage.getItem(cacheKey)

        if (cached) {
          const parsed = JSON.parse(cached)

          if (parsed.signature === signature && parsed.plan) {
            if (active) {
              setLearningPlan(parsed.plan)
              setLearningPlanLoading(false)
            }
            return
          }
        }
      } catch {
        // Continue with AI generation if cached data is unavailable.
      }

      try {
        const plan = await requestLearningPlan(cacheKey, {
          classLevel,
          context,
          signature,
        })

        if (active) setLearningPlan(plan)
      } catch (error) {
        if (active) {
          setLearningPlanError(
            error.message || 'Unable to generate your learning plan.'
          )
        }
      } finally {
        if (active) setLearningPlanLoading(false)
      }
    }

    loadLearningPlan()

    return () => {
      active = false
    }
  }, [
    classLevel,
    topicPerformance,
    aqi,
    temperature,
    aqiLoading,
    temperatureLoading,
    currentInsight,
  ])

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

      {/* Personalised Daily Learning Plan */}
      <section className="cosmos-glass cosmos-glass-hover rounded-2xl p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-medium tracking-[0.15em] text-[#A9D9E8]">
              YOUR LEARNING TRACK · CLASS {classLevel}
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Your Daily Science Journey
            </h2>
          </div>

          <span className="rounded-full border border-white/[0.10] bg-white/[0.03] px-3 py-1 text-[10px] text-[#A9D9E8]">
            {learningProfile.level}
          </span>
        </div>

        {/* Daily Discovery */}
        <div className="mt-6 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.055] p-4 transition-colors hover:border-[#A9D9E8]/30">
          <p className="text-[10px] font-medium tracking-[0.18em] text-[#A9D9E8]">
            DAILY DISCOVERY
          </p>

          <h3 className="mt-3 text-lg font-semibold">
            {displayPlan.discovery.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#A5ADB7]">
            {displayPlan.discovery.description}
          </p>

          <p className="mt-3 text-[10px] text-[#858D97]">
            {displayPlan.discovery.topic}
          </p>
        </div>

        {/* Recommended Topics */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">
              Recommended for You
            </h3>

            {learningPlanLoading && (
              <span className="text-[10px] text-[#858D97]">
                Preparing your plan...
              </span>
            )}
          </div>

          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {displayPlan.recommendations.map((item, index) => (
              <div
                key={item.topic}
                className="cosmos-glass cosmos-glass-hover rounded-xl p-4"
              >
                <p className="text-[10px] font-medium text-[#A9D9E8]">
                  TOPIC 0{index + 1}
                </p>

                <h4 className="mt-2 text-sm font-medium">
                  {item.topic}
                </h4>

                <p className="mt-2 text-xs leading-5 text-[#858D97]">
                  {item.reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Activity */}
        <div className="mt-5 border-t border-white/[0.08] pt-4">
          <p className="text-[10px] font-medium tracking-[0.18em] text-[#A9D9E8]">
            TRY THIS ACTIVITY
          </p>

          <h3 className="mt-2 text-sm font-semibold">
            {displayPlan.activity.title}
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#858D97]">
            {displayPlan.activity.instructions}
          </p>
        </div>

        {learningPlanError && (
          <p className="mt-4 text-[10px] text-[#858D97]">
            AI plan unavailable. Showing your class-adaptive learning suggestions.
          </p>
        )}
      </section>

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

            <NasaEarthView />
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
                    className="cosmos-glass cosmos-glass-hover rounded-2xl p-5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.07]">
                      <Icon size={19} className="text-[#A9D9E8]" />
                    </div>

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
                      className="mt-4 flex items-center gap-1 text-xs font-medium text-[#A9D9E8] hover:text-white"
                    >
                      Explore
                      <ArrowUpRight size={14} />
                    </button>

                    <p className="mt-2 text-xs leading-5 text-[#858D97]">
                      {module.subtitle}
                    </p>

                    {/* AQI Data */}
                    {module.title === 'Air Quality' && (
                      <div className="mt-4 border-t border-white/[0.08] pt-3">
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
                      <div className="mt-4 border-t border-white/[0.08] pt-3">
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
        <AIChat
          studentProfile={studentProfile}
          compact
          onExpand={() => onNavigate('AI Science Explainer')}
        />
      </div>
    </div>
  )
}

export default Dashboard
