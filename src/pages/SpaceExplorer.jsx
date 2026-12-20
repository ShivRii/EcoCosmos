
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Orbit,
  Activity,
  ShieldAlert,
  RefreshCw,
  ExternalLink,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Sun,
} from 'lucide-react'
import { getLearningProfile } from '../utils/learningEngine'

const glassCard =
  'cosmos-glass cosmos-glass-hover rounded-2xl'

const glassInnerCard =
  'cosmos-glass cosmos-glass-hover rounded-xl'

const iconStyle = 'text-[#A9D9E8] shrink-0'

function SpaceExplorer({ studentProfile, onExplain }) {
  const asteroidRef = useRef(null)
  const solarRef = useRef(null)

  const [asteroids, setAsteroids] = useState([])
  const [solarFlares, setSolarFlares] = useState([])
  const [loading, setLoading] = useState(true)
  const [asteroidError, setAsteroidError] = useState('')
  const [solarError, setSolarError] = useState('')
  const [expandedSection, setExpandedSection] = useState(null)

  function scrollToSection(section) {
    const target =
      section === 'asteroids'
        ? asteroidRef.current
        : solarRef.current

    target?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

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
      const response = await fetch(`/api/space-data?date=${today}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to load NASA data.')
      }

      setAsteroids(
        Array.isArray(data.asteroids) ? data.asteroids : []
      )

      setSolarFlares(
        Array.isArray(data.solarFlares) ? data.solarFlares : []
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

  // Initial data load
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
        const response = await fetch(`/api/space-data?date=${today}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Unable to load NASA data.')
        }

        if (active) {
          setAsteroids(
            Array.isArray(data.asteroids) ? data.asteroids : []
          )
          setSolarFlares(
            Array.isArray(data.solarFlares) ? data.solarFlares : []
          )
          setAsteroidError(data.asteroidError || '')
          setSolarError(data.solarError || '')
        }
      } catch (err) {
        if (active) {
          setAsteroids([])
          setSolarFlares([])
          setAsteroidError(
            err.message || 'Unable to load asteroid observations.'
          )
          setSolarError(
            err.message || 'Unable to load solar observations.'
          )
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

  function toggleSection(section) {
    setExpandedSection((current) =>
      current === section ? null : section
    )
  }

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
`)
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

  function formatNumber(value) {
    if (value == null || !Number.isFinite(Number(value))) {
      return 'Unavailable'
    }

    return Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 0,
    })
  }

  function renderAsteroid(asteroid) {
    const approach = asteroid.close_approach_data?.[0]
    const diameter = asteroid.estimated_diameter?.meters

    return (
      <article
        key={asteroid.id}
        className={`${glassInnerCard} p-4`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white">
              {asteroid.name || 'Unnamed asteroid'}
            </h3>

            <p className="mt-2 text-sm text-[#B2BDCA]">
              Estimated diameter:{' '}
              {diameter
                ? `${diameter.estimated_diameter_min.toFixed(1)}–${diameter.estimated_diameter_max.toFixed(1)} m`
                : 'Unavailable'}
            </p>
          </div>

          <span
            className={`rounded-full border px-3 py-1.5 text-xs ${
              asteroid.is_potentially_hazardous_asteroid
                ? 'border-red-400/20 bg-red-400/10 text-red-300'
                : 'border-white/10 bg-white/[0.04] text-[#B9DCE8]'
            }`}
          >
            {asteroid.is_potentially_hazardous_asteroid
              ? 'Potentially hazardous'
              : 'Not classified as hazardous'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#A0AAB7]">
              Miss distance
            </p>
            <p className="mt-1.5 text-sm font-medium text-white">
              {approach?.miss_distance?.kilometers != null
                ? `${formatNumber(approach.miss_distance.kilometers)} km`
                : 'Unavailable'}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A0AAB7]">
              Relative velocity
            </p>
            <p className="mt-1.5 text-sm font-medium text-white">
              {approach?.relative_velocity?.kilometers_per_hour != null
                ? `${formatNumber(approach.relative_velocity.kilometers_per_hour)} km/h`
                : 'Unavailable'}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A0AAB7]">
              Close approach
            </p>
            <p className="mt-1.5 text-sm font-medium text-white">
              {approach?.close_approach_date || 'Unavailable'}
            </p>
          </div>
        </div>

        {asteroid.nasa_jpl_url && (
          <a
            href={asteroid.nasa_jpl_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#A9D9E8] hover:text-white"
          >
            NASA JPL details
            <ExternalLink size={14} />
          </a>
        )}
      </article>
    )
  }

  function renderSolarFlare(flare, index) {
    return (
      <article
        key={flare.flrID || index}
        className={`${glassInnerCard} p-4`}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-base font-semibold text-white">
            Solar flare · {flare.classType || 'Class unavailable'}
          </p>
          <Sun size={20} className={iconStyle} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-[#A0AAB7]">Start time</p>
            <p className="mt-1.5 text-sm text-white">
              {flare.beginTime || 'Unavailable'}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A0AAB7]">Peak time</p>
            <p className="mt-1.5 text-sm text-white">
              {flare.peakTime || 'Unavailable'}
            </p>
          </div>
        </div>

        {flare.link && (
          <a
            href={flare.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#A9D9E8] hover:text-white"
          >
            View NASA report
            <ExternalLink size={14} />
          </a>
        )}
      </article>
    )
  }

  return (
    <div className="space-y-6">
      {/* Space Explorer Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-white/[0.10] bg-[#101521] p-6 shadow-[0_20px_65px_rgba(0,0,0,0.25)] md:p-9">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(105,130,190,0.23),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(70,91,145,0.16),transparent_45%),linear-gradient(120deg,#101521,#0B101B_65%,#151A2A)]" />

        <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full border border-[#A9D9E8]/15 bg-[radial-gradient(circle_at_35%_35%,rgba(169,217,232,0.16),rgba(76,100,160,0.08)_48%,transparent_72%)] shadow-[0_0_100px_rgba(120,150,220,0.12)]" />

        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.24em] text-[#A9D9E8]">
              <Orbit size={16} />
              SPACE SCIENCE DIVISION
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Space Explorer
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#C1CBD7] md:text-base">
              Journey beyond Earth. Explore near-Earth asteroids,
              discover solar activity and understand the science
              shaping our cosmic neighbourhood.
            </p>
          </div>

          <button
            type="button"
            onClick={loadSpaceData}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-medium text-[#C9EAF2] transition hover:border-[#A9D9E8]/35 hover:bg-white/[0.10] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh data
          </button>
        </div>

        <div className="relative mt-8 flex flex-wrap gap-3 border-t border-white/[0.10] pt-6">
          <button
            type="button"
            onClick={() => scrollToSection('asteroids')}
            className="flex items-center gap-2 rounded-xl border border-[#A9D9E8]/25 bg-[#A9D9E8]/10 px-4 py-3 text-xs font-medium text-[#D5F0F5] transition hover:bg-[#A9D9E8]/20"
          >
            <Orbit size={16} />
            Explore asteroids
            <ChevronDown size={14} />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('solar')}
            className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.045] px-4 py-3 text-xs font-medium text-[#D5DDE8] transition hover:bg-white/[0.09]"
          >
            <Sun size={16} />
            Solar activity
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="relative mt-7 grid grid-cols-2 gap-4 border-t border-white/[0.10] pt-5 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <Orbit size={15} />
              <span className="text-[9px] tracking-[0.15em]">ASTEROIDS</span>
            </div>
            <p className="mt-2 text-xs text-[#BEC8D4]">
              Near-Earth object observations
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <Sun size={15} />
              <span className="text-[9px] tracking-[0.15em]">SOLAR SCIENCE</span>
            </div>
            <p className="mt-2 text-xs text-[#BEC8D4]">
              Solar flare observations
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <Activity size={15} />
              <span className="text-[9px] tracking-[0.15em]">NASA DATA</span>
            </div>
            <p className="mt-2 text-xs text-[#BEC8D4]">
              Science-backed exploration
            </p>
          </div>
        </div>
      </section>

      {/* Class-adaptive learning */}
      <section className={`${glassCard} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium tracking-[0.15em] text-[#A9D9E8]">
            YOUR LEARNING TRACK · CLASS {classLevel}
          </p>

          <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#B9DCE8]">
            {learningProfile.level}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-semibold text-white">
          {currentLearning.title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#B2BDCA]">
          {currentLearning.description}
        </p>

        <p className="mt-4 text-sm leading-6 text-[#A9D9E8]">
          <span className="font-semibold">Learning focus:</span>{' '}
          {currentLearning.focus}
        </p>
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={`${glassCard} p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#B2BDCA]">
              Near-Earth asteroids
            </p>
            <Orbit size={22} className={iconStyle} />
          </div>

          <p className="mt-4 text-3xl font-semibold tabular-nums text-white">
            {loading ? '—' : asteroids.length}
          </p>

          <p className="mt-2 text-xs text-[#A0AAB7]">
            Records returned today
          </p>
        </div>

        <div className={`${glassCard} p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#B2BDCA]">
              Potentially hazardous
            </p>
            <ShieldAlert size={22} className={iconStyle} />
          </div>

          <p className="mt-4 text-3xl font-semibold tabular-nums text-white">
            {loading ? '—' : hazardousCount}
          </p>

          <p className="mt-2 text-xs text-[#A0AAB7]">
            NASA classification
          </p>
        </div>

        <div className={`${glassCard} p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#B2BDCA]">
              Solar flares
            </p>
            <Activity size={22} className={iconStyle} />
          </div>

          <p className="mt-4 text-3xl font-semibold tabular-nums text-white">
            {loading ? '—' : solarFlares.length}
          </p>

          <p className="mt-2 text-xs text-[#A0AAB7]">
            Reports returned today
          </p>
        </div>
      </section>

      {/* Expandable observation panels */}
      <section className="grid items-start gap-5 lg:grid-cols-2">
        {/* Asteroids */}
        <article
          ref={asteroidRef}
          className={`${glassCard} overflow-hidden scroll-mt-8`}
        >
          <button
            type="button"
            onClick={() => toggleSection('asteroids')}
            aria-expanded={expandedSection === 'asteroids'}
            className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="rounded-xl border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.08] p-3">
                <Orbit size={23} className={iconStyle} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Near-Earth Asteroids
                </h2>
                <p className="mt-1.5 text-sm text-[#B2BDCA]">
                  NASA NeoWs · {loading ? 'Loading...' : `${asteroids.length} observations`}
                </p>
              </div>
            </div>

            {expandedSection === 'asteroids' ? (
              <ChevronUp size={21} className={iconStyle} />
            ) : (
              <ChevronDown size={21} className={iconStyle} />
            )}
          </button>

          <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-4 sm:px-6">
            <p className="text-sm text-[#B2BDCA]">
              Asteroid observation details
            </p>

            <span className="text-xs font-medium text-[#A9D9E8]">
              {expandedSection === 'asteroids' ? 'Collapse' : 'Explore'}
            </span>
          </div>

          {expandedSection === 'asteroids' && (
            <div className="space-y-4 border-t border-white/[0.08] p-5 sm:p-6">
              {loading ? (
                <p className="text-sm text-[#B2BDCA]">
                  Loading asteroid observations...
                </p>
              ) : asteroidError ? (
                <p className="text-sm text-red-300">
                  {asteroidError}
                </p>
              ) : asteroids.length === 0 ? (
                <p className="text-sm text-[#B2BDCA]">
                  No asteroid records were returned for this date.
                </p>
              ) : (
                <>
                  {asteroids.map(renderAsteroid)}

                  <button
                    type="button"
                    onClick={explainAsteroidData}
                    disabled={!onExplain}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] px-4 py-3.5 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.15] disabled:opacity-50"
                  >
                    <Sparkles size={17} />
                    Explain observations with AI
                  </button>
                </>
              )}
            </div>
          )}
        </article>

        {/* Solar activity */}
        <article
          ref={solarRef}
          className={`${glassCard} overflow-hidden scroll-mt-8`}
        >
          <button
            type="button"
            onClick={() => toggleSection('solar')}
            aria-expanded={expandedSection === 'solar'}
            className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="rounded-xl border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.08] p-3">
                <Activity size={23} className={iconStyle} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Solar Activity
                </h2>
                <p className="mt-1.5 text-sm text-[#B2BDCA]">
                  NASA DONKI · {loading ? 'Loading...' : `${solarFlares.length} reports`}
                </p>
              </div>
            </div>

            {expandedSection === 'solar' ? (
              <ChevronUp size={21} className={iconStyle} />
            ) : (
              <ChevronDown size={21} className={iconStyle} />
            )}
          </button>

          <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-4 sm:px-6">
            <p className="text-sm text-[#B2BDCA]">
              Solar flare observations
            </p>

            <span className="text-xs font-medium text-[#A9D9E8]">
              {expandedSection === 'solar' ? 'Collapse' : 'Explore'}
            </span>
          </div>

          {expandedSection === 'solar' && (
            <div className="space-y-4 border-t border-white/[0.08] p-5 sm:p-6">
              {loading ? (
                <p className="text-sm text-[#B2BDCA]">
                  Loading solar observations...
                </p>
              ) : solarError ? (
                <p className="text-sm text-red-300">
                  {solarError}
                </p>
              ) : solarFlares.length === 0 ? (
                <p className="text-sm text-[#B2BDCA]">
                  No solar flare reports returned for this date.
                </p>
              ) : (
                <>
                  {solarFlares.map(renderSolarFlare)}

                  <button
                    type="button"
                    onClick={explainSolarData}
                    disabled={!onExplain}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] px-4 py-3.5 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.15] disabled:opacity-50"
                  >
                    <Sparkles size={17} />
                    Explain solar activity with AI
                  </button>
                </>
              )}
            </div>
          )}
        </article>
      </section>

      {/* Data attribution */}
      <p className="text-xs leading-6 text-[#A0AAB7]">
        Sources: NASA NeoWs and NASA DONKI. Data availability depends on
        NASA API access. Potentially hazardous classification does not
        mean an asteroid is predicted to hit Earth.
      </p>
    </div>
  )
}

export default SpaceExplorer
