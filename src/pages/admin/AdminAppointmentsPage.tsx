import { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import type { AppointmentStatus } from '../../types'

const statuses: AppointmentStatus[] = ['pending', 'approved', 'rejected', 'completed', 'canceled', 'no-show']

export function AdminAppointmentsPage() {
  const { appointments, customers, services, updateAppointmentStatus, rescheduleAppointment } = useAppContext()
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'all'>('all')

  const filtered = appointments.filter((a) => statusFilter === 'all' || a.status === statusFilter)

  return (
    <section>
      <h1>ניהול תורים</h1>
      <div className="card toolbar">
        <label>סינון לפי סטטוס</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as AppointmentStatus | 'all')}>
          <option value="all">הכל</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>לקוחה</th>
              <th>שירות</th>
              <th>תאריך</th>
              <th>שעה</th>
              <th>סטטוס</th>
              <th>פעולות</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((appointment) => {
              const customer = customers.find((c) => c.id === appointment.customerId)
              const service = services.find((s) => s.id === appointment.serviceId)
              return (
                <tr key={appointment.id}>
                  <td>{customer?.fullName}</td>
                  <td>{service?.title}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.startTime}</td>
                  <td>
                    <span className={`badge status-${appointment.status}`}>{appointment.status}</span>
                  </td>
                  <td className="actions">
                    <button onClick={() => updateAppointmentStatus(appointment.id, 'approved')}>אשרי</button>
                    <button onClick={() => updateAppointmentStatus(appointment.id, 'rejected')}>דחי</button>
                    <button onClick={() => updateAppointmentStatus(appointment.id, 'completed')}>הושלם</button>
                    <button
                      onClick={() =>
                        rescheduleAppointment(
                          appointment.id,
                          appointment.date,
                          appointment.startTime,
                          service?.durationMinutes ?? 60,
                        )
                      }
                    >
                      דחי לבחינה
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
