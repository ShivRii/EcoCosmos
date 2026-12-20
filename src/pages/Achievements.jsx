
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
  Mountain,
  Award,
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

  const unlocked =
    achievement.id === 'accuracy-ace'
      ? stats.totalQuestions >= 20 && stats.accuracy >= 90
      : progress >= achievement.target

  const percentage = Math.min(
    100,
    Math.round((progress / achievement.target) * 100)
  )

  const Icon = achievement.icon

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 ${
        unlocked
          ? 'border-[#A9D9E8]/45 bg-[#263F4B]/90 shadow-[0_8px_28px_rgba(125,211,230,0.13)]'
          : 'border-white/[0.12] bg-[#17212D]/90 hover:border-white/25 hover:bg-[#202D3B]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
            unlocked
              ? 'border-[#B9E5F1]/45 bg-[#A9D9E8]/25 text-[#D7F5FF]'
              : 'border-white/[0.10] bg-[#263442] text-[#A0ADBA]'
          }`}
        >
          <Icon size={21} strokeWidth={1.8} />
        </div>

        {unlocked ? (
          <span className="rounded-full border border-[#B9E5F1]/40 bg-[#A9D9E8]/20 px-2.5 py-1 text-[9px] font-bold tracking-wide text-[#D7F5FF]">
            UNLOCKED
          </span>
        ) : (
          <LockKeyhole size={16} className="text-[#A0ADBA]" />
        )}
      </div>

      <h3 className="mt-4 text-sm font-semibold text-white">
        {achievement.title}
      </h3>

      <p className="mt-1 min-h-[38px] text-xs leading-5 text-[#C0CBD6]">
        {achievement.description}
      </p>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-[10px]">
          <span className={unlocked ? 'text-[#D1EAF2]' : 'text-[#A0ADBA]'}>
            {unlocked ? 'Requirement completed' : achievement.requirement}
          </span>

          <span className="shrink-0 font-semibold tabular-nums text-white">
            {achievement.id === 'accuracy-ace'
              ? `${Math.min(progress, 90)}% / 90%`
              : `${Math.min(progress, achievement.target)} / ${achievement.target}`}
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-black/35">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              unlocked ? 'bg-[#B9E5F1]' : 'bg-[#8296A8]'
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

  const summaryStats = [
    {
      label: 'Quizzes completed',
      value: stats.totalQuizzes,
      icon: Trophy,
    },
    {
      label: 'Questions answered',
      value: stats.totalQuestions,
      icon: BookOpen,
    },
    {
      label: 'Overall accuracy',
      value: `${stats.accuracy}%`,
      icon: Target,
    },
    {
      label: 'Current streak',
      value: `${stats.currentStreak} days`,
      icon: Flame,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">

      {/* Page introduction */}
      <header className="cosmos-glass relative overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-cyan-300/[0.10] blur-[70px]" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-36 w-48 rounded-full bg-violet-300/[0.07] blur-[65px]" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-[#B9E5F1]">
              <Sparkles size={14} />
              <p className="text-[10px] font-semibold tracking-[0.22em]">
                YOUR LEARNING JOURNEY
              </p>
            </div>

            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Achievements
            </h1>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[#B1BECA] sm:text-sm">
              Every discovery, every quiz and every challenge brings you closer
              to becoming a better science explorer.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.12] bg-black/20 px-4 py-3 backdrop-blur-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B9DCEB]/20 bg-[#A9D9E8]/[0.10]">
              <Award size={21} className="text-[#B9E5F1]" />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.15em] text-[#9EADBC]">
                BADGES EARNED
              </p>
              <p className="mt-0.5 text-xl font-semibold tabular-nums text-white">
                {unlockedCount}
                <span className="ml-1 text-sm font-normal text-[#8293A5]">
                  / {achievements.length}
                </span>
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Achievement overview */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {summaryStats.map((item) => {
          const Icon = item.icon

          return (
            <article
              key={item.label}
              className="cosmos-glass cosmos-glass-hover rounded-2xl p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B9DCEB]/15 bg-[#A9D9E8]/[0.07]">
                  <Icon size={17} className="text-[#B9E5F1]" />
                </div>
                <Sparkles size={13} className="text-white/20" />
              </div>

              <p className="mt-3 text-xl font-semibold tabular-nums text-white sm:text-2xl">
                {item.value}
              </p>

              <p className="mt-1 text-[10px] leading-4 text-[#9EADBC] sm:text-xs">
                {item.label}
              </p>
            </article>
          )
        })}
      </section>

      {/* Badge collection */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Medal size={17} className="text-[#B9E5F1]" />
              <h2 className="text-lg font-semibold text-white">
                Badge Collection
              </h2>
            </div>

            <p className="mt-1 text-xs text-[#9EADBC]">
              Your milestones and scientific learning achievements.
            </p>
          </div>

          <div className="rounded-xl border border-[#B9DCEB]/15 bg-[#A9D9E8]/[0.06] px-3 py-2">
            <span className="text-xs font-semibold tabular-nums text-[#B9E5F1]">
              {unlockedCount} / {achievements.length}
            </span>
            <span className="ml-2 text-[10px] text-[#9EADBC]">
              unlocked
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              stats={stats}
            />
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section className="cosmos-glass overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B9DCEB]/15 bg-[#A9D9E8]/[0.07]">
              <Mountain size={17} className="text-[#B9E5F1]" />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Recent Quiz Activity
              </h2>
              <p className="mt-0.5 text-[10px] text-[#929EAE]">
                Your latest learning milestones
              </p>
            </div>
          </div>

          <span className="text-[9px] tracking-[0.12em] text-[#9EADBC]">
            LAST 5 QUIZZES
          </span>
        </div>

        {recentHistory.length === 0 ? (
          <div className="px-5 py-9 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035]">
              <BookOpen size={19} className="text-[#A9D9E8]" />
            </div>

            <p className="mt-3 text-sm font-medium text-white">
              Your journey starts here
            </p>

            <p className="mt-1 text-xs text-[#929EAE]">
              Complete your first Daily Quiz to see your activity here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.07] px-5">
            {recentHistory.map((item, index) => (
              <div
                key={`${item.date}-${item.classLevel}-${index}`}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035]">
                    <BookOpen size={16} className="text-[#A9D9E8]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white">
                      Daily Quiz
                    </p>
                    <p className="mt-1 text-[10px] text-[#929EAE]">
                      {item.date} · Class {item.classLevel}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums text-white">
                    {item.score}/{item.totalQuestions}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#A9D9E8]">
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
