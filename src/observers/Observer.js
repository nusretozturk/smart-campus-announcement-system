/**
 * Soyut Observer sınıfı.
 * Alt sınıflar update() metodunu uygulamak zorundadır.
 */
export default class Observer {
  constructor() {
    if (new.target === Observer) {
      throw new TypeError('Observer soyut sınıfı doğrudan örneklenemez.')
    }
  }

  update(_announcement) {
    throw new Error('update() metodu alt sınıflar tarafından uygulanmalıdır.')
  }
}
