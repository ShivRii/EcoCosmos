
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
    keywords: [
      'earth', 'globe', 'planet', 'blue marble',
      'continent', 'atmosphere', 'world',
    ],
  },
  climate: {
    topic: 'climate glaciers global warming',
    child: 'global warming melting glacier cartoon educational illustration',
    intermediate: 'climate change glacier retreat comparison educational diagram',
    advanced: 'glacier retreat climate research satellite scientific visualization',
    keywords: [
      'climate', 'glacier', 'ice sheet', 'melting ice',
      'global warming', 'greenhouse', 'temperature',
      'sea level', 'drought', 'carbon',
    ],
  },
  space: {
    topic: 'space exploration spacecraft planets missions',
    child: 'cartoon planets astronauts solar system rocket educational illustration',
    intermediate: 'space exploration spacecraft planetary mission educational diagram',
    advanced: 'NASA planetary mission spacecraft scientific imagery',
    keywords: [
      'space', 'astronaut', 'rocket', 'spacecraft',
      'satellite', 'solar system', 'orbit', 'telescope',
      'mars', 'moon', 'saturn', 'jupiter', 'galaxy',
      'planetary mission',
    ],
  },
  planet: {
    topic: 'Earth oceans forests biodiversity ecosystems',
    child: 'cartoon Earth ocean coral reef rainforest educational illustration',
    intermediate: 'ocean ecosystems rainforest biodiversity educational diagram',
    advanced: 'Earth biodiversity ocean ecosystem scientific visualization',
    keywords: [
      'ocean', 'coral', 'reef', 'forest', 'rainforest',
      'ecosystem', 'biodiversity', 'wildlife', 'marine',
      'wetland', 'habitat',
    ],
  },
  future: {
    topic: 'renewable energy climate adaptation sustainable cities climate projections',
    child: 'solar panels wind turbines clean energy sustainable Earth educational illustration',
    intermediate: 'renewable energy sustainable cities climate change adaptation educational diagram',
    advanced: 'climate projections renewable energy carbon capture Earth system scientific visualization',
    keywords: [
      'renewable energy',
      'renewable',
      'solar energy',
      'solar panels',
      'photovoltaic',
      'wind energy',
      'wind turbines',
      'wind power',
      'clean energy',
      'sustainable city',
      'sustainable cities',
      'sustainability',
      'climate projection',
      'climate projections',
      'climate scenario',
      'climate adaptation',
      'climate mitigation',
      'carbon capture',
      'electric vehicle',
      'electric vehicles',
      'ecosystem restoration',
      'forest restoration',
      'reforestation',
      'ocean conservation',
      'energy storage',
      'battery storage',
      'hydroelectric',
      'geothermal energy',
      'green technology',
      'energy transition',
      'climate action',
      'environmental conservation',
    ],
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

function getImageScore(image, chapter) {
  const keywords = CHAPTER_CONFIG[chapter].keywords

  const text = [
    image?.title || '',
    image?.description || '',
  ]
    .join(' ')
    .toLowerCase()
    .replace(/[_-]/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return keywords.reduce((score, keyword) => {
    const normalizedKeyword = keyword.toLowerCase()
    return score + (text.includes(normalizedKeyword) ? 1 : 0)
  }, 0)
}

function filterAndRankImages(images, chapter) {
  return images
    .filter((image) => (
      image?.imageUrl &&
      image?.pageUrl &&
      getImageScore(image, chapter) > 0
    ))
    .map((image) => ({
      image,
      score: getImageScore(image, chapter),
    }))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.image)
}

function uniqueImages(images) {
  const seen = new Set()

  return images.filter((image) => {
    const key = image.imageUrl.split('?')[0]

    if (seen.has(key)) return false

    seen.add(key)
    return true
  })
}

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

  const pixabayQuery = config.child

  if (chapterId === 'space' && spaceMilestones.length > 0) {
    const relevantMissions = spaceMilestones
      .filter(
        (item) =>
          !birthYear || Number(item.year) >= Number(birthYear)
      )
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantMissions.length > 0) {
      nasaQuery = `${nasaQuery} ${relevantMissions.join(' ')}`
    }
  }

  if (chapterId === 'planet' && environmentalMilestones.length > 0) {
    const relevantEvents = environmentalMilestones
      .filter(
        (item) =>
          !birthYear || Number(item.year) >= Number(birthYear)
      )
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

  const orderedProviders =
    selectedClass === '5'
      ? ['pixabay', 'wikimedia', 'nasa']
      : ['nasa', 'wikimedia']

  const orderedImages = orderedProviders.flatMap((provider) =>
    filterAndRankImages(providerImages[provider] || [], chapterId)
  )

  const images = uniqueImages(orderedImages)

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
