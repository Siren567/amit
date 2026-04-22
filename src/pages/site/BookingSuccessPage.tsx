import { Link, useSearchParams } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

export function BookingSuccessPage() {
  const [search] = useSearchParams()
  const id = search.get('id')
  const { appointments, services, settings } = useAppContext()
  const appointment = appointments.find((a) => a.id === id)
  const service = services.find((s) => s.id === appointment?.serviceId)

  return (
    <main className="container section" dir="rtl">
      <article className="card success-card">
        <h1>התור נקבע בהצלחה</h1>
        <p>שלחנו לך עדכון ונעדכן גם ב-WhatsApp עם אישור סופי.</p>
        <p>
          שירות: <strong>{service?.title ?? '-'}</strong>
        </p>
        <p>
          תאריך ושעה: <strong>{appointment?.date ?? '-'} {appointment?.startTime ?? ''}</strong>
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer">
            יצירת קשר ב-WhatsApp
          </a>
          <Link className="btn btn-light" to="/">
            חזרה לאתר
          </Link>
        </div>
      </article>
    </main>
  )
}
