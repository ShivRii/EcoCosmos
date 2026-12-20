
import { ExternalLink } from 'lucide-react'

function NasaEarthView() {
  const nasaUrl = 'https://eyes.nasa.gov/apps/earth/#/'

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#080D15]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#A9D9E8]">
            NASA INTERACTIVE EXPERIENCE
          </p>
          <p className="mt-1 text-sm text-gray-400">
            Explore Earth, satellites and the International Space Station.
          </p>
        </div>

        <a
          href={nasaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#A9D9E8] transition hover:bg-white/5"
        >
          Open separately
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="relative h-[520px] w-full bg-black md:h-[650px]">
        <iframe
          src={nasaUrl}
          title="NASA Eyes on the Earth"
          className="h-full w-full border-0"
          allow="accelerometer; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      </div>

      <p className="border-t border-white/10 px-4 py-2 text-[10px] text-gray-500">
        Visualization: NASA / JPL-Caltech
      </p>
    </section>
  )
}

export default NasaEarthView
