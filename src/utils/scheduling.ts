import type { Appointment, AvailabilityRule, BlockedTime, BusinessSettings, Service } from '../types'

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

const toTime = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

const overlaps = (startA: number, endA: number, startB: number, endB: number) =>
  Math.max(startA, startB) < Math.min(endA, endB)

export const addMinutesToTime = (time: string, minutes: number) => toTime(toMinutes(time) + minutes)

export function generateSlots(params: {
  date: string
  service: Service
  appointments: Appointment[]
  blockedTimes: BlockedTime[]
  availabilityRules: AvailabilityRule[]
  settings: BusinessSettings
}) {
  const { date, service, appointments, blockedTimes, availabilityRules, settings } = params
  const day = new Date(date).getDay()
  const rule = availabilityRules.find((r) => r.weekday === day)
  if (!rule?.enabled || !rule.hours) return []

  const now = new Date()
  const target = new Date(date)
  const startMinutes = toMinutes(rule.hours.start)
  const endMinutes = toMinutes(rule.hours.end)
  const required = service.durationMinutes + settings.bufferMinutes
  const slots: string[] = []

  for (
    let current = startMinutes;
    current + service.durationMinutes <= endMinutes;
    current += settings.slotIntervalMinutes
  ) {
    const slotStart = current
    const slotEnd = current + required

    if (!settings.allowSameDayBooking && target.toDateString() === now.toDateString()) continue

    if (target.toDateString() === now.toDateString()) {
      const leadLimit = now.getHours() * 60 + now.getMinutes() + settings.leadTimeHours * 60
      if (slotStart < leadLimit) continue
    }

    const inBreak = rule.breaks.some((b) => overlaps(slotStart, slotEnd, toMinutes(b.start), toMinutes(b.end)))
    if (inBreak) continue

    const inBlocked = blockedTimes
      .filter((b) => b.date === date)
      .some((b) => overlaps(slotStart, slotEnd, toMinutes(b.startTime), toMinutes(b.endTime)))
    if (inBlocked) continue

    const conflict = appointments
      .filter((a) => a.date === date)
      .filter((a) => settings.holdPendingAppointments || a.status !== 'pending')
      .filter((a) => !['rejected', 'canceled', 'no-show'].includes(a.status))
      .some((a) => overlaps(slotStart, slotEnd, toMinutes(a.startTime), toMinutes(a.endTime)))
    if (conflict) continue

    slots.push(toTime(slotStart))
  }

  return slots
}
