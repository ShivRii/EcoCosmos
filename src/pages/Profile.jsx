
import { useEffect, useState } from 'react'
import StudentProfileForm from '../components/profile/StudentProfileForm'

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
          showSuccess={showSuccess}
          onDismissSuccess={() => setShowSuccess(false)}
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
