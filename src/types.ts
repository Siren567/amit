export type AppointmentStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'completed'
  | 'canceled'
  | 'no-show'

export interface ServiceCategory {
  id: string
  name: string
  description: string
}

export interface Service {
  id: string
  categoryId: string
  title: string
  description: string
  durationMinutes: number
  priceFrom: number
  active: boolean
  prepInstructions: string
  aftercareNotes: string
}

export interface Customer {
  id: string
  fullName: string
  phone: string
  email?: string
  notes?: string
  favoriteServiceIds: string[]
  lastVisitDate?: string
  flagged: boolean
}

export interface Appointment {
  id: string
  serviceId: string
  customerId: string
  date: string
  startTime: string
  endTime: string
  status: AppointmentStatus
  notes?: string
  internalNotes?: string
  createdAt: string
}

export interface DayHours {
  start: string
  end: string
}

export interface AvailabilityRule {
  weekday: number
  enabled: boolean
  hours?: DayHours
  breaks: Array<{ start: string; end: string }>
}

export interface BlockedTime {
  id: string
  date: string
  startTime: string
  endTime: string
  reason: string
}

export interface BusinessSettings {
  businessName: string
  ownerName: string
  phone: string
  whatsapp: string
  instagram: string
  address: string
  bookingPolicy: string
  cancellationPolicy: string
  bufferMinutes: number
  requireApproval: boolean
  holdPendingAppointments: boolean
  slotIntervalMinutes: number
  leadTimeHours: number
  allowSameDayBooking: boolean
}

export interface GalleryItem {
  id: string
  title: string
  type: 'before' | 'after' | 'result'
  imageUrl: string
  featured: boolean
}

export interface NotificationItem {
  id: string
  type: 'new-booking' | 'pending' | 'approved' | 'rejected' | 'reminder' | 'rescheduled'
  title: string
  message: string
  createdAt: string
  read: boolean
}
