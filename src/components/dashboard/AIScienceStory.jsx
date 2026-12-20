
import { useEffect, useMemo, useState } from 'react'
import {
  Sparkles,
  RefreshCw,
  BookOpen,
  Earth,
  Thermometer,
  Rocket,
  Leaf,
  Telescope,
  ArrowDown,
  ArrowUpRight,
  Orbit,
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { sendAIMessage } from '../../services/api/aiChat'
import { getScienceVisuals } from '../../services/api/scienceVisuals'

const STORY_CHAPTERS = [
  {
    title: 'The Day Your Journey Began',
    shortTitle: 'Your Beginning',
    icon: Earth,
    number: '01',
    theme: 'from-sky-500/15 via-slate-900/30 to-transparent',
    accent: '#A9D9E8',
    description: 'A starting point in the story of our planet.',
  },
  {
    title: "Earth's Changing Climate",
    shortTitle: 'Earth & Climate',
    icon: Thermometer,
    number: '02',
    theme: 'from-amber-500/10 via-slate-900/30 to-transparent',
    accent: '#E8C89A',
    description: 'Understanding the climate observations.',
  },
  {
    title: 'Humanity Explores Space',
    shortTitle: 'Space Exploration',
    icon: Rocket,
    number: '03',
    theme: 'from-indigo-500/15 via-slate-900/30 to-transparent',
    accent: '#B9B8F2',
    description: 'Discoveries beyond our home planet.',
  },
  {
    title: 'Our Changing Planet',
    shortTitle: 'Our Planet',
    icon: Leaf,
    number: '04',
    theme: 'from-emerald-500/10 via-slate-900/30 to-transparent',
    accent: '#A8D5B5',
    description: 'Environmental milestones and their meaning.',
  },
  {
    title: 'What Comes Next',
    shortTitle: 'The Road Ahead',
    icon: Telescope,
    number: '05',
    theme: 'from-cyan-500/15 via-slate-900/30 to-transparent',
    accent: '#A9D9E8',
    description: 'Questions that science continues to explore.',
  },
]

/* Maps each story chapter to its visual-engine search category. */
const CHAPTER_VISUAL_KEYS = {
  '01': 'beginning',
  '02': 'climate',
  '03': 'space',
  '04': 'planet',
  '05': 'future',
}

function splitStoryIntoChapters(story) {
  const lines = story.split(/\r?\n/)
  const chapters = []
  let currentChapter = null
  let introduction = []

  for (const line of lines) {
    const headingMatch = line.match(/^#{1,3}\s+(.+?)\s*#*\s*$/)
    let matchedChapter = null

    if (headingMatch) {
      const heading = headingMatch[1]
        .replace(/^\d+\s*[.)\-:]\s*/, '')
        .trim()
        .toLowerCase()

      matchedChapter = STORY_CHAPTERS.find(
        (chapter) => chapter.title.toLowerCase() === heading
      )
    }

    if (matchedChapter) {
      if (currentChapter) {
        chapters.push(currentChapter)
      }

      currentChapter = {
        ...matchedChapter,
        content: [],
      }
    } else if (currentChapter) {
      currentChapter.content.push(line)
    } else {
      introduction.push(line)
    }
  }

  if (currentChapter) {
    chapters.push(currentChapter)
  }

  return {
    introduction: introduction.join('\n').trim(),
    chapters: chapters.map((chapter) => ({
      ...chapter,
      content: chapter.content.join('\n').trim(),
    })),
  }
}

function MarkdownContent({ children }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h3 className="mb-4 text-2xl font-semibold tracking-tight text-white">
            {children}
          </h3>
        ),
        h2: ({ children }) => (
          <h3 className="mb-3 mt-7 text-lg font-semibold text-white">
            {children}
          </h3>
        ),
        h3: ({ children }) => (
          <h4 className="mb-2 mt-5 font-semibold text-white">
            {children}
          </h4>
        ),
        p: ({ children }) => (
          <p className="mb-4 text-sm leading-7 text-[#B8C1CB] last:mb-0">
            {children}
          </p>
        ),
        ul: ({ children }) => (
          <ul className="mb-4 list-disc space-y-2 pl-6 text-sm leading-7 text-[#B8C1CB]">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-4 list-decimal space-y-2 pl-6 text-sm leading-7 text-[#B8C1CB]">
            {children}
          </ol>
        ),
        li: ({ children }) => <li>{children}</li>,
        strong: ({ children }) => (
          <strong className="font-semibold text-white">{children}</strong>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A9D9E8] underline underline-offset-4 hover:text-white"
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-5 border-l-2 border-[#A9D9E8]/50 pl-4 text-[#AAB8C5]">
            {children}
          </blockquote>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}

/* New: Dynamic public scientific imagery for each chapter. */
function ChapterVisuals({ visuals, loading, classLevel, birthYear }) {
  const imageLimit =
    classLevel === '5' ? 1 : classLevel === '11' ? 3 : 2

  const images = visuals?.images?.slice(0, imageLimit) || []

  const gridClass =
    imageLimit === 1
      ? 'grid-cols-1'
      : imageLimit === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className="mb-6 border-b border-white/[0.08] pb-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
            SCIENTIFIC VISUAL ARCHIVE
          </p>
          <p className="mt-1 text-xs text-[#8795A4]">
            Public scientific imagery and educational references
          </p>
        </div>

        {birthYear && (
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] text-[#A9D9E8]">
            Personal timeline: {birthYear} onward
          </span>
        )}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 text-xs text-[#A9D9E8]">
          <RefreshCw size={14} className="animate-spin" />
          Finding relevant scientific imagery...
        </div>
      ) : images.length > 0 ? (
        <div className={`grid ${gridClass} gap-3`}>
          {images.map((image) => (
            <figure
              key={`${image.source}-${image.id}`}
              className="min-w-0 overflow-hidden rounded-xl border border-white/[0.09] bg-[#080E16]"
            >
              <a
                href={image.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open source for ${image.title}`}
                className="block overflow-hidden"
              >
                <img
                  src={image.imageUrl}
                  alt={image.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover transition duration-500 hover:scale-[1.035]"
                />
              </a>

              <figcaption className="space-y-2 p-3">
                <p className="line-clamp-2 text-xs font-medium leading-5 text-[#E0E7ED]">
                  {image.title}
                </p>

                <p className="text-[10px] leading-4 text-[#8996A4]">
                  {image.source}
                  {image.credit ? ` · ${image.credit}` : ''}
                </p>

                {image.date && (
                  <p className="text-[10px] text-[#748393]">
                    Media date: {image.date}
                  </p>
                )}

                <p className="text-[10px] leading-4 text-[#A9D9E8]">
                  {image.license ||
                    image.licenseNote ||
                    'Check the source page for usage terms.'}
                </p>

                <a
                  href={image.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] text-[#A9D9E8] hover:text-white"
                >
                  View original source
                  <ArrowUpRight size={11} />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5">
          <p className="text-xs text-[#8996A4]">
            No verified images are currently available for this chapter.
            The scientific story is still available.
          </p>
        </div>
      )}
    </div>
  )
}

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

  /* New: Chapter-specific visual states. */
  const [chapterVisuals, setChapterVisuals] = useState({})
  const [visualsLoading, setVisualsLoading] = useState(false)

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

  const parsedStory = useMemo(
    () => splitStoryIntoChapters(story),
    [story]
  )

  const hasStructuredChapters =
    parsedStory.chapters.length > 0

  /* New: Retrieve visuals independently for all five chapters. */
  
useEffect(() => {
  if (!story) return

  let cancelled = false

  async function loadChapterVisuals() {
    // Defer state updates until the effect has completed.
    await Promise.resolve()

    if (cancelled) return

    setVisualsLoading(true)

    try {
      const results = await Promise.all(
        STORY_CHAPTERS.map(async (chapter) => {
          const visualKey = CHAPTER_VISUAL_KEYS[chapter.number]

          const result = await getScienceVisuals({
            chapter: visualKey,
            birthYear: hasBirthYear ? birthYear : undefined,
            classLevel,
            spaceMilestones,
            environmentalMilestones,
          })

          return [chapter.number, result]
        })
      )

      if (!cancelled) {
        setChapterVisuals(Object.fromEntries(results))
      }
    } catch (err) {
      console.error('Science visual retrieval failed:', err)

      if (!cancelled) {
        setChapterVisuals({})
      }
    } finally {
      if (!cancelled) {
        setVisualsLoading(false)
      }
    }
  }

  loadChapterVisuals()

  return () => {
    cancelled = true
  }
}, [
  story,
  classLevel,
  birthYear,
  hasBirthYear,
  spaceMilestones,
  environmentalMilestones,
])

  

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

## 1. The Day Your Journey Began
## 2. Earth's Changing Climate
## 3. Humanity Explores Space
## 4. Our Changing Planet
## 5. What Comes Next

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
- Keep the five chapter headings exactly as provided.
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
    <section
      id="science-story"
      className="relative space-y-6"
    >
      {/* Cinematic introduction */}
      <div className="relative isolate overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0C121B] p-6 md:p-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_15%,rgba(86,151,190,0.19),transparent_42%),radial-gradient(ellipse_at_5%_100%,rgba(71,95,139,0.13),transparent_45%)]" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 rounded-full border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.06] px-3 py-1.5">
            <Orbit size={13} className="text-[#A9D9E8]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[#A9D9E8]">
              A JOURNEY THROUGH TIME & SPACE
            </span>
          </div>

          <span className="text-xs text-[#858D97]">
            Class {classLevel} learning experience
          </span>
        </div>

        <div className="mt-8 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A9D9E8]">
            YOUR PERSONAL SCIENCE STORY
          </p>

          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
            Your Journey Through
            <span className="block text-[#A9D9E8]">
              Earth & Space
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#A2ACB8]">
            From the planet you call home to humanity's exploration
            of the cosmos, discover the scientific milestones
            connected to your lifetime.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={generateStory}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/30 bg-[#A9D9E8]/[0.12] px-5 py-3 text-sm font-semibold text-[#C8EDF7] transition hover:bg-[#A9D9E8]/[0.19] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Creating your story...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                {story ? 'Regenerate story' : 'Begin your journey'}
              </>
            )}
          </button>

          {story && (
            <a
              href="#story-chapters"
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-[#B9C3CE] transition hover:bg-white/[0.05]"
            >
              Explore chapters
              <ArrowDown size={15} />
            </a>
          )}
        </div>

        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-[11px] text-[#778493]">
          <span className="flex items-center gap-2">
            <Earth size={14} />
            Earth science
          </span>
          <span className="flex items-center gap-2">
            <Rocket size={14} />
            Space exploration
          </span>
          <span className="flex items-center gap-2">
            <BookOpen size={14} />
            Class-adaptive learning
          </span>
        </div>
      </div>

      {/* Chapter roadmap */}
      {story && hasStructuredChapters && (
        <div
          id="story-chapters"
          className="rounded-2xl border border-white/[0.08] bg-[#101721]/80 p-5 md:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A9D9E8]">
                YOUR STORY MAP
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Five chapters. One connected journey.
              </h3>
            </div>

            <span className="text-xs text-[#788594]">
              {parsedStory.chapters.length}/5 chapters
            </span>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {STORY_CHAPTERS.map((chapter) => {
              const available = parsedStory.chapters.some(
                (item) => item.number === chapter.number
              )

              return (
                <a
                  key={chapter.number}
                  href={`#story-chapter-${chapter.number}`}
                  aria-disabled={!available}
                  onClick={(event) => {
                    if (!available) event.preventDefault()
                  }}
                  className={`rounded-xl border p-3 transition ${
                    available
                      ? 'border-white/[0.09] bg-white/[0.025] hover:border-[#A9D9E8]/30 hover:bg-[#A9D9E8]/[0.05]'
                      : 'pointer-events-none border-white/[0.04] opacity-35'
                  }`}
                >
                  <p className="text-[10px] font-semibold tracking-widest text-[#A9D9E8]">
                    CHAPTER {chapter.number}
                  </p>
                  <p className="mt-2 text-xs font-medium leading-5 text-[#D8E0E8]">
                    {chapter.shortTitle}
                  </p>
                </a>
              )
            })}
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#101721]/80 p-6">
          <div className="flex items-center gap-3 text-sm text-[#B9DCE8]">
            <RefreshCw size={17} className="animate-spin" />
            Preparing your science story...
          </div>

          <p className="text-xs leading-6 text-[#7E8B99]">
            Connecting the available climate observations and
            historical milestones. This may take a little time.
          </p>

          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#A9D9E8]/50" />
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/20 bg-red-500/[0.06] p-5"
        >
          <p className="text-sm font-medium text-red-300">
            We couldn't create your story.
          </p>
          <p className="mt-2 text-sm leading-6 text-red-200/75">
            {error}
          </p>
          <button
            type="button"
            onClick={generateStory}
            disabled={loading}
            className="mt-4 flex items-center gap-2 text-sm text-[#A9D9E8] hover:text-white"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      )}

      {/* Generated story */}
      {story && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#A9D9E8]">
              <Sparkles size={15} />
              AI-GENERATED SCIENCE STORY
            </div>

            <span className="rounded-full border border-white/[0.09] px-3 py-1 text-[10px] text-[#8E9AA8]">
              CLASS {classLevel}
            </span>
          </div>

          {/* Optional introduction before chapter one */}
          {parsedStory.introduction && hasStructuredChapters && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#111923] p-5 md:p-7">
              <MarkdownContent>
                {parsedStory.introduction}
              </MarkdownContent>
            </div>
          )}

          {hasStructuredChapters ? (
            parsedStory.chapters.map((chapter) => {
              const Icon = chapter.icon

              return (
                <article
                  key={chapter.number}
                  id={`story-chapter-${chapter.number}`}
                  className="group relative scroll-mt-8 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101721]"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${chapter.theme} opacity-90`}
                  />

                  <div className="relative p-5 md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.10] bg-white/[0.045]"
                          style={{ color: chapter.accent }}
                        >
                          <Icon size={23} strokeWidth={1.7} />
                        </div>

                        <div>
                          <p
                            className="text-[10px] font-semibold tracking-[0.18em]"
                            style={{ color: chapter.accent }}
                          >
                            CHAPTER {chapter.number}
                          </p>
                          <h3 className="mt-1 text-lg font-semibold leading-snug text-white md:text-xl">
                            {chapter.title}
                          </h3>
                        </div>
                      </div>

                      <span className="text-2xl font-light text-white/[0.13]">
                        {chapter.number}
                      </span>
                    </div>

                    <p className="mb-5 mt-4 text-xs text-[#8493A2]">
                      {chapter.description}
                    </p>

                    {/* New: Chapter-specific dynamic imagery */}
                    <ChapterVisuals
                      visuals={chapterVisuals[chapter.number]}
                      loading={visualsLoading}
                      classLevel={classLevel}
                      birthYear={hasBirthYear ? birthYear : null}
                    />

                    <div className="border-t border-white/[0.08] pt-5">
                      {chapter.content ? (
                        <MarkdownContent>
                          {chapter.content}
                        </MarkdownContent>
                      ) : (
                        <p className="text-sm text-[#8996A4]">
                          No content was returned for this chapter.
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              )
            })
          ) : (
            /* Fallback if the AI does not follow the chapter format */
            <article className="rounded-2xl border border-white/[0.09] bg-[#101721] p-5 md:p-8">
              <MarkdownContent>{story}</MarkdownContent>
            </article>
          )}

          <div className="rounded-2xl border border-white/[0.08] bg-[#0D141D] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A9D9E8]">
              <BookOpen size={15} />
              ABOUT THIS STORY
            </div>

            <p className="mt-3 text-xs leading-6 text-[#82909E]">
              This AI-generated educational narrative uses the
              supplied historical climate observations and milestone
              information. Scientific interpretations should be
              checked against the original sources. Historical
              observations are not live measurements or predictions.
            </p>

            <button
              type="button"
              onClick={generateStory}
              disabled={loading}
              className="mt-5 flex items-center gap-2 rounded-lg border border-white/[0.10] px-4 py-2.5 text-xs font-medium text-[#B9C8D5] transition hover:border-[#A9D9E8]/30 hover:text-[#A9D9E8] disabled:opacity-40"
            >
              <RefreshCw size={14} />
              Generate another version
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default AIScienceStory
