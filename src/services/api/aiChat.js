
export async function sendAIMessage({
  classLevel,
  question,
  conversationHistory = [],
  scienceContext = '',
}) {
  const response = await fetch('/api/ai-chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      classLevel,
      question,
      conversationHistory,
      scienceContext,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Unable to get an AI response.')
  }

  return data
}
