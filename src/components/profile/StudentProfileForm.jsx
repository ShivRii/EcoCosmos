
import { useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import EcoIcon from '../icons/EcoIcon'

function StudentProfileForm({
  initialProfile,
  onSave,
  submitLabel = 'Continue',
  showSuccess = false,
  onDismissSuccess,
}) {
  const [name, setName] = useState(initialProfile?.name || '')
  const [classLevel, setClassLevel] = useState(
    initialProfile?.classLevel || ''
  )
  const [birthYear, setBirthYear] = useState(
    initialProfile?.birthYear || ''
  )
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!classLevel) {
      setError('Please select your current class.')
      return
    }

    const currentYear = new Date().getFullYear()
    const year = birthYear.trim()

    if (
      year &&
      (!/^\d{4}$/.test(year) ||
        Number(year) < 1900 ||
        Number(year) > currentYear)
    ) {
      setError(
        `Enter a valid birth year between 1900 and ${currentYear}.`
      )
      return
    }

    setError('')

    onSave({
      name: name.trim(),
      classLevel,
      birthYear: year,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div>
        <div className="mb-3 flex items-center gap-2 text-[#A9D9E8]">
          <EcoIcon name="profile" size={17} />
          <label className="text-sm font-medium text-white">
            Your name{' '}
            <span className="text-[#737B85]">(Optional)</span>
          </label>
        </div>

        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={40}
          placeholder="Enter your name"
          className="w-full rounded-xl border border-white/[0.09] bg-[#111419] px-4 py-3 text-sm outline-none transition focus:border-[#A9D9E8]/50"
        />
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-[#A9D9E8]">
          <EcoIcon name="overview" size={18} />
          <span className="text-sm font-medium text-white">
            Which class are you studying in? *
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {['5', '9', '11'].map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={classLevel === level}
              onClick={() => {
                setClassLevel(level)
                setError('')
              }}
              className={`rounded-xl border px-3 py-4 text-sm transition ${
                classLevel === level
                  ? 'border-[#A9D9E8]/60 bg-[#A9D9E8]/10 text-[#A9D9E8]'
                  : 'border-white/[0.09] bg-[#111419] text-[#9299A3] hover:border-white/20'
              }`}
            >
              Class {level}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-[#A9D9E8]">
          <EcoIcon name="lifetime" size={17} />
          <label className="text-sm font-medium text-white">
            Birth year{' '}
            <span className="text-[#737B85]">(Optional)</span>
          </label>
        </div>

        <input
          type="number"
          min="1900"
          max={new Date().getFullYear()}
          value={birthYear}
          onChange={(event) => setBirthYear(event.target.value)}
          placeholder="e.g. 2012"
          className="w-full rounded-xl border border-white/[0.09] bg-[#111419] px-4 py-3 text-sm outline-none transition focus:border-[#A9D9E8]/50"
        />

        <p className="mt-2 text-xs text-[#737B85]">
          Used only for your optional My Lifetime experience.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!classLevel}
        className="w-full rounded-xl bg-[#A9D9E8] px-5 py-3.5 text-sm font-semibold text-[#08090B] transition hover:bg-[#C4E7F1] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitLabel}
      </button>

      {showSuccess && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-[#10251F]/95 px-4 py-3 shadow-lg"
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
            onClick={onDismissSuccess}
            aria-label="Dismiss notification"
            className="text-emerald-200/60 transition hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <p className="text-center text-xs text-[#626A74]">
        Your profile is stored locally on this device.
      </p>
    </form>
  )
}

export default StudentProfileForm
