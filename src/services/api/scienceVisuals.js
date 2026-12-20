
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
    topic: 'Earth oceans forests ecosystems biodiversity',
    child: 'cartoon Earth ocean coral reef rainforest educational illustration',
    intermediate: 'ocean rainforest wildlife ecosystem biodiversity',
    advanced: 'Earth ocean forest biodiversity ecosystem research',
    keywords: [
      'ocean', 'oceans', 'sea', 'coral', 'reef',
      'forest', 'forests', 'rainforest', 'trees',
      'ecosystem', 'ecosystems', 'biodiversity',
      'wildlife', 'marine', 'wetland', 'habitat',
      'animal', 'species', 'plant', 'plants',
      'mangrove', 'nature', 'conservation',
      'vegetation', 'aquatic', 'environment',
    ],
  },
  future: {
    topic: 'renewable energy solar wind sustainable environment',
    child: 'solar panels wind turbines clean energy sustainable Earth educational illustration',
    intermediate: 'renewable energy sustainable cities climate adaptation',
    advanced: 'renewable energy climate projections carbon capture Earth systems',
    keywords: [
      'renewable energy', 'renewable',
      'solar energy', 'solar panels', 'solar power',
      'photovoltaic', 'wind energy', 'wind turbines',
      'wind power', 'clean energy',
      'sustainable city', 'sustainable cities',
      'sustainability', 'climate projection',
      'climate projections', 'climate scenario',
      'climate adaptation', 'climate mitigation',
      'carbon capture', 'electric vehicle',
      'electric vehicles', 'ecosystem restoration',
      'forest restoration', 'reforestation',
      'ocean conservation', 'energy storage',
      'battery storage', 'hydroelectric',
      'geothermal energy', 'green technology',
      'energy transition', 'climate action',
      'environmental conservation',
    ],
  },
}

// Birth-year-related environmental subjects.
// Queries are deliberately short to avoid overly restrictive searches.
const MILESTONE_VISUALS = [
  {
    title: 'Stockholm Conference',
    query: 'environmental pollution conservation',
    pixabayQuery: 'environment pollution',
    keywords: [
      'pollution', 'environment', 'conservation',
      'environmental protection', 'human environment',
    ],
  },
  {
    title: 'Montreal Protocol',
    query: 'ozone layer atmosphere',
    pixabayQuery: 'ozone atmosphere',
    keywords: [
      'ozone', 'atmosphere', 'ozone layer',
      'chlorofluorocarbon', 'CFC',
    ],
  },
  {
    title: 'Rio Earth Summit',
    query: 'rainforest biodiversity ecosystem',
    pixabayQuery: 'rainforest biodiversity',
    keywords: [
      'rainforest', 'forest', 'biodiversity',
      'ecosystem', 'sustainable development',
    ],
  },
  {
    title: 'Kyoto Protocol Adopted',
    query: 'greenhouse gas carbon emissions',
    pixabayQuery: 'carbon emissions',
    keywords: [
      'greenhouse', 'carbon', 'emission',
      'climate', 'global warming',
    ],
  },
  {
    title: 'Paris Agreement Adopted',
    query: 'climate change renewable energy',
    pixabayQuery: 'climate change',
    keywords: [
      'climate', 'renewable', 'global warming',
      'solar', 'wind energy', 'carbon',
    ],
  },
  {
    title: 'Kigali Amendment',
    query: 'refrigerant cooling greenhouse gas',
    pixabayQuery: 'refrigeration cooling',
    keywords: [
      'refrigerant', 'refrigeration', 'cooling',
      'hydrofluorocarbon', 'HFC', 'greenhouse',
    ],
  },
]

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

function getRelevantMilestone(birthYear, milestones) {
  const year = Number(birthYear)

  if (!Number.isInteger(year) || !milestones.length) {
    return null
  }

  return milestones.reduce((closest, current) => {
    if (!closest) return current

    return Math.abs(Number(current.year) - year) <
      Math.abs(Number(closest.year) - year)
      ? current
      : closest
  }, null)
}

function getImageScore(image, chapter, extraKeywords = []) {
  const keywords = [
    ...CHAPTER_CONFIG[chapter].keywords,
    ...extraKeywords,
  ]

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
    return score + (text.includes(keyword.toLowerCase()) ? 1 : 0)
  }, 0)
}

function filterAndRankImages(images, chapter, extraKeywords = []) {
  return images
    .filter((image) => (
      image?.imageUrl &&
      image?.pageUrl &&
      getImageScore(image, chapter, extraKeywords) > 0
    ))
    .map((image) => ({
      image,
      score: getImageScore(image, chapter, extraKeywords),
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

  const validBirthYear = Number.isInteger(Number(birthYear))
    ? Number(birthYear)
    : null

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
          !validBirthYear || Number(item.year) >= validBirthYear
      )
      .slice(0, 2)
      .map((item) => item.title)

    if (relevantMissions.length > 0) {
      nasaQuery = `${nasaQuery} ${relevantMissions.join(' ')}`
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

  // Add birth-year-related imagery only for Chapter 4.
  if (
    chapterId === 'planet' &&
    validBirthYear &&
    environmentalMilestones.length > 0
  ) {
    const selectedMilestone = getRelevantMilestone(
      validBirthYear,
      environmentalMilestones
    )

    const milestoneVisual = MILESTONE_VISUALS.find(
      (item) => item.title === selectedMilestone?.title
    )

    if (milestoneVisual) {
      const contextualProviders =
        selectedClass === '5'
          ? [
              [
                'pixabay',
                () => searchPixabayImages(
                  milestoneVisual.pixabayQuery,
                  { limit: 8 }
                ),
              ],
              [
                'wikimedia',
                () => searchWikimediaImages(
                  milestoneVisual.query,
                  { limit: 8 }
                ),
              ],
              [
                'nasa',
                () => searchNASAImages(
                  milestoneVisual.query,
                  { limit: 8 }
                ),
              ],
            ]
          : [
              [
                'nasa',
                () => searchNASAImages(
                  milestoneVisual.query,
                  { limit: 8 }
                ),
              ],
              [
                'wikimedia',
                () => searchWikimediaImages(
                  milestoneVisual.query,
                  { limit: 8 }
                ),
              ],
            ]

      const contextualResults = await Promise.allSettled(
        contextualProviders.map(([, search]) => search())
      )

      contextualResults.forEach((result, index) => {
        const provider = contextualProviders[index][0]

        sources[`${provider}BirthYear`] = result.status

        if (result.status === 'fulfilled') {
          providerImages[provider] = [
            ...(providerImages[provider] || []),
            ...result.value,
          ]
        }
      })
    }
  }

  // Chapter 4 fallback for Class 9 and 11.
  if (chapterId === 'planet' && selectedClass !== '5') {
    const fallbackTasks = []

    if (
      filterAndRankImages(providerImages.nasa || [], chapterId).length === 0
    ) {
      fallbackTasks.push([
        'nasa',
        () => searchNASAImages('ocean', { limit: 8 }),
      ])
    }

    if (
      filterAndRankImages(providerImages.wikimedia || [], chapterId).length === 0
    ) {
      fallbackTasks.push([
        'wikimedia',
        () => searchWikimediaImages('ocean ecosystem', { limit: 8 }),
      ])
    }

    const fallbackResults = await Promise.allSettled(
      fallbackTasks.map(([, search]) => search())
    )

    fallbackResults.forEach((result, index) => {
      const provider = fallbackTasks[index][0]

      sources[`${provider}Fallback`] = result.status

      if (result.status === 'fulfilled') {
        providerImages[provider] = [
          ...(providerImages[provider] || []),
          ...result.value,
        ]
      }
    })
  }

  const orderedProviders =
    selectedClass === '5'
      ? ['pixabay', 'wikimedia', 'nasa']
      : ['nasa', 'wikimedia']

  const orderedImages = orderedProviders.flatMap((provider) =>
    filterAndRankImages(
      providerImages[provider] || [],
      chapterId,
      chapterId === 'planet' && validBirthYear
        ? (
            MILESTONE_VISUALS.find(
              (item) => item.title === getRelevantMilestone(
                validBirthYear,
                environmentalMilestones
              )?.title
            )?.keywords || []
          )
        : []
    )
  )

  const images = uniqueImages(orderedImages)

  return {
    chapter: chapterId,
    birthYear: validBirthYear,
    classLevel: selectedClass,
    visualSettings: CLASS_VISUAL_SETTINGS[selectedClass],
    images,
    sources,
    hasImages: images.length > 0,
  }
}
