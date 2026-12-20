
import {
  searchNASAImages,
  searchWikimediaImages,
  searchPixabayImages,
} from './scienceMedia'

const CHAPTER_CONFIG = {
  beginning: {
    topic: 'Earth planet origin from space',
    child: 'Earth globe planet cartoon educational illustration',
    intermediate: 'Earth from space atmosphere continents educational diagram',
    advanced: 'Earth observation satellite global systems scientific visualization',
  },
  climate: {
    topic: 'climate glaciers global warming',
    child: 'global warming melting glacier cartoon educational illustration',
    intermediate: 'climate change glacier retreat comparison educational diagram',
    advanced: 'glacier retreat climate research satellite scientific visualization',
  },
  space: {
    topic: 'space exploration spacecraft planets missions',
    child: 'cartoon planets astronauts solar system rocket educational illustration',
    intermediate: 'space exploration spacecraft planetary mission educational diagram',
    advanced: 'NASA planetary mission spacecraft scientific imagery',
  },
  planet: {
    topic: 'Earth oceans forests biodiversity ecosystems',
    child: 'cartoon Earth ocean coral reef rainforest educational illustration',
    intermediate: 'ocean ecosystems rainforest biodiversity educational diagram',
    advanced: 'Earth biodiversity ocean ecosystem scientific visualization',
  },
  future: {
    topic: 'Earth future climate scientific visualization',
    child: 'Earth future climate cartoon educational illustration',
    intermediate: 'future climate scenarios educational scientific diagram',
    advanced: 'climate projections Earth system scientific visualization',
  },
}

const CLASS_VISUAL_SETTINGS = {
  5: {
    mode: 'simple',
    annotations: 'minimal',
    emphasis: 'recognition',
    visualStyle: 'illustrated',
  },
  9: {
    mode: 'exploratory',
    annotations: 'moderate',
    emphasis: 'comparison',
    visualStyle: 'educational-realistic',
  },
  11: {
    mode: 'analytical',
    annotations: 'detailed',
    emphasis: 'scientific-analysis',
    visualStyle: 'scientific',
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

    const key = image.imageUrl.split('?')[0]

    if (seen.has(key)) return false

    seen.add(key)
    return true
  })
}

function shuffleImages(images) {
  const shuffled = [...images]

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

function isRelevantPixabayImage(image, chapter) {
  const text = `${image.title || ''} ${image.description || ''}`.toLowerCase()

  const keywords = {
    beginning: ['earth', 'globe', 'planet', 'world'],
    climate: ['climate', 'glacier', 'global warming', 'environment', 'ice'],
    space: ['space', 'planet', 'astronaut', 'rocket', 'solar', 'saturn', 'galaxy'],
    planet: ['earth', 'ocean', 'coral', 'reef', 'forest', 'rainforest', 'biodiversity'],
    future: ['earth', 'climate', 'environment', 'future', 'planet', 'warming'],
  }

  return keywords[chapter].some((keyword) => text.includes(keyword))
}

/**
 * Retrieves class-adaptive public science imagery.
 * Class 5 prioritizes Pixabay illustrations.
 * Classes 9 and 11 prioritize NASA and Wikimedia.
 */
export async function getScienceVisuals({
  chapter,
  birthYear,
  classLevel,
  spaceMilestones = [],
  environmentalMilestones = [],
}) {
  const chapterId = normalizeChapter(chapter)
  const selectedClass = normalizeClass(classLevel)
  const config = CHAPTER_CONFIG[chapterId]

  let nasaQuery = config.topic
  let wikimediaQuery =
    selectedClass === '5'
      ? config.child
      : selectedClass === '11'
        ? config.advanced
        : config.intermediate

  let pixabayQuery = config.child

  if (chapterId === 'space' && spaceMilestones.length > 0) {
    const relevantMissions = spaceMilestones
      .filter((item) => !birthYear || Number(item.year) >= Number(birthYear))
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantMissions.length > 0) {
      nasaQuery = `${nasaQuery} ${relevantMissions.join(' ')}`
    }
  }

  if (chapterId === 'planet' && environmentalMilestones.length > 0) {
    const relevantEvents = environmentalMilestones
      .filter((item) => !birthYear || Number(item.year) >= Number(birthYear))
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantEvents.length > 0) {
      wikimediaQuery = `${wikimediaQuery} ${relevantEvents.join(' ')}`
    }
  }

  const providers =
    selectedClass === '5'
      ? [
          ['pixabay', () => searchPixabayImages(pixabayQuery, { limit: 12 })],
          ['wikimedia', () => searchWikimediaImages(wikimediaQuery, { limit: 8 })],
          ['nasa', () => searchNASAImages(nasaQuery, { limit: 6 })],
        ]
      : [
          ['nasa', () => searchNASAImages(nasaQuery, { limit: 8 })],
          ['wikimedia', () => searchWikimediaImages(wikimediaQuery, { limit: 8 })],
        ]

  const results = await Promise.allSettled(
    providers.map(([, search]) => search())
  )

  const providerImages = {}
  const sources = {}

  results.forEach((result, index) => {
    const provider = providers[index][0]

    sources[provider] = result.status

    providerImages[provider] =
      result.status === 'fulfilled' ? result.value : []
  })

  let orderedImages

  if (selectedClass === '5') {
    const pixabayImages = providerImages.pixabay.filter((image) =>
      isRelevantPixabayImage(image, chapterId)
    )

    const wikimediaImages = providerImages.wikimedia
    const nasaImages = providerImages.nasa

    orderedImages = [
      ...pixabayImages,
      ...wikimediaImages,
      ...nasaImages,
    ]
  } else {
    orderedImages = [
      ...providerImages.nasa,
      ...providerImages.wikimedia,
    ]
  }

  const images = shuffleImages(uniqueImages(orderedImages))

  return {
    chapter: chapterId,
    birthYear: Number.isInteger(Number(birthYear))
      ? Number(birthYear)
      : null,
    classLevel: selectedClass,
    visualSettings: CLASS_VISUAL_SETTINGS[selectedClass],
    images,
    sources,
    hasImages: images.length > 0,
  }
}
