import User from './User.js'

export default class Student extends User {
  constructor(id, name, notificationPreference) {
    super(id, name, 'Öğrenci', notificationPreference)
  }
}
