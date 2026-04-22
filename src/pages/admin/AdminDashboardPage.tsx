import { useAppContext } from '../../context/AppContext'

export function AdminDashboardPage() {
  const { appointments, customers, services } = useAppContext()
  const today = new Date().toISOString().slice(0, 10)
  const todayAppointments = appointments.filter((a) => a.date === today)
  const pending = appointments.filter((a) => a.status === 'pending').length
  const completed = appointments.filter((a) => a.status === 'completed').length
  const completionRate = appointments.length ? Math.round((completed / appointments.length) * 100) : 0

  const cards = [
    ['תורים היום', String(todayAppointments.length)],
    ['ממתינים לאישור', String(pending)],
    ['סה"כ לקוחות', String(customers.length)],
    ['שירותים פעילים', String(services.filter((s) => s.active).length)],
    ['השלמה חודשית', `${completionRate}%`],
  ]

  return (
    <section>
      <h1>דשבורד ניהול</h1>
      <div className="stats-grid">
        {cards.map(([label, value]) => (
          <article key={label} className="card">
            <p className="muted">{label}</p>
            <strong className="stat-value">{value}</strong>
          </article>
        ))}
      </div>

      <article className="card">
        <h3>תורים קרובים</h3>
        <div className="list">
          {appointments.slice(0, 6).map((a) => (
            <div key={a.id} className="list-row">
              <div>
                <strong>{a.date}</strong>
                <small>{a.startTime}</small>
              </div>
              <span className={`badge status-${a.status}`}>{a.status}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}
