import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

export function ServicesPage() {
  const { services, categories } = useAppContext()
  return (
    <main className="container section" dir="rtl">
      <h1>השירותים שלנו</h1>
      <div className="cards">
        {services.map((service) => {
          const category = categories.find((c) => c.id === service.categoryId)
          return (
            <article className="card" key={service.id}>
              <p className="eyebrow">{category?.name}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p className="muted">
                {service.durationMinutes} דקות | החל מ-₪{service.priceFrom}
              </p>
              <p className="muted">הכנה: {service.prepInstructions}</p>
              <Link className="btn btn-primary" to={`/book/${service.id}`}>
                קבעי תור לשירות
              </Link>
            </article>
          )
        })}
      </div>
    </main>
  )
}
