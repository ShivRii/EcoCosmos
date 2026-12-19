
import { useEffect, useRef } from 'react'
import AQIOverview from '../components/dashboard/AQIOverview'
import TemperatureOverview from '../components/dashboard/TemperatureOverview'

function EarthExplorer({ initialSection = 'aqi' }) {
  const aqiRef = useRef(null)
  const temperatureRef = useRef(null)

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

      <div ref={aqiRef} className="scroll-mt-8">
        <AQIOverview />
      </div>

      <div ref={temperatureRef} className="scroll-mt-8">
        <TemperatureOverview />
      </div>
    </div>
  )
}

export default EarthExplorer
