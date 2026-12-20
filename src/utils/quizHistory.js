
const HISTORY_KEY = 'ecocosmos_quiz_history'

export function getQuizHistory() {
  try {
    const history = JSON.parse(
      localStorage.getItem(HISTORY_KEY) || '[]'
    )

    return Array.isArray(history) ? history : []
  } catch {
    return []
  }
}

export function saveQuizResult({
  date,
  classLevel,
  score,
  totalQuestions,
  questions,
  answers = [],
}) {
  const history = getQuizHistory()

  const topicMap = {}

  questions.forEach((question, index) => {
    const answer = answers.find(
      (item) => item.questionIndex === index
    )

    if (!answer) return

    const topic = question.topic || 'General Science'

    if (!topicMap[topic]) {
      topicMap[topic] = {
        topic,
        attempted: 0,
        correct: 0,
      }
    }

    topicMap[topic].attempted++

    if (answer.selectedAnswer === question.correctAnswerIndex) {
      topicMap[topic].correct++
    }
  })

  const topicPerformance = Object.values(topicMap).map((item) => ({
    ...item,
    accuracy: Math.round(
      (item.correct / item.attempted) * 100
    ),
  }))

  const existingIndex = history.findIndex(
    (item) => item.date === date && item.classLevel === classLevel
  )

  const result = {
    date,
    classLevel,
    score,
    totalQuestions,
    percentage: Math.round((score / totalQuestions) * 100),
    topics: [...new Set(questions.map((question) => question.topic).filter(Boolean))],
    topicPerformance,
    completedAt: new Date().toISOString(),
  }

  if (existingIndex >= 0) {
    history[existingIndex] = result
  } else {
    history.push(result)
  }

  history.sort((a, b) => a.date.localeCompare(b.date))

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))

  return history
}

export function getTopicPerformance(classLevel) {
  const history = getQuizHistory()
  const topicMap = {}

  const classHistory = history.filter(
    (quiz) => String(quiz.classLevel) === String(classLevel)
  )

  classHistory.forEach((quiz) => {
    ;(quiz.topicPerformance || []).forEach((item) => {
      if (!topicMap[item.topic]) {
        topicMap[item.topic] = {
          topic: item.topic,
          attempted: 0,
          correct: 0,
        }
      }

      topicMap[item.topic].attempted += item.attempted
      topicMap[item.topic].correct += item.correct
    })
  })

  return Object.values(topicMap)
    .map((item) => ({
      ...item,
      accuracy: Math.round(
        (item.correct / item.attempted) * 100
      ),
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
}

export function getWeakTopics() {
  return getTopicPerformance().filter(
    (item) => item.attempted >= 2 && item.accuracy < 60
  )
}

export function getQuizStats() {
  const history = getQuizHistory()

  const totalQuizzes = history.length

  const totalQuestions = history.reduce(
    (sum, item) => sum + item.totalQuestions,
    0
  )

  const correctAnswers = history.reduce(
    (sum, item) => sum + item.score,
    0
  )

  const perfectQuizzes = history.filter(
    (item) => item.score === item.totalQuestions
  ).length

  const dates = [...new Set(history.map((item) => item.date))]
    .sort()
    .reverse()

  let currentStreak = 0

  if (dates.length > 0) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const dateDifference = (dateA, dateB) =>
      Math.round((dateA - dateB) / 86400000)

    const latestDate = new Date(`${dates[0]}T00:00:00`)
    const daysSinceLatest = dateDifference(today, latestDate)

    if (daysSinceLatest === 0 || daysSinceLatest === 1) {
      currentStreak = 1

      for (let i = 1; i < dates.length; i++) {
        const previous = new Date(`${dates[i - 1]}T00:00:00`)
        const current = new Date(`${dates[i]}T00:00:00`)

        if (dateDifference(previous, current) === 1) {
          currentStreak++
        } else {
          break
        }
      }
    }
  }

  return {
    totalQuizzes,
    totalQuestions,
    correctAnswers,
    perfectQuizzes,
    currentStreak,
    accuracy: totalQuestions
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0,
  }
}
