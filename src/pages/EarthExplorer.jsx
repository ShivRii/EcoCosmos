
import { useEffect, useRef } from 'react'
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

function EarthExplorer({
  initialSection = 'aqi',
  studentProfile,
  onExplain,
}) {
  const aqiRef = useRef(null)
  const temperatureRef = useRef(null)

  const classLevel = studentProfile?.classLevel || '9'
  const learningProfile = getLearningProfile(classLevel)
  const learning = earthLearning[classLevel] || earthLearning[9]

  useEffect(() => {
    const target =
      initialSection === 'temperature'
        ? temperatureRef.current
        : aqiRef.current

    target?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, [initialSection])

  return (
    <div className="space-y-8">
      <section>
        <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
          EARTH SCIENCE
        </p>

        <h1 className="mt-2 text-2xl font-semibold">
          Earth Explorer
        </h1>

        <p className="mt-2 text-sm text-[#858D97]">
          Explore atmospheric conditions and global climate records.
        </p>
      </section>

      {/* Class-Adaptive Scientific Guidance */}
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
          {learning.title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#858D97]">
          {learning.description}
        </p>

        <p className="mt-4 text-xs text-[#A9D9E8]">
          Learning focus: {learning.focus}
        </p>
      </section>

      <div ref={aqiRef} className="scroll-mt-8">
        <AQIOverview />
      </div>

      <div ref={temperatureRef} className="scroll-mt-8">
        <TemperatureOverview onExplain={onExplain} />
      </div>
    </div>
  )
}

export default EarthExplorer
