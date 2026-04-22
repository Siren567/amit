import { useAppContext } from '../../context/AppContext'

export function AdminGalleryPage() {
  const { gallery } = useAppContext()
  return (
    <section>
      <h1>ניהול גלריה</h1>
      <p className="muted">העלאה/עריכה מסומנות כנקודות הרחבה לחיבור Backend.</p>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <article className="gallery-item card" key={item.id}>
            <img src={item.imageUrl} alt={item.title} />
            <h4>{item.title}</h4>
            <p className="muted">סוג: {item.type}</p>
            <p className="muted">{item.featured ? 'מוצג באתר' : 'לא מוצג'}</p>
            <div className="actions">
              <button>עריכה</button>
              <button>הסתרה</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
