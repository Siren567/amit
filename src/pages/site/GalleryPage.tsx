import { useAppContext } from '../../context/AppContext'

export function GalleryPage() {
  const { gallery } = useAppContext()
  return (
    <main className="container section" dir="rtl">
      <h1>גלריית עבודות</h1>
      <p className="lead">לפני/אחרי ותוצאות נבחרות מהסטודיו.</p>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <figure className="gallery-item" key={item.id}>
            <img src={item.imageUrl} alt={item.title} />
            <figcaption>
              {item.title} {item.featured ? '• נבחר' : ''}
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  )
}
