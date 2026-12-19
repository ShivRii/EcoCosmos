import StudentProfileForm from '../components/profile/StudentProfileForm'

function Profile({ profile, onSave, onBack }) {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-white/[0.08] bg-[#101216] p-6 sm:p-8">
      <p className="text-[10px] tracking-[0.2em] text-[#A9D9E8]">
        STUDENT SETTINGS
      </p>

      <h1 className="mt-3 text-2xl font-semibold">
        Your Profile
      </h1>

      <p className="mb-7 mt-2 text-sm text-[#858D97]">
        Update your learning preferences whenever you like.
      </p>

      <StudentProfileForm
        initialProfile={profile}
        onSave={onSave}
        submitLabel="Save changes"
      />

      <button
        onClick={onBack}
        className="mt-4 w-full rounded-xl border border-white/[0.09] px-5 py-3 text-sm text-[#9299A3] transition hover:bg-white/[0.04] hover:text-white"
      >
        Back to Mission Control
      </button>
    </section>
  )
}

export default Profile