import { createContext, useContext, useMemo, useState } from 'react'
import {
  appointments as initialAppointments,
  availabilityRules as initialAvailability,
  blockedTimes as initialBlockedTimes,
  categories,
  customers as initialCustomers,
  gallery as initialGallery,
  notifications as initialNotifications,
  services as initialServices,
  settings as initialSettings,
} from '../data/mockData'
import type {
  Appointment,
  AppointmentStatus,
  AvailabilityRule,
  BlockedTime,
  BusinessSettings,
  Customer,
  GalleryItem,
  NotificationItem,
  Service,
  ServiceCategory,
} from '../types'
import { addMinutesToTime } from '../utils/scheduling'

interface NewBookingPayload {
  serviceId: string
  date: string
  startTime: string
  customer: Pick<Customer, 'fullName' | 'phone' | 'email' | 'notes'>
  notes?: string
}

interface AppContextValue {
  categories: ServiceCategory[]
  services: Service[]
  customers: Customer[]
  appointments: Appointment[]
  availabilityRules: AvailabilityRule[]
  blockedTimes: BlockedTime[]
  settings: BusinessSettings
  gallery: GalleryItem[]
  notifications: NotificationItem[]
  createBooking: (payload: NewBookingPayload) => Appointment
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void
  rescheduleAppointment: (appointmentId: string, date: string, startTime: string, duration: number) => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [services] = useState<Service[]>(initialServices)
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments)
  const [availabilityRules] = useState<AvailabilityRule[]>(initialAvailability)
  const [blockedTimes] = useState<BlockedTime[]>(initialBlockedTimes)
  const [settings] = useState<BusinessSettings>(initialSettings)
  const [gallery] = useState<GalleryItem[]>(initialGallery)
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications)

  const createBooking = (payload: NewBookingPayload) => {
    const service = services.find((s) => s.id === payload.serviceId)
    if (!service) throw new Error('Service not found')

    const existingCustomer = customers.find((c) => c.phone === payload.customer.phone)
    const customerId = existingCustomer?.id ?? `c-${Date.now()}`
    if (!existingCustomer) {
      setCustomers((prev) => [
        ...prev,
        {
          id: customerId,
          fullName: payload.customer.fullName,
          phone: payload.customer.phone,
          email: payload.customer.email,
          notes: payload.customer.notes,
          favoriteServiceIds: [service.id],
          flagged: false,
          lastVisitDate: undefined,
        },
      ])
    }

    const appointment: Appointment = {
      id: `a-${Date.now()}`,
      customerId,
      serviceId: service.id,
      date: payload.date,
      startTime: payload.startTime,
      endTime: addMinutesToTime(payload.startTime, service.durationMinutes + settings.bufferMinutes),
      status: settings.requireApproval ? 'pending' : 'approved',
      notes: payload.notes,
      createdAt: new Date().toISOString(),
    }

    setAppointments((prev) => [...prev, appointment])
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        type: 'new-booking',
        title: 'בקשת תור חדשה',
        message: `${payload.customer.fullName} ביקשה תור ל-${service.title}`,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ])
    return appointment
  }

  const updateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    setAppointments((prev) => prev.map((a) => (a.id === appointmentId ? { ...a, status } : a)))
  }

  const rescheduleAppointment = (appointmentId: string, date: string, startTime: string, duration: number) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? {
              ...a,
              date,
              startTime,
              endTime: addMinutesToTime(startTime, duration + settings.bufferMinutes),
              status: 'pending',
            }
          : a,
      ),
    )
  }

  const value = useMemo(
    () => ({
      categories,
      services,
      customers,
      appointments,
      availabilityRules,
      blockedTimes,
      settings,
      gallery,
      notifications,
      createBooking,
      updateAppointmentStatus,
      rescheduleAppointment,
    }),
    [appointments, availabilityRules, blockedTimes, customers, gallery, notifications, services, settings],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used within AppProvider')
  return context
}
