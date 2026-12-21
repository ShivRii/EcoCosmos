
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { SPACE_MILESTONES } from '../../data/spaceMilestones'
import EcoIcon from '../icons/EcoIcon'

function SpaceTimeline({ birthYear }) {
  const [expandedId, setExpandedId] = useState(null)
  const year = Number(birthYear)

  const milestones =
    Number.isInteger(year) && year >= 1900
      ? SPACE_MILESTONES.filter((item) => item.year >= year)
      : SPACE_MILESTONES

  const toggleMilestone = (id) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <section className="cosmos-glass cosmos-glass-hover overflow-hidden rounded-2xl p-4 sm:p-5 md:p-7">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
          HUMANITY'S JOURNEY BEYOND EARTH
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Space Exploration Timeline
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#A0AAB7]">
          Discover important missions and scientific achievements
          from your lifetime.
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
                        Explore NASA mission details ↗
                      </a>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="cosmos-glass rounded-xl p-5 text-sm leading-6 text-[#A0AAB7]">
            No milestones from this curated timeline are available
            after your birth year yet. You can explore all selected
            milestones by removing your birth year from your profile.
          </div>
        )}
      </div>

      <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-5 text-[#929EAE]">
        Selected historical highlights, not a complete list of
        space exploration events. Dates and mission descriptions
        are based on the linked NASA sources.
      </p>
    </section>
  )
}

export default SpaceTimeline
