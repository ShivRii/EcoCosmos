
import {
  BookOpen,
  Flame,
  GraduationCap,
  LockKeyhole,
  Medal,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react'

import {
  getQuizHistory,
  getQuizStats,
} from '../utils/quizHistory'

const achievements = [
  {
    id: 'first-steps',
    title: 'First Steps',
    description: 'Complete your first daily quiz.',
    icon: Star,
    target: 1,
    getProgress: (stats) => stats.totalQuizzes,
    requirement: '1 completed quiz',
  },
  {
    id: 'curious-mind',
    title: 'Curious Mind',
    description: 'Complete five daily quizzes.',
    icon: Sparkles,
    target: 5,
    getProgress: (stats) => stats.totalQuizzes,
    requirement: '5 completed quizzes',
  },
  {
    id: 'dedicated-explorer',
    title: 'Dedicated Explorer',
    description: 'Complete ten daily quizzes.',
    icon: GraduationCap,
    target: 10,
    getProgress: (stats) => stats.totalQuizzes,
    requirement: '10 completed quizzes',
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Get every answer correct in one quiz.',
    icon: Target,
    target: 1,
    getProgress: (stats) => stats.perfectQuizzes,
    requirement: '1 perfect quiz',
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Achieve five perfect quiz scores.',
    icon: Trophy,
    target: 5,
    getProgress: (stats) => stats.perfectQuizzes,
    requirement: '5 perfect quizzes',
  },
  {
    id: 'three-day-streak',
    title: 'Consistent Learner',
    description: 'Maintain a three-day quiz streak.',
    icon: Flame,
    target: 3,
    getProgress: (stats) => stats.currentStreak,
    requirement: '3 consecutive days',
  },
  {
    id: 'seven-day-streak',
    title: 'Unstoppable',
    description: 'Maintain a seven-day quiz streak.',
    icon: ShieldCheck,
    target: 7,
    getProgress: (stats) => stats.currentStreak,
    requirement: '7 consecutive days',
  },
  {
    id: 'century-club',
    title: 'Century Club',
    description: 'Answer 100 quiz questions.',
    icon: BookOpen,
    target: 100,
    getProgress: (stats) => stats.totalQuestions,
    requirement: '100 questions answered',
  },
  {
    id: 'accuracy-ace',
    title: 'Accuracy Ace',
    description: 'Reach 90% accuracy after answering at least 20 questions.',
    icon: Medal,
    target: 90,
    getProgress: (stats) =>
      stats.totalQuestions >= 20 ? stats.accuracy : 0,
    requirement: '90% accuracy and 20 questions',
  },
]

function AchievementCard({ achievement, stats }) {
  const progress = achievement.getProgress(stats)
  const unlocked = achievement.id === 'accuracy-ace'
    ? stats.totalQuestions >= 20 && stats.accuracy >= 90
    : progress >= achievement.target

  const percentage = Math.min(
    100,
    Math.round((progress / achievement.target) * 100)
  )

  const Icon = achievement.icon

  return (
    <article
      className={`relative rounded-2xl border p-5 transition-all duration-300 ${
        unlocked
          ? 'border-sky-400/25 bg-sky-400/[0.06]'
          : 'border-white/[0.08] bg-white/[0.025]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            unlocked
              ? 'bg-sky-400/15 text-sky-300'
              : 'bg-white/[0.06] text-gray-500'
          }`}
        >
          <Icon size={23} />
        </div>

        {unlocked ? (
          <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
            Unlocked
          </span>
        ) : (
          <LockKeyhole size={17} className="text-gray-500" />
        )}
      </div>

      <h3 className="mt-5 text-base font-semibold text-white">
        {achievement.title}
      </h3>

      <p className="mt-1 min-h-10 text-sm leading-relaxed text-gray-400">
        {achievement.description}
      </p>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-gray-500">
            {unlocked ? 'Requirement completed' : achievement.requirement}
          </span>
          <span className="font-medium tabular-nums text-gray-300">
            {achievement.id === 'accuracy-ace'
              ? `${Math.min(progress, 90)}% / 90%`
              : `${Math.min(progress, achievement.target)} / ${achievement.target}`}
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              unlocked ? 'bg-sky-400' : 'bg-gray-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </article>
  )
}

function Achievements() {
  const stats = getQuizStats()
  const history = getQuizHistory()
  const unlockedCount = achievements.filter((achievement) => {
    const progress = achievement.getProgress(stats)

    return achievement.id === 'accuracy-ace'
      ? stats.totalQuestions >= 20 && stats.accuracy >= 90
      : progress >= achievement.target
  }).length

  const recentHistory = [...history].reverse().slice(0, 5)

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header>
        <p className="text-sm font-medium text-sky-300">
          YOUR LEARNING JOURNEY
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
          Achievements
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          Every quiz brings you one step closer to your next milestone.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Quizzes completed', value: stats.totalQuizzes, icon: Trophy },
          { label: 'Questions answered', value: stats.totalQuestions, icon: BookOpen },
          { label: 'Overall accuracy', value: `${stats.accuracy}%`, icon: Target },
          { label: 'Current streak', value: `${stats.currentStreak} days`, icon: Flame },
        ].map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4"
            >
              <Icon size={19} className="text-sky-300" />
              <p className="mt-4 text-2xl font-semibold tabular-nums text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-gray-400">{item.label}</p>
            </div>
          )
        })}
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your badges
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Earn badges by learning consistently and improving your scores.
            </p>
          </div>

          <p className="text-sm font-medium text-sky-300">
            {unlockedCount} / {achievements.length} unlocked
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              stats={stats}
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
        <h2 className="text-lg font-semibold text-white">
          Recent quiz activity
        </h2>

        {recentHistory.length === 0 ? (
          <p className="mt-4 text-sm text-gray-400">
            Complete your first Daily Quiz to see your activity here.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-white/[0.07]">
            {recentHistory.map((item) => (
              <div
                key={`${item.date}-${item.classLevel}`}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    Daily Quiz
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.date} · Class {item.classLevel}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-white">
                    {item.score}/{item.totalQuestions}
                  </p>
                  <p className="text-xs text-gray-400">
                    {item.percentage}% accuracy
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Achievements
