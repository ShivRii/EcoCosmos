
import { SPACE_MILESTONES } from '../../data/spaceMilestones'


function SpaceTimeline({ birthYear }) {
  const year = Number(birthYear)

  const milestones =
    Number.isInteger(year) && year >= 1900
      ? SPACE_MILESTONES.filter((item) => item.year >= year)
      : SPACE_MILESTONES

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5 md:p-7">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
          HUMANITY'S JOURNEY BEYOND EARTH
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Space Exploration Timeline
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#858D97]">
          Discover important missions and scientific achievements
          from your lifetime.
        </p>
      </div>

      <div className="mt-7">
        {milestones.length > 0 ? (
          <div className="relative space-y-7 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-white/[0.10]">
            {milestones.map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={`${item.year}-${item.title}`}
                  className="relative flex gap-4"
                >
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#A9D9E8]/20 bg-[#17212A] text-[#A9D9E8]">
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1 rounded-xl border border-white/[0.07] bg-[#191D23] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#A9D9E8]">
                        {item.date}
                      </span>

                      <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[10px] text-[#858D97]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#858D97]">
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
                </article>
              )
            })}
          </div>
        ) : (
          <p className="rounded-xl border border-white/[0.07] bg-[#191D23] p-5 text-sm leading-6 text-[#858D97]">
            No milestones from this curated timeline are available
            after your birth year yet. You can explore all selected
            milestones by removing your birth year from your profile.
          </p>
        )}
      </div>

      <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs leading-5 text-[#737B85]">
        Selected historical highlights, not a complete list of
        space exploration events. Dates and mission descriptions
        are based on the linked NASA sources.
      </p>
    </section>
  )
}

export default SpaceTimeline
