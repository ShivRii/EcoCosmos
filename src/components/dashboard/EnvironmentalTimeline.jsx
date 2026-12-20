
import {
  ENVIRONMENTAL_MILESTONES,
} from '../../data/environmentalMilestones'


function EnvironmentalTimeline({ birthYear }) {
  const year = Number(birthYear)

  const hasBirthYear =
    Number.isInteger(year) && year >= 1900

  const milestones = hasBirthYear
    ? ENVIRONMENTAL_MILESTONES.filter(
        (item) => item.year >= year
      )
    : ENVIRONMENTAL_MILESTONES

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5 md:p-7">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
          OUR PLANET · HUMANITY'S RESPONSE
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Environmental Milestones
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#858D97]">
          Explore important international efforts to protect
          Earth's environment and address climate change.
        </p>

        <p className="mt-3 text-xs text-[#737B85]">
          {hasBirthYear
            ? `Showing selected milestones from ${year} onward.`
            : 'Showing all selected historical milestones.'}
        </p>
      </div>

      <div className="relative mt-7 space-y-7 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-white/[0.10]">
        {milestones.length > 0 ? (
          milestones.map((item) => {
            const Icon = item.icon

            return (
              <article
                key={item.year}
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
                    Source: {item.sourceName} ↗
                  </a>
                </div>
              </article>
            )
          })
        ) : (
          <div className="rounded-xl border border-white/[0.07] bg-[#191D23] p-5">
            <p className="text-sm leading-6 text-[#858D97]">
              No selected milestones are available from your
              birth year onward. You can view all milestones
              by removing your birth year from your profile.
            </p>
          </div>
        )}
      </div>

      <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs leading-5 text-[#737B85]">
        Selected historical milestones, not a complete history
        of environmental action. Dates and descriptions are
        linked to official institutional sources.
      </p>
    </section>
  )
}

export default EnvironmentalTimeline
