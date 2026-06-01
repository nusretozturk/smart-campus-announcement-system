# React + Vite
# Akıllı Kampüs Duyuru ve Bildirim Yönetim Sistemi

## BİL 3204 - Yazılım Mimari ve Tasarımı Final Projesi

### Proje Hakkında

Bu proje, BİL 3204 Yazılım Mimari ve Tasarımı dersi final ödevi kapsamında geliştirilmiştir.

Sistem, üniversite kampüslerinde duyuruların oluşturulmasını, yayınlanmasını ve ilgili kullanıcılara otomatik olarak bildirilmesini sağlamaktadır.

Kullanıcılar farklı roller ve bildirim tercihleri ile sisteme eklenebilmektedir.

---

## Özellikler

### Kullanıcı Yönetimi

* Öğrenci ekleme
* Öğretmen ekleme
* Kullanıcı silme
* Bildirim tercihi belirleme

Bildirim tercihleri:

* E-posta
* SMS
* Mobil Bildirim

---

### Duyuru Yönetimi

* Sınav duyurusu oluşturma
* Etkinlik duyurusu oluşturma
* Geçmiş duyuruları görüntüleme
* Hedef kitle seçerek duyuru yayınlama

Hedef kitle seçenekleri:

* Sadece Öğrenciler
* Sadece Öğretmenler
* Tüm Kullanıcılar

---

### Bildirim Sistemi

* E-posta bildirimi
* SMS bildirimi
* Mobil bildirim

Yayınlanan duyurular sonucunda ilgili kullanıcılara otomatik bildirim gönderilmektedir.

---

### Kalıcı Veri Saklama

Aşağıdaki veriler Local Storage kullanılarak saklanmaktadır:

* Kullanıcılar
* Duyurular
* Bildirim geçmişi

Tarayıcı kapatılsa veya sayfa yenilense bile veriler korunmaktadır.

---

## Kullanılan Tasarım Desenleri

### Observer Pattern

Yeni bir duyuru yayınlandığında ilgili kullanıcıların otomatik olarak bilgilendirilmesi için kullanılmıştır.

Kullanılan sınıflar:

* AnnouncementPublisher
* Observer
* StudentObserver
* TeacherObserver

---

### Factory Pattern

Duyuru ve bildirim nesnelerinin merkezi bir yapı üzerinden oluşturulması için kullanılmıştır.

Kullanılan sınıflar:

#### Duyurular

* AnnouncementFactory
* ExamAnnouncement
* EventAnnouncement

#### Bildirimler

* NotificationFactory
* EmailNotification
* SMSNotification
* MobileNotification

---

### Singleton Pattern

Sistemde yalnızca bir adet bildirim merkezi bulunmasını sağlamak amacıyla kullanılmıştır.

Kullanılan sınıf:

* NotificationCenter

---

## Kullanılan Teknolojiler

* React
* JavaScript
* Vite
* Local Storage

---

## Uygulamanın Çalıştırılması

Gerekli paketleri yüklemek için:

```bash
npm install
```

Uygulamayı çalıştırmak için:

```bash
npm run dev
```

---

## Örnek Senaryo

1. Sisteme kullanıcı eklenir.
2. Kullanıcıların bildirim tercihleri belirlenir.
3. Yeni bir duyuru oluşturulur.
4. Hedef kitle seçilir.
5. Duyuru yayınlanır.
6. Observer Pattern ilgili kullanıcıları bilgilendirir.
7. Notification Factory uygun bildirim nesnesini oluşturur.
8. Notification Center bildirimleri gönderir.
9. Bildirim geçmişi kayıt altına alınır.

---

## Geliştirici



Nusret Öztürk

