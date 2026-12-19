
import { useEffect, useState } from 'react'
import {
  fetchAirQuality,
  DEFAULT_LOCATION,
} from '../../services/api/airQuality'
import { searchCities } from '../../services/api/geocoding'
import { Wind, RefreshCw, Search, MapPin } from 'lucide-react'

function AQIOverview() {
  const [airQuality, setAirQuality] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [location, setLocation] = useState(DEFAULT_LOCATION)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  async function loadAirQuality() {
    try {
      setLoading(true)
      setError('')

      const data = await fetchAirQuality({
        latitude: location.latitude,
        longitude: location.longitude,
      })

      setAirQuality(data)
    } catch (err) {
      setError(err.message || 'Unable to load air quality data.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCitySearch() {
    if (searchQuery.trim().length < 2) {
      setSearchError('Enter at least 2 characters.')
      setSearchResults([])
      return
    }

    try {
      setSearching(true)
      setSearchError('')
      setSearchResults([])

      const results = await searchCities(searchQuery)
      setSearchResults(results)

      if (results.length === 0) {
        setSearchError('No cities found. Try another search.')
      }
    } catch (err) {
      setSearchError(err.message || 'City search failed.')
    } finally {
      setSearching(false)
    }
  }

  function handleCitySelect(city) {
    setLocation({
      name: city.name,
      country: city.country || city.country_code || 'Unknown',
      latitude: city.latitude,
      longitude: city.longitude,
    })

    setSearchQuery('')
    setSearchResults([])
    setSearchError('')
  }

  useEffect(() => {
    let isMounted = true

    fetchAirQuality({
      latitude: location.latitude,
      longitude: location.longitude,
    })
      .then((data) => {
        if (isMounted) {
          setAirQuality(data)
          setError('')
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Unable to load air quality data.')
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [location])

  const current = airQuality?.current
  const units = airQuality?.current_units

  const getAQIStatus = (value) => {
    if (value == null) return 'Unavailable'
    if (value <= 50) return 'Good'
    if (value <= 100) return 'Moderate'
    if (value <= 150) return 'Unhealthy for Sensitive Groups'
    if (value <= 200) return 'Unhealthy'
    if (value <= 300) return 'Very Unhealthy'
    return 'Hazardous'
  }

  const getAQIColor = (value) => {
    if (value == null) return 'text-[#A1A7B0]'
    if (value <= 50) return 'text-green-400'
    if (value <= 100) return 'text-yellow-400'
    if (value <= 150) return 'text-orange-400'
    if (value <= 200) return 'text-red-400'
    if (value <= 300) return 'text-purple-400'
    return 'text-rose-300'
  }

  const getAQIBadgeStyle = (value) => {
    if (value == null) return 'bg-white/[0.04] text-[#A1A7B0] border-white/10'
    if (value <= 50) return 'bg-green-500/10 text-green-400 border-green-500/20'
    if (value <= 100) return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
    if (value <= 150) return 'bg-orange-500/10 text-orange-400 border-orange-500/20'
    if (value <= 200) return 'bg-red-500/10 text-red-400 border-red-500/20'
    if (value <= 300) return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
    return 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  }

  const pollutants = [
    { name: 'PM2.5', key: 'pm2_5' },
    { name: 'PM10', key: 'pm10' },
    { name: 'Nitrogen Dioxide', key: 'nitrogen_dioxide' },
    { name: 'Ozone', key: 'ozone' },
  ]

  return (
    <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101216] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] md:p-7">

      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#A9D9E8]">
            <Wind size={18} strokeWidth={1.7} />
            <span className="text-[10px] font-semibold tracking-[0.2em]">
              EARTH EXPLORER · AIR QUALITY
            </span>
          </div>

          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#F4F5F6] md:text-2xl">
            Air Quality Monitor
          </h2>

          <div className="mt-3 flex items-center gap-2 text-sm text-[#A9D9E8]">
            <MapPin size={14} />
            <span>{location.name}, {location.country}</span>
          </div>

          <p className="mt-2 text-xs text-[#737B85]">
            Real-time atmospheric conditions and pollutant estimates.
          </p>
        </div>

        <button
          onClick={loadAirQuality}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.035] px-4 py-2.5 text-xs font-medium text-[#C5CCD4] transition hover:border-[#A9D9E8]/30 hover:bg-white/[0.07] disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* City Search */}
      <div className="mt-6">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            handleCitySearch()
          }}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B85]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search any city worldwide..."
              className="w-full rounded-xl border border-white/[0.09] bg-[#0B0D10] py-3 pl-10 pr-4 text-sm text-[#F4F5F6] outline-none transition placeholder:text-[#626A74] focus:border-[#A9D9E8]/50"
            />
          </div>

          <button
            type="submit"
            disabled={searching}
            className="rounded-xl border border-[#A9D9E8]/25 bg-[#A9D9E8]/10 px-5 py-3 text-sm font-medium text-[#C7E8F2] transition hover:bg-[#A9D9E8]/15 disabled:opacity-50"
          >
            {searching ? 'Searching...' : 'Search City'}
          </button>
        </form>

        {searchError && (
          <p className="mt-3 text-xs text-rose-400">{searchError}</p>
        )}

        {searchResults.length > 0 && (
          <div className="mt-3 space-y-2">
            {searchResults.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => handleCitySelect(city)}
                className="w-full rounded-xl border border-white/[0.08] bg-[#191D23] p-3 text-left transition hover:border-[#A9D9E8]/30 hover:bg-white/[0.05]"
              >
                <p className="text-sm font-medium text-[#F4F5F6]">
                  {city.name}
                </p>
                <p className="mt-1 text-xs text-[#858D97]">
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-8 text-sm text-[#858D97]">
          Loading air quality data...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Main Data */}
      {!loading && !error && current && (
        <>
          <div className="mt-7 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">

            {/* AQI Card */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#191D23] p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-[#A1A7B0]">
                  US AIR QUALITY INDEX
                </p>
                <span className="rounded-md border border-white/[0.08] px-2 py-1 text-[9px] tracking-wider text-[#858D97]">
                  US AQI
                </span>
              </div>

              <p className={`mt-4 font-semibold tracking-tight text-5xl md:text-6xl ${getAQIColor(current.us_aqi)}`}>
                {current.us_aqi ?? '—'}
              </p>

              <span className={`mt-4 inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${getAQIBadgeStyle(current.us_aqi)}`}>
                {getAQIStatus(current.us_aqi)}
              </span>

              {/* AQI Scale */}
              <div className="mt-7">
                <div className="mb-2 flex justify-between text-[10px] text-[#737B85]">
                  <span>0 · Good</span>
                  <span>500 · Hazardous</span>
                </div>

                <div
                  className="relative h-2.5 w-full overflow-hidden rounded-full"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #00e400 0%, #ffff00 10%, #ff7e00 20%, #ff0000 30%, #8f3f97 40%, #7e0023 60%, #7e0023 100%)',
                  }}
                >
                  {current.us_aqi != null && (
                    <div
                      className="absolute top-0 h-full w-1 rounded bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]"
                      style={{
                        left: `${Math.min(Math.max(current.us_aqi / 500 * 100, 0), 100)}%`,
                        transform: 'translateX(-50%)',
                      }}
                    />
                  )}
                </div>

                <p className="mt-2 text-[10px] text-[#737B85]">
                  AQI scale: 0–500 (US AQI)
                </p>
              </div>

              {/* AQI Legend */}
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3">
                {[
                  { color: 'bg-green-400', label: 'Good', range: '0–50' },
                  { color: 'bg-yellow-400', label: 'Moderate', range: '51–100' },
                  { color: 'bg-orange-400', label: 'Sensitive', range: '101–150' },
                  { color: 'bg-red-500', label: 'Unhealthy', range: '151–200' },
                  { color: 'bg-purple-500', label: 'Very Unhealthy', range: '201–300' },
                  { color: 'bg-rose-600', label: 'Hazardous', range: '301–500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${item.color}`} />
                      <span className="text-[10px] text-[#C5CCD4]">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1 pl-3.5 text-[10px] text-[#737B85]">
                      {item.range}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <p className="text-xs text-[#858D97]">
                  European AQI:
                  <span className="ml-2 font-semibold text-[#D7E0E8]">
                    {current.european_aqi ?? '—'}
                  </span>
                </p>
              </div>
            </div>

            {/* Pollutants Card */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#191D23] p-5 md:p-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#A1A7B0]">
                  ATMOSPHERIC COMPOSITION
                </p>
                <h3 className="mt-2 text-base font-semibold text-[#F4F5F6]">
                  Pollutant Measurements
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {pollutants.map((pollutant) => (
                  <div
                    key={pollutant.key}
                    className="rounded-xl border border-white/[0.06] bg-[#101216] p-4"
                  >
                    <p className="text-[11px] text-[#858D97]">
                      {pollutant.name}
                    </p>

                    <p className="mt-3 text-xl font-semibold tracking-tight text-[#E7EDF2]">
                      {current[pollutant.key] ?? '—'}
                    </p>

                    <p className="mt-1 text-[10px] text-[#646B75]">
                      {units?.[pollutant.key] ?? ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Data Source */}
          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-medium tracking-[0.15em] text-[#737B85]">
                DATA SOURCE
              </span>
              <span className="text-xs font-medium text-[#A9D9E8]">
                Open-Meteo Air Quality API
              </span>
            </div>

            <p className="mt-3 text-xs text-[#858D97]">
              <span className="text-[#C5CCD4]">Measurement time:</span>{' '}
              {current.time} ({airQuality?.timezone || 'Local time'})
            </p>

            <p className="mt-2 text-[10px] leading-5 text-[#646B75]">
              Model-based estimates, not direct ground-station measurements.
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default AQIOverview
