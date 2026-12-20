
import { useState } from 'react'
import { Sparkles, RefreshCw, BookOpen } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { sendAIMessage } from '../../services/api/aiChat'

function AIScienceStory({
  studentProfile,
  temperatureData = [],
  birthYearRecord,
  latestRecord,
  spaceMilestones = [],
  environmentalMilestones = [],
}) {
  const [story, setStory] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const classLevel = String(studentProfile?.classLevel || '9')
  const birthYear = Number(studentProfile?.birthYear)

  const hasBirthYear =
    Number.isInteger(birthYear) &&
    birthYear >= 1880 &&
    birthYear <= new Date().getFullYear()

  const relevantSpaceMilestones = spaceMilestones.filter(
    (item) => !hasBirthYear || item.year >= birthYear
  )

  const relevantEnvironmentalMilestones =
    environmentalMilestones.filter(
      (item) => !hasBirthYear || item.year >= birthYear
    )

  const relevantClimateRecords = temperatureData
    .filter((record) => !hasBirthYear || record.year >= birthYear)
    .slice(-25)

  function buildScienceContext() {
    const climateRecords = relevantClimateRecords
      .map(
        (record) =>
          `${record.year}: ${record.anomaly.toFixed(2)} °C`
      )
      .join('\n')

    const spaceEvents = relevantSpaceMilestones
      .map(
        (item) =>
          `${item.date} | ${item.title} | ${item.description} | Source: ${item.source}`
      )
      .join('\n')

    const environmentalEvents =
      relevantEnvironmentalMilestones
        .map(
          (item) =>
            `${item.date} | ${item.title} | ${item.description} | Source: ${item.source}`
        )
        .join('\n')

    return `
STUDENT PROFILE
Class: ${classLevel}
Birth year: ${hasBirthYear ? birthYear : 'Not provided'}

CLIMATE OBSERVATIONS
Dataset: NASA GISS GISTEMP v4
Source: NASA Goddard Institute for Space Studies
Unit: Degrees Celsius
Measurement: Annual global surface temperature anomalies
Baseline: 1951–1980 average
Latest completed observation:
${latestRecord
  ? `${latestRecord.year}: ${latestRecord.anomaly.toFixed(2)} °C`
  : 'Unavailable'}

Birth-year observation:
${birthYearRecord
  ? `${birthYearRecord.year}: ${birthYearRecord.anomaly.toFixed(2)} °C`
  : 'Unavailable'}

Available annual records:
${climateRecords || 'No records available.'}

SPACE EXPLORATION MILESTONES
${spaceEvents || 'No selected milestones available.'}

ENVIRONMENTAL MILESTONES
${environmentalEvents || 'No selected milestones available.'}

SCIENTIFIC ACCURACY RULES
- Use only the supplied observations and milestone information for factual claims.
- Do not invent missions, dates, discoveries, statistics or climate values.
- A temperature anomaly is not an absolute temperature.
- Do not imply that the student's birth caused climate change.
- Do not describe historical observations as live data.
- Clearly distinguish observed facts from scientific interpretation.
- Use only the official source URLs supplied with the milestones.
- Do not invent future climate projections.
- If information is unavailable, say so.
`
  }

  async function generateStory() {
    if (loading) return

    setLoading(true)
    setError('')

    try {
      const result = await sendAIMessage({
        classLevel,
        question: `
Create a personalised science story titled:

"Your Journey Through Earth & Space"

Write five connected chapters using these exact headings:

1. The Day Your Journey Began
2. Earth's Changing Climate
3. Humanity Explores Space
4. Our Changing Planet
5. What Comes Next

Requirements:
- Connect the student's birth year, available NASA observations,
  space missions and environmental milestones into one coherent story.
- Use the student's class level to adapt scientific depth,
  vocabulary, explanations and examples.
- Class 5: simple English, short sentences and everyday analogies.
- Class 9: intermediate scientific terminology and cause-effect explanations.
- Class 11: detailed scientific mechanisms and accurate terminology.
- Default language: English.
- Make it engaging and educational, not fictional or dramatic at
  the expense of accuracy.
- Explain why the supplied discoveries and events matter.
- The final chapter should discuss scientific questions and
  ongoing exploration, not make unsupported future predictions.
- Use Markdown headings, short paragraphs and occasional bullet points.
- Keep the story approximately 350–550 words.
- Do not add a fictional biography or invent personal experiences.
        `.trim(),
        conversationHistory: [],
        scienceContext: buildScienceContext(),
      })

      if (!result?.answer || typeof result.answer !== 'string') {
        throw new Error('The AI returned an empty story. Please try again.')
      }

      setStory(result.answer)
    } catch (err) {
      setError(
        err.message || 'Unable to generate your science story.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-5 md:p-7">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-[#A9D9E8]/[0.08] p-3 text-[#A9D9E8]">
          <BookOpen size={21} />
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
            YOUR PERSONAL SCIENCE STORY
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Your Journey Through Earth & Space
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#858D97]">
            Discover how Earth's climate, space exploration and
            environmental history connect across your lifetime.
          </p>

          <p className="mt-2 text-xs text-[#737B85]">
            Learning level: Class {classLevel}
          </p>
        </div>
      </div>

      {!story && (
        <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#191D23] p-5">
          <p className="text-sm leading-6 text-[#858D97]">
            Your story will be generated using the available
            NASA climate observations and verified historical
            milestones.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={generateStory}
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.14] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <RefreshCw size={17} className="animate-spin" />
            Creating your science story...
          </>
        ) : (
          <>
            <Sparkles size={17} />
            {story ? 'Regenerate My Story' : 'Generate My Science Story'}
          </>
        )}
      </button>

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {story && (
        <div className="mt-7 border-t border-white/[0.08] pt-6">
          <div className="mb-5 flex items-center gap-2 text-xs text-[#A9D9E8]">
            <Sparkles size={15} />
            AI-GENERATED · CLASS {classLevel}
          </div>

          <div className="space-y-4 text-sm leading-7 text-[#C4CAD1]">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h3 className="mb-4 text-2xl font-semibold text-white">
                    {children}
                  </h3>
                ),
                h2: ({ children }) => (
                  <h3 className="mb-3 mt-8 text-lg font-semibold text-white first:mt-0">
                    {children}
                  </h3>
                ),
                h3: ({ children }) => (
                  <h4 className="mb-2 mt-5 font-semibold text-white">
                    {children}
                  </h4>
                ),
                p: ({ children }) => (
                  <p className="mb-4 text-sm leading-7 text-[#B4BBC4]">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="mb-4 list-disc space-y-2 pl-6 text-[#B4BBC4]">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-4 list-decimal space-y-2 pl-6 text-[#B4BBC4]">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li>{children}</li>,
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">
                    {children}
                  </strong>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#A9D9E8] underline underline-offset-4 hover:text-white"
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {story}
            </ReactMarkdown>
          </div>

          <p className="mt-6 border-t border-white/[0.08] pt-4 text-[10px] leading-5 text-[#737B85]">
            AI-generated educational narrative based on the
            supplied historical observations and milestone sources.
            Verify scientific interpretations against the linked
            original sources.
          </p>
        </div>
      )}
    </section>
  )
}

export default AIScienceStory

