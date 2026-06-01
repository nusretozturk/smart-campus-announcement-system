import User from './User.js'

export default class Teacher extends User {
  constructor(id, name, notificationPreference) {
    super(id, name, 'Öğretmen', notificationPreference)
  }
}
