import { useParams } from 'react-router-dom'
import { BookingWizard } from '../../components/booking/BookingWizard'

export function BookPage() {
  const { serviceId } = useParams()
  return (
    <main dir="rtl">
      <section className="container section">
        <h1>קביעת תור אונליין</h1>
        <p className="lead">תהליך קצר, ברור ומדויק - בחירת טיפול, שעה ואישור.</p>
      </section>
      <BookingWizard preselectedServiceId={serviceId} />
    </main>
  )
}
