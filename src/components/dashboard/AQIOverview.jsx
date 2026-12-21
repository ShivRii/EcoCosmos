import { useEffect, useState } from 'react'
import {
  fetchAirQuality,
  DEFAULT_LOCATION,
} from '../../services/api/airQuality'
import { searchCities } from '../../services/api/geocoding'
import EcoIcon from '../icons/EcoIcon'
import {
  RefreshCw,
  Search,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

function AQIOverview() {
  const [airQuality, setAirQuality] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [location, setLocation] = useState(DEFAULT_LOCATION)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [detailsOpen, setDetailsOpen] = useState(false)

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

  useEffect(() => {
    let isActive = true

    async function load() {
      try {
        setLoading(true)
        setError('')

        const data = await fetchAirQuality({
          latitude: location.latitude,
          longitude: location.longitude,
        })

        if (isActive) setAirQuality(data)
      } catch (err) {
        if (isActive) {
          setError(err.message || 'Unable to load air quality data.')
        }
      } finally {
        if (isActive) setLoading(false)
      }
    }

    load()

    return () => {
      isActive = false
    }
  }, [location])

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
    setDetailsOpen(false)
  }

  const current = airQuality?.current
  const units = airQuality?.current_units
  const aqiValue = current?.us_aqi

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
    { name: 'PM2.5', key: 'pm2_5', description: 'Fine particles' },
    { name: 'PM10', key: 'pm10', description: 'Coarse particles' },
    { name: 'Nitrogen Dioxide', key: 'nitrogen_dioxide', description: 'NO₂' },
    { name: 'Ozone', key: 'ozone', description: 'O₃' },
  ]

  const aqiLegend = [
    { color: 'bg-green-400', label: 'Good', range: '0–50' },
    { color: 'bg-yellow-400', label: 'Moderate', range: '51–100' },
    { color: 'bg-orange-400', label: 'Sensitive', range: '101–150' },
    { color: 'bg-red-500', label: 'Unhealthy', range: '151–200' },
    { color: 'bg-purple-500', label: 'Very Unhealthy', range: '201–300' },
    { color: 'bg-rose-600', label: 'Hazardous', range: '301–500' },
  ]

  return (
    <section className="cosmos-glass overflow-hidden rounded-3xl p-4 sm:p-5 md:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#A9D9E8]">
            <EcoIcon name="airQuality" size={18} />
            <span className="text-[10px] font-semibold tracking-[0.2em]">
              EARTH MONITORING · AIR QUALITY
            </span>
          </div>

          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#F2F6F8] md:text-2xl">
            Air Quality Monitor
          </h2>

          <div className="mt-3 flex items-center gap-2 text-sm text-[#B5DCE6]">
            <EcoIcon name="map" size={14} />
            <span>{location.name}, {location.country}</span>
          </div>

          <p className="mt-2 text-xs leading-5 text-[#8796A2]">
            Explore atmospheric conditions and model-based pollutant estimates.
          </p>
        </div>

        <button
          type="button"
          onClick={loadAirQuality}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#D2DCE2] transition hover:border-[#A9D9E8]/30 hover:bg-white/[0.08] disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* City Search */}
      <div className="mt-5">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            handleCitySearch()
          }}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71818D]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search a city worldwide..."
              className="w-full rounded-xl border border-white/[0.10] bg-[#080F16]/80 py-3 pl-10 pr-4 text-sm text-[#F0F4F6] outline-none transition placeholder:text-[#667681] focus:border-[#A9D9E8]/50 focus:ring-2 focus:ring-[#A9D9E8]/[0.08]"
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
                className="w-full rounded-xl border border-white/[0.08] bg-[#101923]/90 p-3 text-left transition hover:border-[#A9D9E8]/30 hover:bg-[#17232D]"
              >
                <p className="text-sm font-medium text-[#F0F4F6]">
                  {city.name}
                </p>
                <p className="mt-1 text-xs text-[#8D9BA5]">
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
          <div className="flex items-center gap-3 text-sm text-[#A4B2BC]">
            <RefreshCw size={16} className="animate-spin text-[#A9D9E8]" />
            Loading atmospheric data...
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Compact AQI Summary */}
      {!loading && !error && current && (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-[1.3fr_0.7fr]">
            <div className="relative overflow-hidden rounded-2xl border border-[#A9D9E8]/15 bg-[radial-gradient(ellipse_at_90%_0%,rgba(93,160,184,0.13),transparent_45%),rgba(11,19,27,0.82)] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#A5B4BF]">
                  CURRENT AIR QUALITY INDEX
                </p>

                <span className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-2.5 py-1.5 text-[9px] tracking-wider text-[#A9D9E8]">
                  US AQI
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-end gap-3">
                <p className={`text-5xl font-semibold tracking-tighter md:text-6xl ${getAQIColor(aqiValue)}`}>
                  {aqiValue ?? '—'}
                </p>

                <span className={`mb-1 inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${getAQIBadgeStyle(aqiValue)}`}>
                  {getAQIStatus(aqiValue)}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#8796A2]">
                United States Air Quality Index · Scale: 0–500
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0B131B]/75 p-5 md:p-6">
              <div className="flex items-center gap-2 text-[#A9D9E8]">
                <EcoIcon name="globe" size={15} />
                <p className="text-[10px] font-semibold tracking-[0.15em]">
                  EUROPEAN AQI
                </p>
              </div>

              <p className="mt-4 text-4xl font-semibold tracking-tight text-[#E6EEF2]">
                {current.european_aqi ?? '—'}
              </p>

              <p className="mt-2 text-xs text-[#8796A2]">
                European air quality index
              </p>
            </div>
          </div>

          {/* Expand / Collapse */}
          <button
            type="button"
            onClick={() => setDetailsOpen((open) => !open)}
            aria-expanded={detailsOpen}
            className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl border border-[#A9D9E8]/15 bg-[#A9D9E8]/[0.045] px-4 py-3.5 text-left transition hover:border-[#A9D9E8]/30 hover:bg-[#A9D9E8]/[0.08]"
          >
            <span>
              <span className="block text-sm font-medium text-[#D8E8EE]">
                {detailsOpen ? 'Hide detailed measurements' : 'Explore detailed air quality data'}
              </span>
              <span className="mt-1 block text-[10px] text-[#8796A2]">
                AQI scale, pollutant concentrations and scientific sources
              </span>
            </span>

            {detailsOpen ? (
              <ChevronUp size={18} className="shrink-0 text-[#A9D9E8]" />
            ) : (
              <ChevronDown size={18} className="shrink-0 text-[#A9D9E8]" />
            )}
          </button>

          {detailsOpen && (
            <div className="mt-4 space-y-4">
              {/* AQI Scale */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#0B131B]/75 p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#A9D9E8]">
                      UNITED STATES AQI SCALE
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#F0F4F6]">
                      Air Quality Classification
                    </h3>
                  </div>

                  <span className={`rounded-full border px-3 py-1.5 text-xs ${getAQIBadgeStyle(aqiValue)}`}>
                    Current: {aqiValue ?? '—'}
                  </span>
                </div>

                <div
                  className="relative mt-6 h-3 w-full overflow-hidden rounded-full"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #00e400 0%, #ffff00 10%, #ff7e00 20%, #ff0000 30%, #8f3f97 40%, #7e0023 60%, #7e0023 100%)',
                  }}
                >
                  {aqiValue != null && (
                    <div
                      className="absolute top-0 h-full w-1 rounded bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]"
                      style={{
                        left: `${Math.min(Math.max(aqiValue / 500 * 100, 0), 100)}%`,
                        transform: 'translateX(-50%)',
                      }}
                    />
                  )}
                </div>

                <div className="mt-2 flex justify-between text-[10px] text-[#788792]">
                  <span>0 · Good</span>
                  <span>500 · Hazardous</span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {aqiLegend.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                        <span className="text-[11px] text-[#C5D0D8]">
                          {item.label}
                        </span>
                      </div>
                      <p className="mt-1 pl-4 text-[10px] text-[#71808B]">
                        {item.range}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pollutants */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#0B131B]/75 p-5 md:p-6">
                <div className="flex items-center gap-2 text-[#A9D9E8]">
                  <EcoIcon name="atmosphere" size={15} />
                  <p className="text-[10px] font-semibold tracking-[0.16em]">
                    ATMOSPHERIC COMPOSITION
                  </p>
                </div>

                <h3 className="mt-2 text-base font-semibold text-[#F0F4F6]">
                  Pollutant Measurements
                </h3>

                <p className="mt-1 text-xs text-[#82919C]">
                  Current model-estimated concentrations
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {pollutants.map((pollutant) => (
                    <div
                      key={pollutant.key}
                      className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.035] p-4 transition hover:border-[#A9D9E8]/20 hover:bg-white/[0.055]"
                    >
                      <p className="text-[11px] font-medium text-[#B9C6CE]">
                        {pollutant.name}
                      </p>

                      <p className="mt-1 text-[10px] text-[#73838F]">
                        {pollutant.description}
                      </p>

                      <p className="mt-4 break-all text-xl font-semibold tracking-tight text-[#E6EEF2]">
                        {current[pollutant.key] ?? '—'}
                      </p>

                      <p className="mt-1 text-[10px] text-[#71808B]">
                        {units?.[pollutant.key] ?? ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scientific Source */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-[#8796A2]">
                    <EcoIcon name="research" size={13} />
                    DATA SOURCE
                  </div>

                  <span className="text-xs font-medium text-[#A9D9E8]">
                    Open-Meteo Air Quality API
                  </span>
                </div>

                <p className="mt-3 text-xs text-[#8796A2]">
                  <span className="text-[#C5D0D8]">Measurement time:</span>{' '}
                  {current.time} ({airQuality?.timezone || 'Local time'})
                </p>

                <p className="mt-2 text-[10px] leading-5 text-[#71808B]">
                  AQI and pollutant values are model-based estimates, not
                  direct ground-station measurements.
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default AQIOverview