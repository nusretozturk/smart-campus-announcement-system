import Student from './Student.js'
import Teacher from './Teacher.js'

export const sampleUsers = [
  new Student(1, 'Ali', 'email'),
  new Student(2, 'Ayşe', 'sms'),
  new Teacher(3, 'Mehmet', 'mobile'),
]

export function getUserById(id) {
  return sampleUsers.find((user) => user.id === id) ?? null
}

export function getUsersByRole(role) {
  return sampleUsers.filter((user) => user.role === role)
}
