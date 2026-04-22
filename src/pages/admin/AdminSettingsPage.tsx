import { useAppContext } from '../../context/AppContext'

export function AdminSettingsPage() {
  const { settings, availabilityRules, blockedTimes } = useAppContext()
  return (
    <section>
      <h1>הגדרות העסק</h1>
      <div className="cards">
        <article className="card">
          <h3>פרטי עסק</h3>
          <p>שם: {settings.businessName}</p>
          <p>כתובת: {settings.address}</p>
          <p>טלפון: {settings.phone}</p>
          <p>אינסטגרם: {settings.instagram}</p>
        </article>
        <article className="card">
          <h3>מדיניות הזמנות</h3>
          <p>{settings.bookingPolicy}</p>
          <p>{settings.cancellationPolicy}</p>
          <p>מרווח בין תורים: {settings.bufferMinutes} דקות</p>
          <p>נדרש אישור ידני: {settings.requireApproval ? 'כן' : 'לא'}</p>
        </article>
        <article className="card">
          <h3>זמינות קבועה</h3>
          {availabilityRules.map((rule) => (
            <p key={rule.weekday}>
              יום {rule.weekday}: {rule.enabled ? `${rule.hours?.start}-${rule.hours?.end}` : 'סגור'}
            </p>
          ))}
        </article>
        <article className="card">
          <h3>חסימות ידניות</h3>
          {blockedTimes.map((block) => (
            <p key={block.id}>
              {block.date} | {block.startTime}-{block.endTime} | {block.reason}
            </p>
          ))}
        </article>
      </div>
    </section>
  )
}
