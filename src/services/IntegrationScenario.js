import AnnouncementFactory from '../factories/AnnouncementFactory.js'
import NotificationCenter from '../singleton/NotificationCenter.js'
import announcementService from './AnnouncementService.js'

export const TEST_SCENARIO = {
  type: 'exam',
  title: 'Vize Tarihi Güncellendi',
  content: 'Bilgisayar Mimarisi vizesi 10 Haziran tarihine alınmıştır.',
  targetAudience: 'students',
}

export const FLOW_STEP_LABELS = [
  'Announcement Created',
  'Announcement Published',
  'Student Notified',
  'Teacher Notified',
  'Email Sent',
  'SMS Sent',
  'Mobile Notification Sent',
]

const STEP_DELAY_MS = 350

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function createPendingSteps() {
  return FLOW_STEP_LABELS.map((label) => ({
    label,
    detail: '',
    status: 'pending',
  }))
}

function logHeader() {
  console.log('\n========================================')
  console.log('  AKILLI KAMPÜS - TEST SENARYOSU')
  console.log('  Observer + Factory + Singleton')
  console.log('========================================')
}

export async function runIntegrationTest(onProgress) {
  const steps = createPendingSteps()
  const historyBefore = NotificationCenter.getInstance().getHistory().length

  const updateStep = async (index, detail) => {
    steps[index] = {
      ...steps[index],
      detail,
      status: 'done',
    }
    onProgress?.([...steps])
    await wait(STEP_DELAY_MS)
  }

  logHeader()

  console.log('\n--- Kullanıcılar (Observer abonelikleri) ---')
  announcementService.getUsers().forEach((user) => {
    console.log(
      `  ${user.role} ${user.name} → ${user.notificationPreference}`,
    )
  })

  steps[0].status = 'active'
  onProgress?.([...steps])

  console.log('\n--- AnnouncementFactory → ExamAnnouncement ---')
  const examAnnouncement = AnnouncementFactory.createAnnouncement(
    TEST_SCENARIO.type,
    TEST_SCENARIO.title,
    TEST_SCENARIO.content,
    TEST_SCENARIO.targetAudience,
  )
  console.log(`  Sınıf: ${examAnnouncement.constructor.name}`)
  console.log(`  Başlık: "${examAnnouncement.title}"`)
  console.log(`  İçerik: "${examAnnouncement.content}"`)

  await updateStep(
    0,
    `${examAnnouncement.constructor.name}: "${examAnnouncement.title}"`,
  )

  steps[1].status = 'active'
  onProgress?.([...steps])

  console.log('\n--- AnnouncementPublisher → publish ---')
  const published = announcementService.publishAnnouncementInstance(examAnnouncement)
  console.log(`  Duyuru yayınlandı: "${published.title}"`)

  await updateStep(1, `"${published.title}" tüm observer'lara iletildi`)

  const scenarioNotifications = NotificationCenter.getInstance()
    .getHistory()
    .slice(0, NotificationCenter.getInstance().getHistory().length - historyBefore)

  const students = scenarioNotifications.filter((n) => n.user.role === 'Öğrenci')
  const teachers = scenarioNotifications.filter((n) => n.user.role === 'Öğretmen')

  steps[2].status = 'active'
  onProgress?.([...steps])
  console.log('\n--- StudentObserver → bildirim ---')
  students.forEach((n) => {
    console.log(`  Öğrenci ${n.user.name} bilgilendirildi (${n.notificationType})`)
  })
  await updateStep(
    2,
    students.map((n) => n.user.name).join(', ') || '—',
  )

  steps[3].status = 'active'
  onProgress?.([...steps])
  console.log('\n--- TeacherObserver → bildirim ---')
  teachers.forEach((n) => {
    console.log(`  Öğretmen ${n.user.name} bilgilendirildi (${n.notificationType})`)
  })
  await updateStep(
    3,
    teachers.map((n) => n.user.name).join(', ') || '—',
  )

  const channelSteps = [
    { index: 4, type: 'email', label: 'Email Sent' },
    { index: 5, type: 'sms', label: 'SMS Sent' },
    { index: 6, type: 'mobile', label: 'Mobile Notification Sent' },
  ]

  for (const channel of channelSteps) {
    steps[channel.index].status = 'active'
    onProgress?.([...steps])

    const record = scenarioNotifications.find(
      (n) => n.notificationType === channel.type,
    )

    if (record) {
      console.log(
        `\n--- NotificationFactory + NotificationCenter → ${channel.type} ---`,
      )
      console.log(
        `  [${record.notificationType.toUpperCase()}] ${record.user.name} -> ${record.message}`,
      )
      await updateStep(
        channel.index,
        `${record.user.name}: ${record.message}`,
      )
    } else {
      await updateStep(channel.index, 'Bu senaryoda gönderilmedi')
    }
  }

  console.log('\n========================================')
  console.log('  TEST SENARYOSU TAMAMLANDI')
  console.log('========================================\n')

  return {
    announcement: published,
    notifications: scenarioNotifications,
    flowSteps: steps,
  }
}
