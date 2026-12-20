
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Sparkles,
  BookOpen,
} from 'lucide-react'

import { generateDailyQuiz } from '../services/api/dailyQuiz'
import { getFallbackQuiz } from '../utils/quizData'
import { saveQuizResult } from '../utils/quizHistory'

const QUIZ_STORAGE_KEY = 'ecocosmos_daily_quiz'
const USED_QUESTIONS_KEY = 'ecocosmos_used_questions'

function getTodayKey() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getDifficulty(classLevel) {
  if (classLevel === '5') return 'easy'
  if (classLevel === '11') return 'hard'
  return 'medium'
}

function getSavedQuiz() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(QUIZ_STORAGE_KEY)
    )

    if (saved?.date === getTodayKey()) {
      return saved
    }
  } catch {
    return null
  }

  return null
}

function saveQuiz(quiz) {
  localStorage.setItem(
    QUIZ_STORAGE_KEY,
    JSON.stringify(quiz)
  )
}

function DailyQuiz({ studentProfile }) {
  const classLevel = String(studentProfile?.classLevel || '9')

  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answers, setAnswers] = useState([])
  const [completed, setCompleted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [source, setSource] = useState('ai')

  useEffect(() => {
    async function loadDailyQuiz() {
      const saved = getSavedQuiz()

      if (saved && saved.classLevel === classLevel) {
        setQuiz(saved.questions)
        setAnswers(saved.answers || [])
        setCurrentQuestion(saved.currentQuestion || 0)
        setCompleted(Boolean(saved.completed))
        setSource(saved.source || 'ai')
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      let questions
      let quizSource = 'ai'

      try {
        const usedQuestions = JSON.parse(
          localStorage.getItem(USED_QUESTIONS_KEY) || '[]'
        )

        const result = await generateDailyQuiz({
          classLevel,
          difficulty: getDifficulty(classLevel),
          previousQuestionIds: usedQuestions,
        })

        questions = result.questions
      } catch {
        quizSource = 'fallback'

        try {
          questions = getFallbackQuiz(classLevel)
        } catch {
          setError('Unable to load a quiz. Please try again.')
          setLoading(false)
          return
        }
      }

      const newQuiz = {
        date: getTodayKey(),
        classLevel,
        questions,
        answers: [],
        currentQuestion: 0,
        completed: false,
        source: quizSource,
      }

      saveQuiz(newQuiz)
      setQuiz(questions)
      setAnswers([])
      setCurrentQuestion(0)
      setCompleted(false)
      setSource(quizSource)
      setLoading(false)
    }

    loadDailyQuiz()
  }, [classLevel])

  function saveProgress(updatedAnswers, questionIndex, isCompleted) {
    const saved = {
      date: getTodayKey(),
      classLevel,
      questions: quiz,
      answers: updatedAnswers,
      currentQuestion: questionIndex,
      completed: isCompleted,
      source,
    }

    saveQuiz(saved)
  }

  function handleAnswer(index) {
    if (selectedAnswer !== null || completed) return

    setSelectedAnswer(index)

    const updatedAnswers = [
      ...answers,
      {
        questionIndex: currentQuestion,
        selectedAnswer: index,
      },
    ]

    setAnswers(updatedAnswers)
    saveProgress(updatedAnswers, currentQuestion, false)
  }

  function handleNext() {
    if (selectedAnswer === null) return

    if (currentQuestion === quiz.length - 1) {
      saveQuiz({
  date: getTodayKey(),
  classLevel,
  questions: quiz,
  answers,
  currentQuestion,
  completed: true,
  source,
})
  setCompleted(true)
  
      saveQuizResult({
  date: getTodayKey(),
  classLevel,
  score,
  totalQuestions: quiz.length,
  questions: quiz,
  answers,
})  



      const usedQuestions = JSON.parse(
        localStorage.getItem(USED_QUESTIONS_KEY) || '[]'
      )

      const newIds = quiz.map((question) => question.id)

      localStorage.setItem(
        USED_QUESTIONS_KEY,
        JSON.stringify([...new Set([...usedQuestions, ...newIds])])
      )

      return
    }

    const nextIndex = currentQuestion + 1

    setCurrentQuestion(nextIndex)
    setSelectedAnswer(null)
    saveProgress(answers, nextIndex, false)
  }

  const score = quiz
    ? answers.reduce((total, answer) => {
        const question = quiz[answer.questionIndex]

        return total +
          (question?.correctAnswerIndex === answer.selectedAnswer ? 1 : 0)
      }, 0)
    : 0

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Sparkles className="mb-4 animate-pulse text-sky-400" size={32} />
        <h2 className="text-xl font-semibold text-white">
          Preparing your daily science quiz
        </h2>
        <p className="mt-2 text-sm text-white/50">
          Creating questions for Class {classLevel}...
        </p>
      </div>
    )
  }

  if (error || !quiz?.length) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-red-400">
          {error || 'No quiz questions are available.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl border border-white/10 px-5 py-3 text-white hover:bg-white/10"
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-sky-400">DAILY CHALLENGE</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">
            Science Quiz
          </h1>
          <p className="mt-2 text-sm text-white/50">
            Class {classLevel} · Five questions · {getDifficulty(classLevel)}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <BookOpen className="text-sky-400" size={25} />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-white/50">
        <span>
          {completed ? 'Quiz completed' : `Question ${currentQuestion + 1} of ${quiz.length}`}
        </span>
        <span>{Math.round((completed ? quiz.length : currentQuestion) / quiz.length * 100)}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-sky-400 transition-all"
          style={{
            width: `${(completed ? 100 : (currentQuestion / quiz.length) * 100)}%`,
          }}
        />
      </div>

      {completed ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
          <Trophy className="mx-auto mb-4 text-amber-400" size={44} />

          <h2 className="text-center text-2xl font-semibold text-white">
            Daily Challenge Complete!
          </h2>

          <p className="mt-3 text-center text-white/60">
            You scored {score} out of {quiz.length}.
          </p>

          <div className="my-7 text-center">
            <span className="text-5xl font-bold text-sky-400">
              {Math.round((score / quiz.length) * 100)}%
            </span>
          </div>

          <div className="space-y-5">
            {quiz.map((question, index) => {
              const answer = answers.find(
                (item) => item.questionIndex === index
              )

              const correct =
                answer?.selectedAnswer === question.correctAnswerIndex

              return (
                <div
                  key={question.id || index}
                  className="rounded-2xl border border-white/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    {correct ? (
                      <CheckCircle2 className="mt-1 shrink-0 text-green-400" />
                    ) : (
                      <XCircle className="mt-1 shrink-0 text-red-400" />
                    )}

                    <div className="min-w-0">
                      <p className="font-medium text-white">
                        {index + 1}. {question.question}
                      </p>
                      <p className="mt-2 text-sm text-white/50">
                        Your answer: {question.options[answer?.selectedAnswer] || 'Not answered'}
                      </p>
                      <p className="mt-1 text-sm text-green-400">
                        Correct answer: {question.options[question.correctAnswerIndex]}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-6 text-center text-sm text-sky-400">
            Come back tomorrow for your next daily challenge.
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-sky-400/10 px-3 py-1 text-xs text-sky-300">
                {quiz[currentQuestion].topic}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">
                {quiz[currentQuestion].difficulty}
              </span>
            </div>

            <h2 className="text-xl font-semibold leading-relaxed text-white md:text-2xl">
              {quiz[currentQuestion].question}
            </h2>

            <div className="mt-7 space-y-3">
              {quiz[currentQuestion].options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect =
                  index === quiz[currentQuestion].correctAnswerIndex

                let optionStyle =
                  'border-white/10 bg-white/[0.03] hover:bg-white/[0.08]'

                if (selectedAnswer !== null && isCorrect) {
                  optionStyle = 'border-green-500/50 bg-green-500/10'
                } else if (isSelected && !isCorrect) {
                  optionStyle = 'border-red-500/50 bg-red-500/10'
                }

                return (
                  <button
                    key={index}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(index)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left text-sm text-white transition ${optionStyle}`}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>

                    {selectedAnswer !== null && isCorrect && (
                      <CheckCircle2 className="ml-auto shrink-0 text-green-400" />
                    )}

                    {isSelected && !isCorrect && (
                      <XCircle className="ml-auto shrink-0 text-red-400" />
                    )}
                  </button>
                )
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-medium text-white">
                  {selectedAnswer === quiz[currentQuestion].correctAnswerIndex
                    ? 'Correct answer!'
                    : 'Not quite. Keep learning!'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {quiz[currentQuestion].explanation}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              disabled={selectedAnswer === null}
              onClick={handleNext}
              className="flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 font-medium text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentQuestion === quiz.length - 1 ? 'Finish Quiz' : 'Next Question'}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}

      <p className="text-center text-xs text-white/30">
        {source === 'ai'
          ? 'Questions generated by EcoCosmos AI'
          : 'Curated science questions · AI generation unavailable'}
      </p>
    </div>
  )
}

export default DailyQuiz
