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
import { useState } from 'react'
import Dashboard from '../pages/Dashboard'
import EarthExplorer from '../pages/EarthExplorer'
import {
  LayoutDashboard,
  Earth,
  Orbit,
  Sparkles,
  Search,
  Bell,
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


function MainLayout() {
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

if (!studentProfile) {
  return <Onboarding onComplete={handleProfileSave} />
}

function handleExplainWithAI(context) {
  setScienceContext(context)
  setActivePage('AI Science Explainer')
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
      onNavigate={(page) => setActivePage(page)}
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
  return <SpaceExplorer
  studentProfile={studentProfile}
  onExplain={handleExplainWithAI}
/>

case 'AI Science Explainer':
  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">
          AI Science Explainer
        </h1>
        <p className="mt-2 text-sm text-[#858D97]">
          Explore science through personalised AI explanations.
        </p>
      </div>

      <AIChat studentProfile={studentProfile}
      scienceContext={scienceContext}
      />
    </section>
  )

    default:
      return (
        <Dashboard
          onNavigate={(page, section) => {
            setActivePage(page)
            if (section) setEarthSection(section)
          }}
          studentProfile={studentProfile}
        />
      )
  }
}

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F5F6] md:flex">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-white/[0.08] bg-[#0D0F12] px-5 py-7 md:flex">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Eco<span className="text-[#A9D9E8]">Cosmos</span>
          </h1>
          <p className="mt-2 text-[10px] tracking-[0.2em] text-[#737B85]">
            EARTH & SPACE INTELLIGENCE
          </p>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.18em] text-[#626A74]">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => setActivePage(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    isActive
                      ? 'border border-white/[0.08] bg-white/[0.07] text-white'
                      : 'text-[#9299A3] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <Icon size={18} strokeWidth={1.7} />
                  {item.name}

                  {isActive && (
                    <ChevronRight
                      size={15}
                      className="ml-auto text-[#A9D9E8]"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
          <div className="flex items-center gap-2 text-xs text-[#A9D9E8]">
            <Radio size={14} />
            EcoCosmos System
          </div>
          <p className="mt-2 text-xs text-[#7D858F]">
            ATLAS Hackathon 2026
          </p>
          <p className="mt-1 text-xs text-[#626A74]">
            Team NextShiv
          </p>
        </div>
      </aside>

     <main className="min-w-0 flex-1 px-5 py-6 md:ml-64 md:px-9 md:py-8 lg:px-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-5 border-b border-white/[0.08] pb-6">
          <div>
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#A9D9E8]">
              SCIENTIFIC DATA PLATFORM · SC5
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              Mission Control
            </h2>
            <p className="mt-2 text-sm text-[#858D97]">
              Explore Earth. Discover Space. Understand Science.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="rounded-xl border border-white/[0.09] bg-white/[0.035] p-3 text-[#A5ADB7]"
            >
              <Search size={18} />
            </button>

            <button
              aria-label="Notifications"
              className="rounded-xl border border-white/[0.09] bg-white/[0.035] p-3 text-[#A5ADB7]"
            >
              <Bell size={18} />
            </button>
          </div>
        </header>

        {renderPage()}

        <footer className="mt-12 border-t border-white/[0.08] py-6 text-xs text-[#626A74]">
          EcoCosmos · Climate & Space Data Explorer · Team NextShiv
        </footer>
      </main>
    </div>
  )
}

export default MainLayout
