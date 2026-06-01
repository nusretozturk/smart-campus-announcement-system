export const TARGET_AUDIENCES = ['students', 'teachers', 'all']

export const TARGET_AUDIENCE_LABELS = {
  students: 'Öğrenciler',
  teachers: 'Öğretmenler',
  all: 'Tüm Kullanıcılar',
}

export function validateTargetAudience(audience) {
  const normalized = audience?.toLowerCase()

  if (!TARGET_AUDIENCES.includes(normalized)) {
    throw new Error(
      `Geçersiz hedef kitle: "${audience}". Desteklenen değerler: ${TARGET_AUDIENCES.join(', ')}`,
    )
  }

  return normalized
}

export function getTargetAudienceLabel(audience) {
  return TARGET_AUDIENCE_LABELS[audience] ?? 'Tüm Kullanıcılar'
}

export function shouldNotifyObserver(observer, targetAudience) {
  const audience = targetAudience ?? 'all'

  if (audience === 'all') {
    return true
  }

  if (audience === 'students') {
    return observer.constructor.name === 'StudentObserver'
  }

  if (audience === 'teachers') {
    return observer.constructor.name === 'TeacherObserver'
  }

  return false
}
