import { useState } from 'react'
import { useAppContext } from '../../context/AppContext'

export function AdminCustomersPage() {
  const { customers, appointments, services } = useAppContext()
  const [term, setTerm] = useState('')
  const filtered = customers.filter((c) => c.fullName.includes(term) || c.phone.includes(term))

  return (
    <section>
      <h1>ניהול לקוחות</h1>
      <div className="card toolbar">
        <input placeholder="חיפוש לפי שם או טלפון" value={term} onChange={(e) => setTerm(e.target.value)} />
      </div>
      <div className="cards">
        {filtered.map((customer) => {
          const history = appointments.filter((a) => a.customerId === customer.id)
          const favorite = customer.favoriteServiceIds
            .map((id) => services.find((s) => s.id === id)?.title)
            .filter(Boolean)
            .join(', ')
          return (
            <article key={customer.id} className="card">
              <h3>{customer.fullName}</h3>
              <p>{customer.phone}</p>
              <p className="muted">ביקורים: {history.length}</p>
              <p className="muted">שירותים מועדפים: {favorite || '—'}</p>
              <p className="muted">ביקור אחרון: {customer.lastVisitDate ?? 'טרם בוצע'}</p>
              {customer.flagged && <span className="badge">לקוחה חוזרת</span>}
            </article>
          )
        })}
      </div>
    </section>
  )
}
