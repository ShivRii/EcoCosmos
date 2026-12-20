
export async function generateDailyQuiz({
  classLevel,
  difficulty = 'medium',
  previousQuestionIds = [],
}) {
  const response = await fetch('/api/daily-quiz', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      classLevel,
      difficulty,
      previousQuestionIds,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Unable to generate the daily quiz.')
  }

  if (!Array.isArray(data.questions) || data.questions.length !== 5) {
    throw new Error('The quiz response is incomplete. Please try again.')
  }

  return data
}
