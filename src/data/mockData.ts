import type {
  Appointment,
  AvailabilityRule,
  BlockedTime,
  BusinessSettings,
  Customer,
  GalleryItem,
  NotificationItem,
  Service,
  ServiceCategory,
} from '../types'

const today = new Date()
const iso = (d: Date) => d.toISOString().slice(0, 10)

const plusDays = (days: number) => {
  const d = new Date(today)
  d.setDate(d.getDate() + days)
  return iso(d)
}

export const categories: ServiceCategory[] = [
  { id: 'brows', name: 'גבות', description: 'עיצוב ושיקום מראה הגבות' },
  { id: 'lashes', name: 'ריסים', description: 'הדגשה והרמה של קו הריסים' },
  { id: 'advanced', name: 'טיפולים מתקדמים', description: 'למינציה וטיפולי פרימיום' },
]

export const services: Service[] = [
  {
    id: 'srv-brow-design',
    categoryId: 'brows',
    title: 'עיצוב גבות',
    description: 'התאמת מבנה גבות מדויק לתווי הפנים',
    durationMinutes: 40,
    priceFrom: 140,
    active: true,
    prepInstructions: 'להגיע ללא איפור באזור הגבות.',
    aftercareNotes: 'להימנע ממגע מיותר באזור למשך 24 שעות.',
  },
  {
    id: 'srv-brow-lift',
    categoryId: 'brows',
    title: 'הרמת גבות',
    description: 'מראה מורם ומסודר בגימור טבעי',
    durationMinutes: 55,
    priceFrom: 220,
    active: true,
    prepInstructions: 'יש להימנע מטיפול פילינג ביום הטיפול.',
    aftercareNotes: 'להימנע מחשיפה לחום ישיר ל-24 שעות.',
  },
  {
    id: 'srv-lash-full',
    categoryId: 'lashes',
    title: 'הלחמת ריסים',
    description: 'הדבקה מלאה במראה עשיר ומאוזן',
    durationMinutes: 120,
    priceFrom: 380,
    active: true,
    prepInstructions: 'להגיע ללא מסקרה ועדשות במידת האפשר.',
    aftercareNotes: 'אין להרטיב את הריסים 24 שעות ראשונות.',
  },
  {
    id: 'srv-lash-fill',
    categoryId: 'lashes',
    title: 'מילוי ריסים',
    description: 'חידוש ומילוי עדין לשמירה על נפח',
    durationMinutes: 75,
    priceFrom: 250,
    active: true,
    prepInstructions: 'להגיע עם ריסים נקיים ממוצרי שמן.',
    aftercareNotes: 'מומלץ להשתמש במברשת ריסים ייעודית.',
  },
  {
    id: 'srv-lash-lift',
    categoryId: 'advanced',
    title: 'הרמת ריסים',
    description: 'עיקול טבעי שמאיר את העין',
    durationMinutes: 60,
    priceFrom: 260,
    active: true,
    prepInstructions: 'אין להשתמש במסקרה עמידה יום לפני.',
    aftercareNotes: 'להימנע משפשוף העיניים ב-24 שעות הראשונות.',
  },
  {
    id: 'srv-lamination',
    categoryId: 'advanced',
    title: 'למינציה',
    description: 'שיקום, ייצוב ומראה מסודר לטווח ארוך',
    durationMinutes: 70,
    priceFrom: 280,
    active: true,
    prepInstructions: 'יש לשתף ברגישויות עור ידועות.',
    aftercareNotes: 'להימנע ממוצרי ניקוי חזקים ליומיים.',
  },
]

export const customers: Customer[] = [
  {
    id: 'c1',
    fullName: 'שני כהן',
    phone: '052-4441122',
    email: 'shani@example.com',
    favoriteServiceIds: ['srv-lash-fill'],
    flagged: true,
    lastVisitDate: plusDays(-10),
  },
  {
    id: 'c2',
    fullName: 'טל לוי',
    phone: '054-9871001',
    favoriteServiceIds: ['srv-brow-design'],
    flagged: false,
    lastVisitDate: plusDays(-20),
  },
]

export const appointments: Appointment[] = [
  {
    id: 'a1',
    serviceId: 'srv-lash-full',
    customerId: 'c1',
    date: plusDays(0),
    startTime: '10:00',
    endTime: '12:00',
    status: 'approved',
    notes: 'רגישות קלה לדבק',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'a2',
    serviceId: 'srv-brow-design',
    customerId: 'c2',
    date: plusDays(1),
    startTime: '12:30',
    endTime: '13:10',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
]

export const availabilityRules: AvailabilityRule[] = [
  { weekday: 0, enabled: false, breaks: [] },
  { weekday: 1, enabled: true, hours: { start: '09:00', end: '19:00' }, breaks: [{ start: '14:00', end: '15:00' }] },
  { weekday: 2, enabled: true, hours: { start: '09:00', end: '19:00' }, breaks: [{ start: '13:30', end: '14:15' }] },
  { weekday: 3, enabled: true, hours: { start: '09:00', end: '18:30' }, breaks: [{ start: '14:00', end: '14:45' }] },
  { weekday: 4, enabled: true, hours: { start: '09:00', end: '20:00' }, breaks: [{ start: '15:00', end: '16:00' }] },
  { weekday: 5, enabled: true, hours: { start: '09:00', end: '15:00' }, breaks: [] },
  { weekday: 6, enabled: false, breaks: [] },
]

export const blockedTimes: BlockedTime[] = [
  { id: 'b1', date: plusDays(2), startTime: '11:00', endTime: '13:00', reason: 'הדרכה מקצועית' },
  { id: 'b2', date: plusDays(4), startTime: '09:00', endTime: '10:30', reason: 'חסימת בוקר' },
]

export const settings: BusinessSettings = {
  businessName: 'Amit Beauty Studio',
  ownerName: 'עמית',
  phone: '050-5552211',
  whatsapp: '972505552211',
  instagram: 'https://www.instagram.com/eyebrows.by.amit/',
  address: 'הרצליה',
  bookingPolicy: 'קביעת תור מותנית באישור סופי ובהתאם לזמינות.',
  cancellationPolicy: 'ביטול עד 24 שעות מראש ללא חיוב.',
  bufferMinutes: 10,
  requireApproval: true,
  holdPendingAppointments: true,
  slotIntervalMinutes: 15,
  leadTimeHours: 3,
  allowSameDayBooking: true,
}

export const gallery: GalleryItem[] = [
  { id: 'g1', title: 'הרמת ריסים - לפני', type: 'before', imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80', featured: true },
  { id: 'g2', title: 'הרמת ריסים - אחרי', type: 'after', imageUrl: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80', featured: true },
  { id: 'g3', title: 'עיצוב גבות', type: 'result', imageUrl: 'https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=900&q=80', featured: false },
  { id: 'g4', title: 'הלחמת ריסים', type: 'result', imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80', featured: true },
]

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    type: 'new-booking',
    title: 'תור חדש התקבל',
    message: 'טל לוי ביקשה תור לעיצוב גבות.',
    createdAt: new Date().toISOString(),
    read: false,
  },
]
