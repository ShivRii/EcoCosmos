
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

const glassCard =
  'cosmos-glass cosmos-glass-hover rounded-2xl'

const glassInnerCard =
  'cosmos-glass cosmos-glass-hover rounded-xl'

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
      setSelectedAnswer(null)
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
        <Sparkles className="mb-4 animate-pulse text-[#A9D9E8]" size={32} />

        <h2 className="text-xl font-semibold text-white">
          Preparing your daily science quiz
        </h2>

        <p className="mt-2 text-sm text-[#A0AAB7]">
          Creating questions for Class {classLevel}...
        </p>
      </div>
    )
  }

  if (error || !quiz?.length) {
    return (
      <div className={`${glassCard} mx-auto max-w-xl p-8 text-center`}>
        <BookOpen className="mx-auto mb-4 text-[#A9D9E8]" size={34} />

        <p className="text-red-300">
          {error || 'No quiz questions are available.'}
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl border border-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/10"
        >
          Try again
        </button>
      </div>
    )
  }

  const question = quiz[currentQuestion]
  const progress = completed
    ? 100
    : Math.round((currentQuestion / quiz.length) * 100)

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Quiz Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-white/[0.10] bg-[#101521] p-6 shadow-[0_20px_65px_rgba(0,0,0,0.25)] md:p-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(105,130,190,0.23),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(70,91,145,0.16),transparent_45%),linear-gradient(120deg,#101521,#0B101B_65%,#151A2A)]" />

        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#A9D9E8]">
              <Sparkles size={15} />
              DAILY SCIENCE CHALLENGE
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Science Quiz
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#C1CBD7]">
              Challenge your scientific thinking with questions
              about Earth, climate, environment and space.
            </p>
          </div>

          <div className="flex size-16 items-center justify-center rounded-2xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08]">
            <BookOpen size={30} className="text-[#A9D9E8]" />
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-[10px] tracking-[0.15em] text-[#A9D9E8]">
              YOUR CLASS
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              Class {classLevel}
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.15em] text-[#A9D9E8]">
              QUESTIONS
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              {quiz.length} Questions
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-[10px] tracking-[0.15em] text-[#A9D9E8]">
              DIFFICULTY
            </p>
            <p className="mt-2 text-lg font-semibold capitalize text-white">
              {getDifficulty(classLevel)}
            </p>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className={`${glassCard} p-5 md:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-white">
              {completed
                ? 'Daily challenge completed'
                : `Question ${currentQuestion + 1} of ${quiz.length}`}
            </p>

            <p className="mt-1 text-xs text-[#A0AAB7]">
              {completed
                ? 'You have completed today’s challenge.'
                : 'Keep going. Every question is a new discovery.'}
            </p>
          </div>

          <span className="text-sm font-semibold tabular-nums text-[#A9D9E8]">
            {completed ? '100%' : `${progress}%`}
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#A9D9E8] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Completed Quiz */}
      {completed ? (
        <section className={`${glassCard} p-6 md:p-8`}>
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <div className="flex size-20 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10">
              <Trophy className="text-amber-400" size={42} />
            </div>

            <h2 className="mt-5 text-2xl font-semibold text-white">
              Daily Challenge Complete!
            </h2>

            <p className="mt-2 text-sm text-[#A0AAB7]">
              You scored {score} out of {quiz.length}.
            </p>

            <p className="mt-5 text-5xl font-bold tabular-nums text-[#A9D9E8]">
              {Math.round((score / quiz.length) * 100)}%
            </p>

            <p className="mt-2 text-xs tracking-wider text-[#A0AAB7]">
              YOUR QUIZ SCORE
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="mb-5 text-lg font-semibold text-white">
              Answer Review
            </h3>

            <div className="space-y-4">
              {quiz.map((item, index) => {
                const answer = answers.find(
                  (entry) => entry.questionIndex === index
                )

                const correct =
                  answer?.selectedAnswer === item.correctAnswerIndex

                return (
                  <div
                    key={item.id || index}
                    className={`${glassInnerCard} p-4 md:p-5`}
                  >
                    <div className="flex items-start gap-3">
                      {correct ? (
                        <CheckCircle2 className="mt-1 shrink-0 text-green-400" />
                      ) : (
                        <XCircle className="mt-1 shrink-0 text-red-400" />
                      )}

                      <div className="min-w-0">
                        <p className="font-medium leading-6 text-white">
                          {index + 1}. {item.question}
                        </p>

                        <p className="mt-3 text-sm text-[#A0AAB7]">
                          Your answer:{' '}
                          {item.options[answer?.selectedAnswer] || 'Not answered'}
                        </p>

                        <p className="mt-2 text-sm text-green-400">
                          Correct answer:{' '}
                          {item.options[item.correctAnswerIndex]}
                        </p>

                        <p className="mt-3 text-sm leading-6 text-[#B2BDCA]">
                          {item.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <p className="mt-7 text-center text-sm text-[#A9D9E8]">
            Come back tomorrow for your next daily challenge.
          </p>
        </section>
      ) : (
        <>
          {/* Active Question */}
          <section className={`${glassCard} p-5 md:p-8`}>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-[#A9D9E8]/20 bg-[#A9D9E8]/10 px-3 py-1.5 text-xs font-medium text-[#A9D9E8]">
                {question.topic}
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs capitalize text-[#B2BDCA]">
                {question.difficulty}
              </span>
            </div>

            <h2 className="mt-6 text-xl font-semibold leading-relaxed text-white md:text-2xl">
              {question.question}
            </h2>

            <div className="mt-7 space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect =
                  index === question.correctAnswerIndex

                let optionStyle =
                  'border-white/10 bg-white/[0.025] hover:border-[#A9D9E8]/25 hover:bg-white/[0.06]'

                if (selectedAnswer !== null && isCorrect) {
                  optionStyle =
                    'border-green-500/40 bg-green-500/[0.08]'
                } else if (isSelected && !isCorrect) {
                  optionStyle =
                    'border-red-500/40 bg-red-500/[0.08]'
                }

                return (
                  <button
                    key={index}
                    type="button"
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(index)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left text-sm text-white transition ${optionStyle}`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-xs font-semibold text-[#A9D9E8]">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1 leading-6">
                      {option}
                    </span>

                    {selectedAnswer !== null && isCorrect && (
                      <CheckCircle2 className="shrink-0 text-green-400" size={20} />
                    )}

                    {isSelected && !isCorrect && (
                      <XCircle className="shrink-0 text-red-400" size={20} />
                    )}
                  </button>
                )
              })}
            </div>

            {selectedAnswer !== null && (
              <div className={`${glassInnerCard} mt-6 p-5`}>
                <div className="flex items-center gap-2">
                  {selectedAnswer === question.correctAnswerIndex ? (
                    <CheckCircle2 className="text-green-400" size={19} />
                  ) : (
                    <XCircle className="text-red-400" size={19} />
                  )}

                  <p className="font-semibold text-white">
                    {selectedAnswer === question.correctAnswerIndex
                      ? 'Correct answer!'
                      : 'Not quite. Keep learning!'}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#B2BDCA]">
                  {question.explanation}
                </p>
              </div>
            )}
          </section>

          {/* Next Button */}
          <div className="flex justify-end">
            <button
              type="button"
              disabled={selectedAnswer === null}
              onClick={handleNext}
              className="flex items-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/10 px-6 py-3.5 text-sm font-semibold text-[#D5F0F5] transition hover:bg-[#A9D9E8]/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentQuestion === quiz.length - 1
                ? 'Finish Quiz'
                : 'Next Question'}

              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}

      {/* Quiz Source */}
      <p className="text-center text-xs text-[#929EAE]">
        {source === 'ai'
          ? 'Questions generated by EcoCosmos AI'
          : 'Curated science questions · AI generation unavailable'}
      </p>
    </div>
  )
}

export default DailyQuiz
