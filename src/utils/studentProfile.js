
const STORAGE_KEY = 'ecocosmos_student_profile'

export function getStudentProfile() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (!saved) return null

    const profile = JSON.parse(saved)

    if (!['5', '9', '11'].includes(profile.classLevel)) {
      return null
    }

    return {
      name: profile.name || '',
      classLevel: profile.classLevel,
      birthYear: profile.birthYear || '',
    }
  } catch {
    return null
  }
}

export function saveStudentProfile(profile) {
  const cleanProfile = {
    name: (profile.name || '').trim(),
    classLevel: profile.classLevel,
    birthYear: profile.birthYear || '',
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(cleanProfile)
  )

  return cleanProfile
}
