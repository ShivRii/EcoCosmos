
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'openai/gpt-oss-120b'

const CLASS_INSTRUCTIONS = {
  5: 'Use simple English, short sentences and everyday examples.',
  9: 'Use intermediate scientific terminology, definitions and cause-and-effect reasoning.',
  11: 'Use detailed scientific explanations, mechanisms and analytical reasoning.',
}

const ALLOWED_TOPICS = [
  'Earth Science',
  'Climate Science',
  'Atmospheric Science',
  'Environmental Science',
  'Astronomy',
  'Space Science',
  'Orbital Mechanics',
  'Solar Physics',
]

function validateContext(context) {
  if (!context || typeof context !== 'object' || Array.isArray(context)) {
    return null
  }

  const performance = context.performance || {}

  const validPerformance = (items) =>
    Array.isArray(items) &&
    items.length <= ALLOWED_TOPICS.length &&
    items.every(
      (item) =>
        item &&
        ALLOWED_TOPICS.includes(item.topic) &&
        Number.isInteger(item.attempted) &&
        item.attempted >= 0 &&
        item.attempted <= 1000 &&
        Number.isInteger(item.correct) &&
        item.correct >= 0 &&
        item.correct <= item.attempted &&
        Number.isFinite(item.accuracy) &&
        item.accuracy >= 0 &&
        item.accuracy <= 100
    )

  const weakTopics = performance.weakTopics ?? []
  const developingTopics = performance.developingTopics ?? []
  const strongTopics = performance.strongTopics ?? []
  const insufficientData = performance.insufficientData ?? []

  if (
    !validPerformance(weakTopics) ||
    !validPerformance(developingTopics) ||
    !validPerformance(strongTopics) ||
    !validPerformance(insufficientData)
  ) {
    return null
  }

  const student = context.student || {}

  if (
    student.explanationStyle !== undefined &&
    (typeof student.explanationStyle !== 'string' ||
      student.explanationStyle.length > 300)
  ) {
    return null
  }

  return {
    student: {
      classLevel: student.classLevel,
      learningLevel: student.learningLevel,
      explanationStyle: student.explanationStyle,
      vocabulary: student.vocabulary,
      scienceDepth: student.scienceDepth,
      exampleStyle: student.exampleStyle,
      recommendationStyle: student.recommendationStyle,
    },
    performance: {
      weakTopics,
      developingTopics,
      strongTopics,
      insufficientData,
    },
    availableScientificData: context.availableScientificData || {},
  }
}

function validatePlan(data) {
  if (
    !data ||
    !data.discovery ||
    typeof data.discovery.title !== 'string' ||
    typeof data.discovery.description !== 'string' ||
    typeof data.discovery.topic !== 'string' ||
    !ALLOWED_TOPICS.includes(data.discovery.topic) ||
    !Array.isArray(data.recommendations) ||
    data.recommendations.length !== 3 ||
    !data.activity ||
    typeof data.activity.title !== 'string' ||
    typeof data.activity.instructions !== 'string'
  ) {
    return null
  }

  if (
    data.discovery.title.length > 150 ||
    data.discovery.description.length > 1200 ||
    data.activity.title.length > 150 ||
    data.activity.instructions.length > 1000
  ) {
    return null
  }

  const recommendations = data.recommendations.map((item) => {
    if (
      !item ||
      typeof item.topic !== 'string' ||
      !ALLOWED_TOPICS.includes(item.topic) ||
      typeof item.reason !== 'string' ||
      !item.reason.trim() ||
      item.reason.length > 500
    ) {
      return null
    }

    return {
      topic: item.topic,
      reason: item.reason.trim(),
    }
  })

  if (
    recommendations.some((item) => item === null) ||
    new Set(recommendations.map((item) => item.topic)).size !== 3
  ) {
    return null
  }

  return {
    discovery: {
      title: data.discovery.title.trim(),
      description: data.discovery.description.trim(),
      topic: data.discovery.topic,
    },
    recommendations,
    activity: {
      title: data.activity.title.trim(),
      instructions: data.activity.instructions.trim(),
    },
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed.',
    })
  }

  const apiKey = process.env.GROQ_API_KEY

  if (!apiKey) {
    return res.status(503).json({
      error: 'AI learning service is not configured.',
    })
  }

  const { classLevel, context } = req.body || {}
  const selectedClass = String(classLevel)

  if (!CLASS_INSTRUCTIONS[selectedClass]) {
    return res.status(400).json({
      error: 'Please provide a valid class level: 5, 9 or 11.',
    })
  }

  const validatedContext = validateContext(context)

  if (!validatedContext) {
    return res.status(400).json({
      error: 'Invalid learning context.',
    })
  }

  const systemPrompt = `
You are the EcoCosmos Personalised Science Learning Curator.

Create a useful daily learning plan for a school student.

STUDENT LEVEL:
${CLASS_INSTRUCTIONS[selectedClass]}

STUDENT CONTEXT:
${JSON.stringify(validatedContext)}

YOUR TASK:

1. Create one interesting science discovery or educational concept.
2. Recommend exactly three distinct science topics.
3. Explain why each topic is recommended.
4. Suggest one practical learning activity.

PERSONALISATION RULES:

- Adapt vocabulary, scientific depth and examples to the student's class.
- Prioritise weak topics when sufficient quiz evidence exists.
- Also recommend topics that develop curiosity and scientific understanding.
- Do not label a topic weak without sufficient performance data.
- Never invent quiz scores, student performance or scientific observations.
- Do not assume that a student has mastered a topic from insufficient attempts.
- Use only the supplied scientific observations when discussing current data.
- Never fabricate current AQI, temperature, asteroid or solar activity values.
- Clearly distinguish model estimates from direct measurements.
- If scientific data is unavailable, provide an educational concept instead.
- Do not claim that a concept is a newly discovered or live event.
- Avoid repeating the same recommendation three times.
- Keep explanations scientifically accurate and appropriate for the class.

OUTPUT RULES:

Return ONLY valid JSON.
No Markdown or code fences.

Use exactly this structure:

{
  "discovery": {
    "title": "Discovery title",
    "description": "Student-friendly scientific explanation.",
    "topic": "Climate Science"
  },
  "recommendations": [
    {
      "topic": "Climate Science",
      "reason": "Why this topic is recommended."
    },
    {
      "topic": "Astronomy",
      "reason": "Why this topic is recommended."
    },
    {
      "topic": "Solar Physics",
      "reason": "Why this topic is recommended."
    }
  ],
  "activity": {
    "title": "Activity title",
    "instructions": "A practical learning activity."
  }
}
`

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: `Create today's personalised learning plan for Class ${selectedClass}.`,
          },
        ],
        max_completion_tokens: 2500,
        reasoning_effort: 'medium',
      }),
      signal: AbortSignal.timeout(30000),
    })

    if (!response.ok) {
      if (response.status === 429) {
        return res.status(429).json({
          error: 'AI request limit reached. Please try again later.',
        })
      }

      if ([401, 403].includes(response.status)) {
        return res.status(503).json({
          error: 'AI service authentication failed.',
        })
      }

      return res.status(502).json({
        error: 'AI learning provider is temporarily unavailable.',
      })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (typeof content !== 'string' || !content.trim()) {
      return res.status(502).json({
        error: 'AI returned an empty learning plan.',
      })
    }

    let parsedPlan

    try {
      const cleanedContent = content
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/, '')
        .trim()

      parsedPlan = JSON.parse(cleanedContent)
    } catch {
      return res.status(502).json({
        error: 'AI returned an invalid learning plan format.',
      })
    }

    const plan = validatePlan(parsedPlan)

    if (!plan) {
      return res.status(502).json({
        error: 'AI learning plan failed validation.',
      })
    }

    return res.status(200).json({
      plan,
      classLevel: selectedClass,
      model: GROQ_MODEL,
      source: 'AI-generated',
    })
  } catch (error) {
    const isTimeout = error.name === 'TimeoutError'

    return res.status(isTimeout ? 504 : 502).json({
      error: isTimeout
        ? 'Learning plan generation timed out.'
        : 'Unable to connect to the AI learning service.',
    })
  }
}
