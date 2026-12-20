
export async function generateLearningPlan({
  classLevel,
  context,
}) {
  const response = await fetch('/api/learning-plan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      classLevel,
      context,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.error || 'Unable to generate your learning plan.'
    )
  }

  if (!data.plan) {
    throw new Error('The AI returned an invalid learning plan.')
  }

  return data
}
