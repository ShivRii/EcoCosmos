
import { useCallback, useEffect, useState } from 'react'
import {
  Orbit,
  Activity,
  ShieldAlert,
  RefreshCw,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { getLearningProfile } from '../utils/learningEngine'

function SpaceExplorer({ studentProfile, onExplain }) {
  const [asteroids, setAsteroids] = useState([])
  const [solarFlares, setSolarFlares] = useState([])
  const [loading, setLoading] = useState(true)
  const [asteroidError, setAsteroidError] = useState('')
  const [solarError, setSolarError] = useState('')

  const classLevel = studentProfile?.classLevel || '9'
  const learningProfile = getLearningProfile(classLevel)

  const spaceLearning = {
    5: {
      title: 'A Journey Through Our Solar System',
      description:
        'Asteroids are rocky objects that travel around the Sun. Solar flares are powerful bursts of energy from the Sun.',
      focus:
        'Discover what asteroids and the Sun can teach us about space.',
    },
    9: {
      title: 'Understanding Near-Earth Objects',
      description:
        'Asteroids follow orbital paths around the Sun. Solar flares release energy that can affect Earth’s space environment.',
      focus:
        'Understand asteroid orbits, close approaches and solar activity.',
    },
    11: {
      title: 'Orbital Mechanics and Solar Physics',
      description:
        'Study near-Earth object trajectories, orbital parameters and solar flare classifications through scientific observations.',
      focus:
        'Analyse orbital distances, relative velocities and solar event classifications.',
    },
  }

  const currentLearning =
    spaceLearning[classLevel] || spaceLearning[9]

  const loadSpaceData = useCallback(async () => {
    setLoading(true)
    setAsteroidError('')
    setSolarError('')

    const now = new Date()
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-')

    try {
      const response = await fetch(
        `/api/space-data?date=${today}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to load NASA data.'
        )
      }

      setAsteroids(
        Array.isArray(data.asteroids) ? data.asteroids : []
      )

      setSolarFlares(
        Array.isArray(data.solarFlares)
          ? data.solarFlares
          : []
      )

      setAsteroidError(data.asteroidError || '')
      setSolarError(data.solarError || '')
    } catch (err) {
      setAsteroids([])
      setSolarFlares([])
      setAsteroidError(
        err.message || 'Unable to load asteroid observations.'
      )
      setSolarError(
        err.message || 'Unable to load solar observations.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

 
useEffect(() => {
  let active = true

  async function initialLoad() {
    const now = new Date()
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-')

    try {
      const response = await fetch(
        `/api/space-data?date=${today}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to load NASA data.'
        )
      }

      if (active) {
        setAsteroids(
          Array.isArray(data.asteroids) ? data.asteroids : []
        )
        setSolarFlares(
          Array.isArray(data.solarFlares)
            ? data.solarFlares
            : []
        )
        setAsteroidError(data.asteroidError || '')
        setSolarError(data.solarError || '')
      }
    } catch (err) {
      if (active) {
        setAsteroids([])
        setSolarFlares([])
        setAsteroidError(err.message)
        setSolarError(err.message)
      }
    } finally {
      if (active) {
        setLoading(false)
      }
    }
  }

  initialLoad()

  return () => {
    active = false
  }
}, [])


  function explainAsteroidData() {
    if (!asteroids.length || !onExplain) return

    const observations = asteroids.map((asteroid) => {
      const approach = asteroid.close_approach_data?.[0]
      const diameter = asteroid.estimated_diameter?.meters

      return {
        name: asteroid.name ?? null,
        nasa_neo_id: asteroid.id ?? null,
        absolute_magnitude_h:
          asteroid.absolute_magnitude_h ?? null,
        diameter_min_m:
          diameter?.estimated_diameter_min ?? null,
        diameter_max_m:
          diameter?.estimated_diameter_max ?? null,
        miss_distance_km:
          approach?.miss_distance?.kilometers ?? null,
        relative_velocity_kmh:
          approach?.relative_velocity?.kilometers_per_hour ?? null,
        close_approach_date:
          approach?.close_approach_date ?? null,
        potentially_hazardous:
          asteroid.is_potentially_hazardous_asteroid ?? null,
      }
    })

    onExplain(`
DATASET: NASA Near Earth Object Web Service (NeoWs)
DATA TYPE: Near-Earth asteroid observations

OBSERVATIONS:
${JSON.stringify(observations, null, 2)}

INSTRUCTIONS:
Explain these actual asteroid observations at the student's class level.

Interpret diameter, absolute magnitude, miss distance,
relative velocity and NASA's potentially hazardous flag.

Use the supplied values and units.
Treat the NASA potentially hazardous flag as the supplied
classification when it is available.

If the flag or another value is null, say it is unavailable.
Do not independently classify an asteroid without the
necessary orbital and magnitude information.

Never substitute miss distance for MOID.
Do not imply that potentially hazardous means an impact is predicted.
Do not invent missing values.
` )
  }

  function explainSolarData() {
    if (!solarFlares.length || !onExplain) return

    const observations = solarFlares.map((flare) => ({
      classification: flare.classType ?? null,
      begin_time: flare.beginTime ?? null,
      peak_time: flare.peakTime ?? null,
      nasa_report: flare.link ?? null,
    }))

    onExplain(`
DATASET: NASA DONKI
DATA TYPE: Solar flare observations

OBSERVATIONS:
${JSON.stringify(observations, null, 2)}

INSTRUCTIONS:
Explain these actual solar flare observations at the student's class level.
Explain flare classifications and their scientific significance.
Use the supplied observations only.
Distinguish start time from peak time.
Do not invent missing values, dates or solar events.
Do not claim a flare necessarily causes a geomagnetic storm.
`)
  }

  const hazardousCount = asteroids.filter(
    (asteroid) =>
      asteroid.is_potentially_hazardous_asteroid === true
  ).length

  return (
    <div className="space-y-8">
      <section>
        <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
          SPACE SCIENCE
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">
              Space Explorer
            </h1>
            <p className="mt-2 text-sm text-[#858D97]">
              Explore near-Earth asteroids and solar activity using NASA observations.
            </p>
          </div>

          <button
            type="button"
            onClick={loadSpaceData}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/[0.1] px-4 py-2 text-xs text-[#A9D9E8] hover:bg-white/[0.05] disabled:opacity-50"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </section>

      {/* Class-Adaptive Space Learning */}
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
          {currentLearning.title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#858D97]">
          {currentLearning.description}
        </p>

        <p className="mt-4 text-xs text-[#A9D9E8]">
          Learning focus: {currentLearning.focus}
        </p>
      </section>

      {/* Space Data Summary */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111419] p-5">
          <Orbit className="text-[#A9D9E8]" size={20} />
          <p className="mt-4 text-2xl font-semibold">
            {loading ? '—' : asteroids.length}
          </p>
          <p className="mt-1 text-xs text-[#858D97]">
            Near-Earth asteroids listed today
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#111419] p-5">
          <ShieldAlert className="text-[#A9D9E8]" size={20} />
          <p className="mt-4 text-2xl font-semibold">
            {loading ? '—' : hazardousCount}
          </p>
          <p className="mt-1 text-xs text-[#858D97]">
            Classified as potentially hazardous
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#111419] p-5">
          <Activity className="text-[#A9D9E8]" size={20} />
          <p className="mt-4 text-2xl font-semibold">
            {loading ? '—' : solarFlares.length}
          </p>
          <p className="mt-1 text-xs text-[#858D97]">
            Solar flares reported today
          </p>
        </div>
      </section>

      {/* Near-Earth Asteroids */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            Near-Earth Asteroids
          </h2>
          <p className="mt-1 text-xs text-[#858D97]">
            NASA Near Earth Object Web Service
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-[#858D97]">
            Loading asteroid observations...
          </p>
        ) : asteroidError ? (
          <p className="text-sm text-red-400">
            {asteroidError}
          </p>
        ) : asteroids.length === 0 ? (
          <p className="text-sm text-[#858D97]">
            No asteroid records were returned for this date.
          </p>
        ) : (
          <>
            <div className="space-y-3">
              {asteroids.map((asteroid) => {
                const approach =
                  asteroid.close_approach_data?.[0]

                const diameter =
                  asteroid.estimated_diameter?.meters

                return (
                  <div
                    key={asteroid.id}
                    className="rounded-xl border border-white/[0.07] bg-[#15191F] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium">
                          {asteroid.name}
                        </h3>

                        <p className="mt-1 text-xs text-[#858D97]">
                          Estimated diameter:{' '}
                          {diameter
                            ? `${diameter.estimated_diameter_min.toFixed(1)}–${diameter.estimated_diameter_max.toFixed(1)} m`
                            : 'Unavailable'}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[10px] ${
                          asteroid.is_potentially_hazardous_asteroid
                            ? 'bg-red-400/10 text-red-300'
                            : 'bg-white/[0.06] text-[#A9D9E8]'
                        }`}
                      >
                        {asteroid.is_potentially_hazardous_asteroid
                          ? 'Potentially hazardous'
                          : 'Not classified as hazardous'}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
                      <div>
                        <p className="text-[#737B85]">
                          Miss distance
                        </p>
                        <p className="mt-1 text-white">
                          {approach?.miss_distance?.kilometers != null
                            ? `${Number(
                                approach.miss_distance.kilometers
                              ).toLocaleString('en-US', {
                                maximumFractionDigits: 0,
                              })} km`
                            : 'Unavailable'}
                        </p>
                      </div>

                      <div>
                        <p className="text-[#737B85]">
                          Relative velocity
                        </p>
                        <p className="mt-1 text-white">
                          {approach?.relative_velocity?.kilometers_per_hour != null
                            ? `${Number(
                                approach.relative_velocity.kilometers_per_hour
                              ).toLocaleString('en-US', {
                                maximumFractionDigits: 0,
                              })} km/h`
                            : 'Unavailable'}
                        </p>
                      </div>

                      <div>
                        <p className="text-[#737B85]">
                          Close approach
                        </p>
                        <p className="mt-1 text-white">
                          {approach?.close_approach_date || 'Unavailable'}
                        </p>
                      </div>
                    </div>

                    <a
                      href={asteroid.nasa_jpl_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs text-[#A9D9E8] hover:text-white"
                    >
                      NASA JPL details
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={explainAsteroidData}
              disabled={!onExplain}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.13] disabled:opacity-50"
            >
              <Sparkles size={15} />
              Explain asteroid observations with AI
            </button>
          </>
        )}
      </section>

      {/* Solar Activity */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5">
        <h2 className="text-lg font-semibold">
          Solar Activity
        </h2>

        <p className="mt-1 text-xs text-[#858D97]">
          Solar flare reports from NASA DONKI
        </p>

        {loading ? (
          <p className="mt-5 text-sm text-[#858D97]">
            Loading solar observations...
          </p>
        ) : solarError ? (
          <p className="mt-5 text-sm text-red-400">
            {solarError}
          </p>
        ) : solarFlares.length === 0 ? (
          <p className="mt-5 text-sm text-[#858D97]">
            No solar flare reports returned for this date.
          </p>
        ) : (
          <>
            <div className="mt-5 space-y-3">
              {solarFlares.map((flare, index) => (
                <div
                  key={flare.flrID || index}
                  className="rounded-xl border border-white/[0.07] bg-[#15191F] p-4"
                >
                  <p className="text-sm font-medium">
                    Solar flare — {flare.classType || 'Class unavailable'}
                  </p>

                  <p className="mt-2 text-xs text-[#858D97]">
                    Start: {flare.beginTime || 'Unavailable'}
                  </p>

                  <p className="mt-1 text-xs text-[#858D97]">
                    Peak: {flare.peakTime || 'Unavailable'}
                  </p>

                  {flare.link && (
                    <a
                      href={flare.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-xs text-[#A9D9E8]"
                    >
                      View NASA report
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={explainSolarData}
              disabled={!onExplain}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.13] disabled:opacity-50"
            >
              <Sparkles size={15} />
              Explain solar activity with AI
            </button>
          </>
        )}
      </section>

      <p className="text-[10px] leading-5 text-[#737B85]">
        Sources: NASA NeoWs and NASA DONKI. Data availability depends on
        NASA API access. Potentially hazardous classification does not
        mean an asteroid is predicted to hit Earth.
      </p>
    </div>
  )
}

export default SpaceExplorer
