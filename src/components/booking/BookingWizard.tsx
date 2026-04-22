import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'
import { generateSlots } from '../../utils/scheduling'

const steps = ['קטגוריה', 'שירות', 'תאריך', 'שעה', 'פרטים', 'אישור']

export function BookingWizard({ preselectedServiceId }: { preselectedServiceId?: string }) {
  const navigate = useNavigate()
  const { categories, services, appointments, blockedTimes, availabilityRules, settings, createBooking } =
    useAppContext()

  const [step, setStep] = useState(preselectedServiceId ? 2 : 1)
  const [categoryId, setCategoryId] = useState('')
  const [serviceId, setServiceId] = useState(preselectedServiceId ?? '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [policy, setPolicy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', notes: '' })

  const selectedService = services.find((s) => s.id === serviceId)

  const availableSlots = useMemo(() => {
    if (!date || !selectedService) return []
    return generateSlots({
      date,
      service: selectedService,
      appointments,
      blockedTimes,
      availabilityRules,
      settings,
    })
  }, [appointments, availabilityRules, blockedTimes, date, selectedService, settings])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!selectedService || !date || !time || !policy || !form.fullName || !form.phone) {
      setError('יש למלא את כל השדות החובה ולאשר מדיניות תורים.')
      return
    }
    const appointment = createBooking({
      serviceId: selectedService.id,
      date,
      startTime: time,
      customer: form,
      notes: form.notes,
    })
    navigate(`/booking-success?id=${appointment.id}`)
  }

  return (
    <section className="container booking-section">
      <div className="stepper">
        {steps.map((label, index) => {
          const idx = index + 1
          return (
            <div key={label} className={`step ${step >= idx ? 'active' : ''}`}>
              <span>{idx}</span>
              <small>{label}</small>
            </div>
          )
        })}
      </div>

      <form onSubmit={onSubmit} className="booking-grid">
        <div className="card booking-card">
          {step === 1 && (
            <>
              <h3>בחרי קטגוריית טיפול</h3>
              <div className="chip-grid">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    className={`chip ${categoryId === cat.id ? 'chip-active' : ''}`}
                    onClick={() => {
                      setCategoryId(cat.id)
                      setStep(2)
                    }}
                  >
                    <strong>{cat.name}</strong>
                    <small>{cat.description}</small>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>בחרי שירות</h3>
              <div className="list">
                {services
                  .filter((s) => !categoryId || s.categoryId === categoryId)
                  .map((service) => (
                    <button
                      type="button"
                      key={service.id}
                      className={`list-row ${serviceId === service.id ? 'selected' : ''}`}
                      onClick={() => {
                        setServiceId(service.id)
                        setStep(3)
                      }}
                    >
                      <div>
                        <strong>{service.title}</strong>
                        <small>{service.description}</small>
                      </div>
                      <div>
                        <strong>{service.durationMinutes} דק'</strong>
                        <small>החל מ-₪{service.priceFrom}</small>
                      </div>
                    </button>
                  ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3>בחרי תאריך</h3>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
              <button type="button" className="btn" disabled={!date} onClick={() => setStep(4)}>
                המשך לבחירת שעה
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <h3>בחרי שעה פנויה</h3>
              <div className="slots">
                {availableSlots.length ? (
                  availableSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      className={`slot ${time === slot ? 'slot-active' : ''}`}
                      onClick={() => setTime(slot)}
                    >
                      {slot}
                    </button>
                  ))
                ) : (
                  <p className="muted">אין זמינות לתאריך שנבחר.</p>
                )}
              </div>
              <button type="button" className="btn" disabled={!time} onClick={() => setStep(5)}>
                המשך לפרטי לקוחה
              </button>
            </>
          )}

          {step === 5 && (
            <>
              <h3>פרטי הזמנה</h3>
              <div className="form-grid">
                <input placeholder="שם מלא *" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
                <input placeholder="טלפון *" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                <input placeholder="אימייל (אופציונלי)" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
                <textarea placeholder="הערות (אופציונלי)" value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
              </div>
              <label className="checkbox">
                <input type="checkbox" checked={policy} onChange={(e) => setPolicy(e.target.checked)} />
                אני מאשרת את מדיניות התורים
              </label>
              <button type="button" className="btn" onClick={() => setStep(6)}>
                מעבר לסיכום
              </button>
            </>
          )}

          {step === 6 && (
            <>
              <h3>סיכום ואישור</h3>
              <p>
                <strong>{selectedService?.title}</strong> בתאריך {date} בשעה {time}
              </p>
              <p>שם: {form.fullName || '-'}</p>
              <p>טלפון: {form.phone || '-'}</p>
              {error && <p className="error">{error}</p>}
              <button className="btn btn-primary" type="submit">
                אישור קביעת תור
              </button>
            </>
          )}
        </div>

        <aside className="card summary-panel">
          <h4>סיכום הזמנה</h4>
          <p>שירות: {selectedService?.title ?? 'לא נבחר'}</p>
          <p>משך: {selectedService?.durationMinutes ?? '-'} דק'</p>
          <p>מחיר: החל מ-₪{selectedService?.priceFrom ?? '-'}</p>
          <p>תאריך: {date || 'לא נבחר'}</p>
          <p>שעה: {time || 'לא נבחרה'}</p>
          <button type="button" className="btn btn-light" onClick={() => setStep(Math.max(1, step - 1))}>
            חזרה לשלב קודם
          </button>
        </aside>
      </form>
    </section>
  )
}
