
import DailyQuiz from '../pages/DailyQuiz'
import AIChat from '../components/ai/AIChat'
import Onboarding from '../pages/Onboarding'
import MyLifetime from '../pages/MyLifetime'
import Profile from '../pages/Profile'
import Achievements from '../pages/Achievements'
import {
  getStudentProfile,
  saveStudentProfile,
} from '../utils/studentProfile'
import SpaceExplorer from '../pages/SpaceExplorer'
import { useState, useRef } from 'react'
import Dashboard from '../pages/Dashboard'
import EarthExplorer from '../pages/EarthExplorer'
import {
  LayoutDashboard,
  Earth,
  Orbit,
  Sparkles,
  Radio,
  ChevronRight,
  CalendarDays,
  Trophy,
  UserRound,
  ClipboardList,
} from 'lucide-react'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Earth Explorer', icon: Earth },
  { name: 'Space Explorer', icon: Orbit },
  { name: 'Daily Quiz', icon: ClipboardList },
  { name: 'AI Science Explainer', icon: Sparkles },
  { name: 'My Lifetime', icon: CalendarDays },
  { name: 'Achievements', icon: Trophy },
  { name: 'Profile', icon: UserRound },
]

const pageBackgrounds = {
  Overview: '/images/backgrounds/overview.webp',
  'Earth Explorer': '/images/backgrounds/earth-explorer.webp',
  'Space Explorer': '/images/backgrounds/space-explorer.webp',
  'Daily Quiz': '/images/backgrounds/daily-quiz.webp',
  'AI Science Explainer': '/images/backgrounds/ai-explainer.webp',
  'My Lifetime': '/images/backgrounds/lifetime.webp',
  Achievements: '/images/backgrounds/achievements.webp',
  Profile: '/images/backgrounds/profile.webp',
}

function MainLayout() {
  const preserveScrollRef = useRef(false)

function navigateToPage(page, section) {
  const preserveScroll = preserveScrollRef.current
  preserveScrollRef.current = false

  if (section) setEarthSection(section)

  setActivePage(page)

  if (!preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
  const [activePage, setActivePage] = useState('Overview')
  const [earthSection, setEarthSection] = useState('aqi')
  const [scienceContext, setScienceContext] = useState('')

  const [studentProfile, setStudentProfile] = useState(
    () => getStudentProfile()
  )

  function handleProfileSave(profile) {
    const savedProfile = saveStudentProfile(profile)
    setStudentProfile(savedProfile)
  }

  function handleExplainWithAI(context) {
  setScienceContext(context)
  navigateToPage('AI Science Explainer')
}

  function renderPage() {
    switch (activePage) {
      case 'Earth Explorer':
        return (
          <EarthExplorer
            key={earthSection}
            initialSection={earthSection}
            studentProfile={studentProfile}
            onExplain={handleExplainWithAI}
          />
        )

      case 'Daily Quiz':
        return <DailyQuiz studentProfile={studentProfile} />

      case 'My Lifetime':
        return (
          <MyLifetime
            studentProfile={studentProfile}
            onExplain={handleExplainWithAI}
           onNavigate={(page) => navigateToPage(page)}
          />
        )

      case 'Achievements':
        return <Achievements />

      case 'Profile':
        return (
          <Profile
            profile={studentProfile}
            onSave={handleProfileSave}
            onBack={() => setActivePage('Overview')}
          />
        )

      case 'Space Explorer':
        return (
          <SpaceExplorer
            studentProfile={studentProfile}
            onExplain={handleExplainWithAI}
          />
        )

      case 'AI Science Explainer':
  return (
    <AIChat
      studentProfile={studentProfile}
      scienceContext={scienceContext}
    />
  )
          

      default:
        return (
          <Dashboard
            onNavigate={(page, section) => {
  preserveScrollRef.current = true
  navigateToPage(page, section)
}}
            studentProfile={studentProfile}
          />
        )
    }
  }

  if (!studentProfile) {
    return <Onboarding onComplete={handleProfileSave} />
  }

  const headerStatus = {
    Overview: 'MISSION CONTROL · ONLINE',
    'Earth Explorer': 'PLANETARY ENVIRONMENT MONITOR',
    'Space Explorer': 'DEEP SPACE OBSERVATORY',
    'Daily Quiz': 'KNOWLEDGE ASSESSMENT',
    'AI Science Explainer': 'AI RESEARCH ASSISTANT',
    'My Lifetime': 'YOUR SCIENCE TIMELINE',
    Achievements: 'DISCOVERY MILESTONES',
    Profile: 'STUDENT PROFILE',
  }

  const headerGlow = {
    Overview: 'bg-blue-400/20',
    'Earth Explorer': 'bg-emerald-500/15',
    'Space Explorer': 'bg-violet-500/20',
    'Daily Quiz': 'bg-amber-400/15',
    'AI Science Explainer': 'bg-cyan-400/20',
    'My Lifetime': 'bg-indigo-400/20',
    Achievements: 'bg-teal-300/20',
    Profile: 'bg-sky-300/15',
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070A10] text-[#F4F6F8] md:flex">

      {/* Page Background Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          key={activePage}
          src={pageBackgrounds[activePage]}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
        />

        <div
          className={`absolute inset-0 ${
            activePage === 'Space Explorer'
              ? 'bg-[#050810]/25'
              : 'bg-[#070A10]/15'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#070A10]/15 via-transparent to-[#070A10]/50" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-white/[0.08] bg-[#0B1019]/80 px-5 py-7 backdrop-blur-2xl md:flex">

        {/* Brand */}
        <div className="px-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] shadow-[0_0_24px_rgba(113,190,224,0.08)]">
              <Orbit size={23} className="text-[#A9D9E8]" strokeWidth={1.6} />
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Eco<span className="text-[#A9D9E8]">Cosmos</span>
              </h1>
              <p className="mt-0.5 text-[9px] tracking-[0.18em] text-[#788696]">
                SCIENCE EXPLORER
              </p>
            </div>
          </div>

          <p className="mt-5 text-[9px] font-medium tracking-[0.2em] text-[#718091]">
            EARTH & SPACE INTELLIGENCE
          </p>
        </div>

        {/* Navigation */}
        <div className="mt-11">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.18em] text-[#657181]">
            WORKSPACE
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => navigateToPage(item.name)}
                
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl border px-3 py-3 text-left text-[13px] transition-all duration-200 ${
                    isActive
                      ? 'border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.09] text-white shadow-[0_0_22px_rgba(113,190,224,0.06)]'
                      : 'border-transparent text-[#929EAE] hover:border-white/[0.06] hover:bg-white/[0.045] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-[#A9D9E8] shadow-[0_0_10px_rgba(169,217,232,0.8)]" />
                  )}

                  <Icon
                    size={18}
                    strokeWidth={1.7}
                    className={`shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#A9D9E8]'
                        : 'text-[#8794A4] group-hover:text-[#A9D9E8]'
                    }`}
                  />

                  <span className="min-w-0 flex-1">
                    {item.name}
                  </span>

                  {isActive && (
                    <ChevronRight
                      size={15}
                      className="shrink-0 text-[#A9D9E8]"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* System Information */}
        <div className="mt-auto rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.025)]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A9D9E8]">
            <Radio size={14} />
            EcoCosmos System
          </div>

          <p className="mt-3 text-xs text-[#929EAE]">
            ATLAS Hackathon 2026
          </p>

          <p className="mt-1 text-[11px] text-[#657181]">
            Team NextShiv
          </p>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="relative z-10 min-w-0 flex-1 px-4 py-5 sm:px-6 md:ml-64 md:px-9 md:py-8 lg:px-12">

        {/* Mobile Navigation */}
        <div className="mb-6 rounded-2xl border border-white/[0.08] bg-[#111925]/75 p-3 backdrop-blur-xl md:hidden">
          <div className="mb-3 flex items-center gap-2 px-1">
            <Orbit size={21} className="text-[#A9D9E8]" />
            <span className="text-lg font-semibold">
              Eco<span className="text-[#A9D9E8]">Cosmos</span>
            </span>
          </div>

          <nav className="flex gap-2 overflow-x-auto pb-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => navigateToPage(item.name)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs transition-all ${
                    isActive
                      ? 'border-[#A9D9E8]/25 bg-[#A9D9E8]/[0.10] text-white'
                      : 'border-white/[0.06] bg-white/[0.025] text-[#929EAE]'
                  }`}
                >
                  <Icon
                    size={15}
                    className={isActive ? 'text-[#A9D9E8]' : ''}
                  />
                  {item.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Page-Aware Mission Control Header */}
        <header className="relative isolate mb-8 min-h-[190px] overflow-hidden rounded-2xl border border-[#B9DCEC]/20 bg-[#091321]/85 shadow-[0_18px_55px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-2xl sm:min-h-[205px]">

          {/* Scientific grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(169,217,232,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(169,217,232,0.25) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
              maskImage:
                'linear-gradient(90deg, transparent 5%, black 100%)',
            }}
          />

          {/* Page-specific atmospheric lighting */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full blur-[90px] ${
              headerGlow[activePage]
            }`}
          />

          {/* Header content */}
          <div className="relative z-10 flex min-h-[190px] items-center justify-between gap-4 px-5 py-6 sm:min-h-[205px] sm:px-8 md:px-10">

            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A9D9E8] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A9D9E8] shadow-[0_0_12px_rgba(169,217,232,0.9)]" />
                </span>

                <p className="text-[9px] font-semibold tracking-[0.22em] text-[#A9D9E8] sm:text-[10px]">
                  SCIENTIFIC DATA PLATFORM · SC5
                </p>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-[34px]">
                {activePage === 'Overview' ? 'Mission Control' : activePage}
              </h2>

              <p className="mt-2 max-w-md text-xs leading-6 text-[#AAB8C8] sm:text-sm">
                Explore Earth. Discover Space. Understand Science.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="h-px w-8 bg-[#A9D9E8]/60" />
                <span className="text-[9px] tracking-[0.2em] text-[#8396A9]">
                  {headerStatus[activePage]}
                </span>
              </div>
            </div>

            {/* Page-specific visual artwork */}
            <div
              aria-hidden="true"
              className="relative mr-2 hidden h-36 w-40 shrink-0 items-center justify-center sm:flex md:mr-5 md:h-40 md:w-48"
            >

              {/* OVERVIEW — Earth */}
              {activePage === 'Overview' && (
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <div className="absolute h-36 w-36 rounded-full border border-blue-300/20" />
                  <div className="absolute h-28 w-36 rotate-[-25deg] rounded-[50%] border border-sky-200/35" />
                  <div className="h-20 w-20 rounded-full border border-sky-200/40 bg-[radial-gradient(circle_at_30%_25%,#B9E7F4,#4388B3_35%,#103456_75%,#050D1B)] shadow-[0_0_38px_rgba(76,166,218,0.4)]" />
                  <span className="absolute right-0 top-2 h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_12px_3px_rgba(169,217,232,0.6)]" />
                </div>
              )}

              {/* EARTH EXPLORER — Ocean and data rings */}
              {activePage === 'Earth Explorer' && (
                <div className="relative flex h-32 w-36 items-center justify-center">
                  <div className="absolute bottom-3 h-12 w-36 rounded-full bg-emerald-400/15 blur-xl" />
                  <div className="absolute h-28 w-28 rounded-full border border-emerald-200/25" />
                  <div className="absolute h-20 w-32 rotate-[-25deg] rounded-[50%] border border-cyan-200/35" />
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border border-cyan-200/40 bg-[radial-gradient(circle_at_30%_25%,#A6E7DF,#167F83_42%,#063B55_80%)] shadow-[0_0_35px_rgba(45,190,171,0.3)]">
                    <div className="absolute left-2 top-5 h-4 w-10 rotate-[-25deg] rounded-full bg-emerald-100/40 blur-sm" />
                    <div className="absolute bottom-3 right-1 h-3 w-9 rotate-[20deg] rounded-full bg-cyan-100/30 blur-sm" />
                  </div>
                  <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-emerald-200 shadow-[0_0_12px_3px_rgba(110,231,183,0.6)]" />
                </div>
              )}

              {/* SPACE EXPLORER — Saturn */}
              {activePage === 'Space Explorer' && (
                <div className="relative flex h-32 w-40 items-center justify-center">
                  <div className="absolute h-20 w-36 rotate-[-18deg] rounded-[50%] border-[5px] border-violet-200/45 shadow-[0_0_18px_rgba(167,139,250,0.25)]" />
                  <div className="absolute h-20 w-36 rotate-[-18deg] rounded-[50%] border border-white/30" />
                  <div className="relative h-20 w-20 rounded-full border border-amber-100/30 bg-[radial-gradient(circle_at_30%_25%,#FCE7B0,#B68A55_48%,#49334A_90%)] shadow-[0_0_35px_rgba(196,160,112,0.25)]" />
                  <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-violet-200" />
                  <span className="absolute left-3 bottom-3 h-1 w-1 rounded-full bg-white" />
                </div>
              )}

              {/* DAILY QUIZ — Scientific atom */}
              {activePage === 'Daily Quiz' && (
                <div className="relative flex h-32 w-36 items-center justify-center">
                  <div className="absolute h-16 w-32 rotate-0 rounded-[50%] border border-amber-200/40" />
                  <div className="absolute h-16 w-32 rotate-60 rounded-[50%] border border-amber-200/35" />
                  <div className="absolute h-16 w-32 -rotate-60 rounded-[50%] border border-amber-200/35" />
                  <div className="h-5 w-5 rounded-full bg-amber-200 shadow-[0_0_25px_8px_rgba(251,191,36,0.25)]" />
                  <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-amber-100" />
                  <span className="absolute bottom-4 left-4 h-1.5 w-1.5 rounded-full bg-white" />
                </div>
              )}

              {/* AI EXPLAINER — Neural network */}
              {activePage === 'AI Science Explainer' && (
                <div className="relative flex h-32 w-40 items-center justify-center">
                  <div className="absolute h-28 w-28 rounded-full border border-cyan-200/20" />
                  <div className="absolute h-20 w-36 rotate-45 rounded-[50%] border border-cyan-200/25" />
                  <div className="absolute h-20 w-36 -rotate-45 rounded-[50%] border border-cyan-200/25" />
                  <div className="h-5 w-5 rounded-full bg-cyan-200 shadow-[0_0_25px_8px_rgba(103,232,249,0.3)]" />
                  <span className="absolute left-5 top-6 h-2 w-2 rounded-full bg-cyan-100 shadow-[0_0_12px_3px_rgba(103,232,249,0.4)]" />
                  <span className="absolute right-4 top-9 h-2 w-2 rounded-full bg-blue-200" />
                  <span className="absolute bottom-5 left-12 h-2 w-2 rounded-full bg-cyan-100" />
                  <span className="absolute bottom-8 right-7 h-1.5 w-1.5 rounded-full bg-white" />
                </div>
              )}

              {/* MY LIFETIME — Mountain timeline */}
              {activePage === 'My Lifetime' && (
                <div className="relative h-32 w-40 overflow-hidden">
                  <div className="absolute bottom-0 h-16 w-full bg-gradient-to-t from-indigo-500/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[85px] border-r-[78px] border-b-indigo-200/25 border-r-transparent" />
                  <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[105px] border-l-[95px] border-b-slate-200/20 border-l-transparent" />
                  <div className="absolute bottom-0 left-12 h-0 w-0 border-b-[62px] border-l-[48px] border-r-[48px] border-b-indigo-300/20 border-l-transparent border-r-transparent" />
                  <div className="absolute bottom-2 left-4 right-4 h-px bg-indigo-200/50" />
                  <span className="absolute left-8 top-5 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.4)]" />
                  <span className="absolute right-9 top-3 h-1 w-1 rounded-full bg-white" />
                </div>
              )}

              {/* ACHIEVEMENTS — Aurora and trophy */}
              {activePage === 'Achievements' && (
                <div className="relative flex h-32 w-40 items-center justify-center">
                  <div className="absolute bottom-1 h-16 w-40 rounded-full bg-teal-300/20 blur-2xl" />
                  <div className="absolute h-24 w-36 -rotate-12 rounded-[50%] border border-teal-200/35" />
                  <div className="absolute h-20 w-32 rotate-12 rounded-[50%] border border-emerald-200/30" />
                  <Trophy
                    size={47}
                    strokeWidth={1}
                    className="relative text-teal-100 drop-shadow-[0_0_14px_rgba(153,246,228,0.35)]"
                  />
                  <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-white" />
                  <span className="absolute bottom-3 left-5 h-1 w-1 rounded-full bg-teal-100" />
                </div>
              )}

              {/* PROFILE — Personal identity */}
              {activePage === 'Profile' && (
                <div className="relative flex h-32 w-36 items-center justify-center">
                  <div className="absolute h-28 w-28 rounded-full border border-sky-200/25" />
                  <div className="absolute h-20 w-32 rotate-[-30deg] rounded-[50%] border border-sky-200/25" />
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-sky-200/35 bg-[radial-gradient(circle_at_30%_25%,#8DC9E5,#24577C_65%,#0A1B30)] shadow-[0_0_30px_rgba(96,165,250,0.25)]">
                    <UserRound
                      size={34}
                      strokeWidth={1.2}
                      className="text-sky-100"
                    />
                  </div>
                  <span className="absolute right-2 top-4 h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_12px_3px_rgba(125,211,252,0.45)]" />
                </div>
              )}
            </div>
          </div>

          {/* Bottom highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A9D9E8]/50 to-transparent"
          />
        </header>

        {/* Active Page */}
        <div className="min-h-[60vh]">
          {renderPage()}
        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] py-6 text-[10px] text-[#657181]">
          <span>
            EcoCosmos · Climate & Space Data Explorer
          </span>
          <span>
            Team NextShiv · ATLAS 2026
          </span>
        </footer>
      </main>
    </div>
  )
}

export default MainLayout
