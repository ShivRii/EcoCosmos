
import { useEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import EcoIcon from '../components/icons/EcoIcon'
import { getLearningProfile } from '../utils/learningEngine'
import AQIOverview from '../components/dashboard/AQIOverview'
import TemperatureOverview from '../components/dashboard/TemperatureOverview'

const earthLearning = {
  5: {
    title: 'Our Earth, Our Home',
    description:
      'Air is all around us. Earth also gets warmer or cooler over time. Explore how scientists observe these changes.',
    focus: 'Look for simple patterns in air quality and temperature.',
  },
  9: {
    title: 'Understanding Earth Systems',
    description:
      'Air pollution affects atmospheric quality, while greenhouse gases influence Earth’s energy balance.',
    focus: 'Compare observations and understand cause-and-effect relationships.',
  },
  11: {
    title: 'Analysing Earth’s Climate',
    description:
      'Study atmospheric pollutants, temperature anomalies and long-term climate trends using scientific datasets.',
    focus: 'Examine units, baselines, anomalies and quantitative trends.',
  },
}

function EarthExplorer({ initialSection = 'aqi', studentProfile, onExplain }) {
  const aqiRef = useRef(null)
  const temperatureRef = useRef(null)

  const classLevel = studentProfile?.classLevel || '9'
  const learningProfile = getLearningProfile(classLevel)
  const learning = earthLearning[classLevel] || earthLearning[9]

  useEffect(() => {
    if (initialSection === 'temperature') {
      temperatureRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [initialSection])

  function scrollToSection(section) {
    const target =
      section === 'temperature'
        ? temperatureRef.current
        : aqiRef.current

    target?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <main className="space-y-6">
      {/* Earth Explorer Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-white/[0.10] bg-[#101923] p-5 shadow-[0_20px_65px_rgba(0,0,0,0.22)] sm:p-6 md:p-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(83,153,177,0.22),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(50,103,91,0.15),transparent_40%),linear-gradient(120deg,#101923,#0b1119_65%,#111c24)]" />

        <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border border-[#b9e5ed]/10 bg-[radial-gradient(circle_at_35%_35%,rgba(177,224,233,0.16),rgba(62,120,145,0.08)_45%,transparent_70%)] shadow-[0_0_100px_rgba(107,184,205,0.08)]" />

        <div className="relative max-w-3xl">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.24em] text-[#A9D9E8]">
            <EcoIcon name="globe" size={15} />
            EARTH SCIENCE DIVISION
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#F2F6F8] md:text-4xl">
            Earth Explorer
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#A3B0BA] md:text-base">
            Explore our planet through atmospheric observations,
            air-quality estimates and historical climate records.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('aqi')}
              className="flex items-center gap-2 rounded-xl border border-[#B8E5ED]/25 bg-[#A9D9E8]/10 px-4 py-3 text-xs font-medium text-[#D2F0F5] transition hover:border-[#B8E5ED]/45 hover:bg-[#A9D9E8]/15"
            >
              <EcoIcon name="wind" size={15} />
              Explore air quality
              <ArrowDown size={13} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('temperature')}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-xs font-medium text-[#D0D9DF] transition hover:bg-white/[0.08]"
            >
              <EcoIcon name="temperature" size={15} />
              Climate records
              <ArrowDown size={13} />
            </button>
          </div>
        </div>

        {/* Responsive information cards */}
        <div className="relative mt-7 grid grid-cols-2 gap-2.5 border-t border-white/[0.09] pt-5 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <EcoIcon name="airQuality" size={14} />
              <span className="text-[9px] font-semibold tracking-[0.15em]">
                ATMOSPHERE
              </span>
            </div>
            <p className="mt-2 text-xs text-[#AAB6BF]">
              Air quality observations
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <EcoIcon name="temperature" size={14} />
              <span className="text-[9px] font-semibold tracking-[0.15em]">
                CLIMATE
              </span>
            </div>
            <p className="mt-2 text-xs text-[#AAB6BF]">
              Historical temperature trends
            </p>
          </div>

          <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 sm:col-span-1">
            <div className="flex items-center gap-2 text-[#A9D9E8]">
              <EcoIcon name="leaf" size={14} />
              <span className="text-[9px] font-semibold tracking-[0.15em]">
                OUR PLANET
              </span>
            </div>
            <p className="mt-2 text-xs text-[#AAB6BF]">
              Science-backed exploration
            </p>
          </div>
        </div>
      </section>

      {/* Class-Adaptive Learning Track */}
      <section className="cosmos-glass cosmos-glass-hover overflow-hidden rounded-2xl p-4 sm:p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
            <EcoIcon name="discovery" size={14} />
            YOUR LEARNING TRACK
          </div>

          <span className="rounded-full border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-3 py-1.5 text-[10px] font-medium text-[#BDE5EF]">
            CLASS {classLevel} · {learningProfile.level}
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F0F4F6] md:text-xl">
              {learning.title}
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#9AA7B2]">
              {learning.description}
            </p>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#A9D9E8]/10 bg-[#A9D9E8]/[0.045] p-3.5 sm:p-4">
            <EcoIcon name="leaf" size={16} />
            <p className="text-xs leading-5 text-[#BDD1D9]">
              <span className="font-semibold text-[#D8EDF2]">
                Learning focus:
              </span>{' '}
              {learning.focus}
            </p>
          </div>
        </div>
      </section>

      {/* Air Quality */}
      <div ref={aqiRef} className="scroll-mt-6">
        <AQIOverview />
      </div>

      {/* Global Temperature */}
      <div ref={temperatureRef} className="scroll-mt-6">
        <TemperatureOverview onExplain={onExplain} />
      </div>
    </main>
  )
}

export default EarthExplorer
