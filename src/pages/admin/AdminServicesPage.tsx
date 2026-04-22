import { useAppContext } from '../../context/AppContext'

export function AdminServicesPage() {
  const { services, categories } = useAppContext()
  return (
    <section>
      <h1>ניהול שירותים</h1>
      <p className="muted">מבנה CRUD מוכן לחיבור API אמיתי.</p>
      <div className="cards">
        {services.map((service) => (
          <article key={service.id} className="card">
            <h3>{service.title}</h3>
            <p>{categories.find((c) => c.id === service.categoryId)?.name}</p>
            <p className="muted">
              {service.durationMinutes} דק' | ₪{service.priceFrom} | {service.active ? 'פעיל' : 'לא פעיל'}
            </p>
            <p className="muted">הנחיות הכנה: {service.prepInstructions}</p>
            <div className="actions">
              <button>עריכה</button>
              <button>השבתה</button>
              <button>מחיקה</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
