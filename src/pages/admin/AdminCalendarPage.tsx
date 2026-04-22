import { useAppContext } from '../../context/AppContext'

export function AdminCalendarPage() {
  const { appointments, services, customers } = useAppContext()
  const grouped = appointments.reduce<Record<string, typeof appointments>>((acc, item) => {
    acc[item.date] = acc[item.date] ? [...acc[item.date], item] : [item]
    return acc
  }, {})

  return (
    <section>
      <h1>יומן תורים</h1>
      <p className="muted">תצוגת יום/שבוע/חודש (מבנה מוכן להרחבה).</p>
      <div className="cards">
        {Object.entries(grouped).map(([date, list]) => (
          <article key={date} className="card">
            <h3>{date}</h3>
            <div className="list">
              {list.map((appointment) => {
                const service = services.find((s) => s.id === appointment.serviceId)
                const customer = customers.find((c) => c.id === appointment.customerId)
                return (
                  <div className="list-row" key={appointment.id}>
                    <div>
                      <strong>
                        {appointment.startTime} - {service?.title}
                      </strong>
                      <small>{customer?.fullName}</small>
                    </div>
                    <span className={`badge status-${appointment.status}`}>{appointment.status}</span>
                  </div>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
