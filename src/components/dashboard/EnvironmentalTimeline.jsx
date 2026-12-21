import EcoIcon from '../icons/EcoIcon'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  ENVIRONMENTAL_MILESTONES,
} from '../../data/environmentalMilestones'

function EnvironmentalTimeline({ birthYear }) {
  const [expandedId, setExpandedId] = useState(null)
  const year = Number(birthYear)

  const hasBirthYear =
    Number.isInteger(year) && year >= 1900

  const milestones = hasBirthYear
    ? ENVIRONMENTAL_MILESTONES.filter(
        (item) => item.year >= year
      )
    : ENVIRONMENTAL_MILESTONES

  const toggleMilestone = (id) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <section className="cosmos-glass cosmos-glass-hover overflow-hidden rounded-2xl p-4 sm:p-5 md:p-7">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
          OUR PLANET · HUMANITY'S RESPONSE
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Environmental Milestones
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#A0AAB7]">
          Explore important international efforts to protect
          Earth's environment and address climate change.
        </p>

        <p className="mt-3 text-xs text-[#929EAE]">
          {hasBirthYear
            ? `Showing selected milestones from ${year} onward.`
            : 'Showing all selected historical milestones.'}
        </p>
      </div>

      <div className="mt-5">
        {milestones.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {milestones.map((item) => {
              const id = `${item.year}-${item.title}`
              const isExpanded = expandedId === id

              return (
                <article
                  key={id}
                  className={`cosmos-glass cosmos-glass-hover min-w-0 overflow-hidden rounded-xl transition-all ${
                    isExpanded ? 'sm:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleMilestone(id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center gap-3 p-3 text-left sm:p-4"
                  >
                    <div className="cosmos-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#A9D9E8]">
                      <EcoIcon name={item.icon} size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#A9D9E8]">
                        {item.date}
                      </p>

                      <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-white">
                        {item.title}
                      </h3>

                      <span className="mt-1 inline-block text-[10px] text-[#A0AAB7]">
                        {item.category}
                      </span>
                    </div>

                    <span className="shrink-0 text-[#A9D9E8]">
                      {isExpanded ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-white/[0.08] px-4 pb-4 pt-3 sm:px-5">
                      <p className="text-sm leading-6 text-[#A0AAB7]">
                        {item.description}
                      </p>

                      <a
                        href={item.source}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex text-xs font-medium text-[#A9D9E8] transition hover:text-white"
                      >
                        Source: {item.sourceName} ↗
                      </a>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="cosmos-glass rounded-xl p-5">
            <p className="text-sm leading-6 text-[#A0AAB7]">
              No selected milestones are available from your
              birth year onward. You can view all milestones
              by removing your birth year from your profile.
            </p>
          </div>
        )}
      </div>

      <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-5 text-[#929EAE]">
        Selected historical milestones, not a complete history
        of environmental action. Dates and descriptions are
        linked to official institutional sources.
      </p>
    </section>
  )
}

export default EnvironmentalTimeline
