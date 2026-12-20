
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'openai/gpt-oss-120b'

const CLASS_INSTRUCTIONS = {
  5: `Class 5: Use simple English, short sentences and everyday examples. Test basic understanding.`,
  9: `Class 9: Use intermediate scientific terminology, definitions, comparisons and cause-and-effect reasoning.`,
  11: `Class 11: Use scientifically rigorous questions involving mechanisms, principles, Physics, Chemistry and quantitative reasoning where appropriate.`,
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

const ALLOWED_DIFFICULTIES = ['easy', 'medium', 'hard']

function validateQuestions(data) {
  if (
    !data ||
    !Array.isArray(data.questions) ||
    data.questions.length !== 5
  ) {
    return null
  }

  const questions = data.questions.map((item, index) => {
    if (
      !item ||
      typeof item.question !== 'string' ||
      item.question.trim().length < 10 ||
      item.question.length > 500 ||
      !ALLOWED_TOPICS.includes(item.topic) ||
      !Array.isArray(item.options) ||
      item.options.length !== 4 ||
      !item.options.every(
        (option) =>
          typeof option === 'string' &&
          option.trim().length > 0 &&
          option.length <= 250
      ) ||
      new Set(item.options.map((option) => option.trim().toLowerCase())).size !== 4 ||
      !Number.isInteger(item.correctAnswerIndex) ||
      item.correctAnswerIndex < 0 ||
      item.correctAnswerIndex > 3 ||
      typeof item.explanation !== 'string' ||
      !item.explanation.trim() ||
      item.explanation.length > 1200 ||
      !ALLOWED_DIFFICULTIES.includes(item.difficulty)
    ) {
      return null
    }

    return {
      id: `ai-${Date.now()}-${index}`,
      topic: item.topic,
      question: item.question.trim(),
      options: item.options.map((option) => option.trim()),
      correctAnswerIndex: item.correctAnswerIndex,
      explanation: item.explanation.trim(),
      difficulty: item.difficulty,
      source: 'AI-generated',
    }
  })

  if (questions.some((question) => question === null)) {
    return null
  }

  return questions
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
      error: 'AI quiz service is not configured.',
    })
  }

  const {
    classLevel,
    difficulty = 'medium',
    topics = [],
    previousQuestionIds = [],
  } = req.body || {}

  const selectedClass = String(classLevel)

  if (!CLASS_INSTRUCTIONS[selectedClass]) {
    return res.status(400).json({
      error: 'Please provide a valid class level: 5, 9 or 11.',
    })
  }

  if (!ALLOWED_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({
      error: 'Invalid quiz difficulty.',
    })
  }

  if (
    !Array.isArray(topics) ||
    topics.length > ALLOWED_TOPICS.length ||
    !topics.every((topic) => ALLOWED_TOPICS.includes(topic))
  ) {
    return res.status(400).json({
      error: 'Invalid quiz topics.',
    })
  }

  if (
    !Array.isArray(previousQuestionIds) ||
    previousQuestionIds.length > 50 ||
    !previousQuestionIds.every(
      (id) => typeof id === 'string' && id.length <= 100
    )
  ) {
    return res.status(400).json({
      error: 'Invalid previous question history.',
    })
  }

  const selectedTopics = topics.length
    ? topics.join(', ')
    : ALLOWED_TOPICS.join(', ')

  const excludedIds = previousQuestionIds.length
    ? previousQuestionIds.join(', ')
    : 'None supplied'

  const systemPrompt = `
You are the EcoCosmos Daily Science Quiz Generator.

Generate exactly 5 original multiple-choice science questions.

STUDENT LEVEL:
${CLASS_INSTRUCTIONS[selectedClass]}

DIFFICULTY: ${difficulty}

ALLOWED TOPICS:
${selectedTopics}

SCIENTIFIC RULES:
1. Every question must be scientifically accurate.
2. Use established scientific facts and principles.
3. Never invent scientific observations, live events, measurements or statistics.
4. Do not pretend to have accessed NASA or other live datasets.
5. Do not create questions that depend on missing or current data.
6. Each question must have exactly four distinct answer options.
7. Exactly one option must be correct.
8. The explanation must clearly justify the correct answer.
9. Avoid ambiguous wording and trick questions.
10. Do not repeat the same concept in multiple questions.
11. Match vocabulary and depth to the selected class.
12. Do not include answers in the question text.
13. Avoid questions that require information outside the selected topics.

PREVIOUS QUESTION IDS TO AVOID:
${excludedIds}

OUTPUT RULES:
Return ONLY one valid JSON object.
Do not use Markdown or code fences.

Use exactly this structure:

{
  "questions": [
    {
      "topic": "Climate Science",
      "question": "Question text",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswerIndex": 0,
      "explanation": "Scientific explanation.",
      "difficulty": "medium"
    }
  ]
}

The correctAnswerIndex must be 0, 1, 2 or 3.
The difficulty must be easy, medium or hard.
The topic must exactly match one of the allowed topics.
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
            content: `Generate today's 5-question quiz for Class ${selectedClass}.`,
          },
        ],
        max_completion_tokens: 3000,
        reasoning_effort: 'medium',
      }),
      signal: AbortSignal.timeout(30000),
    })

    if (!response.ok) {
      if (response.status === 429) {
        return res.status(429).json({
          error: 'AI quiz request limit reached. Please try again later.',
        })
      }

      if ([401, 403].includes(response.status)) {
        return res.status(503).json({
          error: 'AI quiz service authentication failed.',
        })
      }

      return res.status(502).json({
        error: 'AI quiz provider is temporarily unavailable.',
      })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (typeof content !== 'string' || !content.trim()) {
      return res.status(502).json({
        error: 'AI returned an empty quiz.',
      })
    }

    let parsedQuiz

    try {
      const cleanedContent = content
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/, '')
        .trim()

      parsedQuiz = JSON.parse(cleanedContent)
    } catch {
      return res.status(502).json({
        error: 'AI returned an invalid quiz format. Please try again.',
      })
    }

    const questions = validateQuestions(parsedQuiz)

    if (!questions) {
      return res.status(502).json({
        error: 'AI-generated questions failed validation. Please try again.',
      })
    }

    const generatedIds = new Set(
      questions.map((question) => question.question.toLowerCase())
    )

    if (generatedIds.size !== 5) {
      return res.status(502).json({
        error: 'AI generated duplicate questions. Please try again.',
      })
    }

    return res.status(200).json({
      questions,
      classLevel: selectedClass,
      difficulty,
      model: GROQ_MODEL,
      source: 'AI-generated',
    })
  } catch (error) {
    const isTimeout = error.name === 'TimeoutError'

    return res.status(isTimeout ? 504 : 502).json({
      error: isTimeout
        ? 'Quiz generation timed out. Please try again.'
        : 'Unable to connect to the AI quiz service.',
    })
  }
}
