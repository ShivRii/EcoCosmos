
import {
  searchNASAImages,
  searchWikimediaImages,
} from './scienceMedia'

const CHAPTER_CONFIG = {
  beginning: {
    nasa: 'Earth from space',
    wikimedia: 'Earth planet from space',
  },
  climate: {
    nasa: 'Earth climate glaciers atmosphere',
    wikimedia: 'climate change glacier retreat',
  },
  space: {
    nasa: 'space exploration spacecraft planetary missions',
    wikimedia: 'space exploration spacecraft',
  },
  planet: {
    nasa: 'Earth oceans forests biodiversity',
    wikimedia: 'ocean coral reef rainforest biodiversity',
  },
  future: {
    nasa: 'Earth climate future visualization',
    wikimedia: 'climate change scientific visualization',
  },
}

const CLASS_VISUAL_SETTINGS = {
  5: {
    mode: 'simple',
    annotations: 'minimal',
    emphasis: 'recognition',
  },
  9: {
    mode: 'exploratory',
    annotations: 'moderate',
    emphasis: 'comparison',
  },
  11: {
    mode: 'analytical',
    annotations: 'detailed',
    emphasis: 'scientific-analysis',
  },
}

function normalizeClass(classLevel) {
  const level = String(classLevel || '9')
  return CLASS_VISUAL_SETTINGS[level] ? level : '9'
}

function normalizeChapter(chapter) {
  return CHAPTER_CONFIG[chapter] ? chapter : 'beginning'
}

function uniqueImages(images) {
  const seen = new Set()

  return images.filter((image) => {
    if (!image?.imageUrl || !image?.pageUrl) return false
    if (seen.has(image.imageUrl)) return false

    seen.add(image.imageUrl)
    return true
  })
}

/**
 * Fetch real public imagery for an individual story chapter.
 * Provider failures do not prevent results from the other provider.
 */
export async function getScienceVisuals({
  chapter,
  birthYear,
  classLevel,
  spaceMilestones = [],
  environmentalMilestones = [],
}) {
  const chapterId = normalizeChapter(chapter)
  const config = CHAPTER_CONFIG[chapterId]
  const selectedClass = normalizeClass(classLevel)

  let nasaQuery = config.nasa
  let wikimediaQuery = config.wikimedia

  // Use real mission names when searching the space chapter.
  if (chapterId === 'space' && spaceMilestones.length > 0) {
    const relevantMissions = spaceMilestones
      .filter((item) => {
        return !birthYear || Number(item.year) >= Number(birthYear)
      })
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantMissions.length > 0) {
      nasaQuery = relevantMissions.join(' ')
    }
  }

  // Use actual environmental milestone names where available.
  if (chapterId === 'planet' && environmentalMilestones.length > 0) {
    const relevantEvents = environmentalMilestones
      .filter((item) => {
        return !birthYear || Number(item.year) >= Number(birthYear)
      })
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantEvents.length > 0) {
      wikimediaQuery = `${wikimediaQuery} ${relevantEvents.join(' ')}`
    }
  }

  const [nasaResult, wikimediaResult] = await Promise.allSettled([
    searchNASAImages(nasaQuery, { limit: 6 }),
    searchWikimediaImages(wikimediaQuery, { limit: 6 }),
  ])

  const nasaImages =
    nasaResult.status === 'fulfilled' ? nasaResult.value : []

  const wikimediaImages =
    wikimediaResult.status === 'fulfilled' ? wikimediaResult.value : []

  const images = uniqueImages([
    ...nasaImages,
    ...wikimediaImages,
  ])

  return {
    chapter: chapterId,
    birthYear: Number.isInteger(Number(birthYear))
      ? Number(birthYear)
      : null,
    classLevel: selectedClass,
    visualSettings: CLASS_VISUAL_SETTINGS[selectedClass],
    images,
    sources: {
      nasa: nasaResult.status,
      wikimedia: wikimediaResult.status,
    },
    hasImages: images.length > 0,
  }
}
