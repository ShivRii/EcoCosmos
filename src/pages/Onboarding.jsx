import { Orbit } from 'lucide-react'
import StudentProfileForm from '../components/profile/StudentProfileForm'

function Onboarding({ onComplete }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08090B] px-5 py-10 text-white">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <div className="mb-5 inline-flex rounded-2xl border border-white/[0.08] bg-[#111419] p-4 text-[#A9D9E8]">
            <Orbit size={28} />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Eco<span className="text-[#A9D9E8]">Cosmos</span>
          </h1>

          <p className="mt-3 text-sm text-[#858D97]">
            Explore Earth. Discover Space. Understand Science.
          </p>
        </div>

        <section className="rounded-2xl border border-white/[0.08] bg-[#101216] p-6 sm:p-8">
          <p className="text-[10px] font-medium tracking-[0.2em] text-[#A9D9E8]">
            PERSONALISE YOUR EXPERIENCE
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            Welcome, Explorer.
          </h2>

          <p className="mb-7 mt-2 text-sm leading-6 text-[#858D97]">
            Tell us a little about your learning preferences.
            We'll adapt your scientific exploration accordingly.
          </p>

          <StudentProfileForm onSave={onComplete} />
        </section>
      </div>
    </main>
  )
}

export default Onboarding