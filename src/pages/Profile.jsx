
import { useEffect, useState } from 'react'
import StudentProfileForm from '../components/profile/StudentProfileForm'
import { CheckCircle2, X } from 'lucide-react'

function Profile({ profile, onSave, onBack }) {
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (!showSuccess) return

    const timer = setTimeout(() => {
      setShowSuccess(false)
    }, 7000)

    return () => clearTimeout(timer)
  }, [showSuccess])

  function handleSave(updatedProfile) {
    onSave(updatedProfile)
    setShowSuccess(true)
  }

  return (
    <section className="relative mx-auto w-full max-w-2xl">
      {showSuccess && (
        <div
          role="status"
          className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-[#10251F]/95 px-4 py-3 shadow-lg"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-400" size={21} />
            <div>
              <p className="text-sm font-semibold text-emerald-300">
                Profile updated successfully!
              </p>
              <p className="mt-1 text-xs text-emerald-200/65">
                Your learning profile has been saved.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSuccess(false)}
            aria-label="Dismiss notification"
            className="text-emerald-200/60 transition hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="cosmos-glass cosmos-glass-hover rounded-2xl p-6 sm:p-8">
        <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
          STUDENT SETTINGS
        </p>

        <h1 className="mt-3 text-2xl font-semibold text-white">
          Your Profile
        </h1>

        <p className="mb-7 mt-2 text-sm text-[#A0AAB7]">
          Update your learning preferences whenever you like.
        </p>

        <StudentProfileForm
          initialProfile={profile}
          onSave={handleSave}
          submitLabel="Save changes"
        />

        <button
          type="button"
          onClick={onBack}
          className="mt-4 w-full rounded-xl border border-white/[0.09] px-5 py-3 text-sm text-[#9299A3] transition hover:bg-white/[0.04] hover:text-white"
        >
          Back to Mission Control
        </button>
      </div>
    </section>
  )
}

export default Profile
