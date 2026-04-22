import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAppContext } from '../../context/AppContext'

export function HomePage() {
  const { settings } = useAppContext()
  const galleryMockTiles = [
    'תמונה תקריב גבות',
    'עוד רגעים מהחדר',
    'לימוד והשראה',
    'בית הסטודיו',
    '',
    'קהילה',
    'פעילות',
    'חסד',
  ]
  const faqItems = [
    {
      q: 'כמה זמן מחזיק הרמת ריסים/גבות?',
      a: 'בין 4 עד 8 שבועות.',
    },
    {
      q: 'האם הטיפול כואב או פוגע בשערה?',
      a: 'הטיפול לא כואב או פוגע בשערה, ובסוף הטיפול מתבצע שימוש בסרום אשר מסייע בתהליך שיקום השערה ושמירה על התוצאה.',
    },
    {
      q: 'מה ההבדל בין עיצוב גבות לשיקום גבות?',
      a: 'עיצוב גבות נועד לטיפוח הגבות, ושיקום גבות נועד לגבות פגומות שבסוף התהליך התוצאה תהיה מראה טבעי ומלא.',
    },
    {
      q: 'כמה זמן מחזיקה הדבקת ריסים?',
      a: 'הדבקת ריסים מחזיקה בממוצע עד 2 שבועות.',
    },
    {
      q: 'האם הדבקת ריסים פוגעת בריסים הטבעיות?',
      a: 'לא, הודות לשיטה מותאמת ולחומרים מיוחדים הריסים נשמרות ואין הרגשה של כובד בעיניים.',
    },
  ]
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const [openGalleryIndex, setOpenGalleryIndex] = useState<number | null>(null)

  const studioServices = [
    {
      id: 'srv-lash-lift',
      title: 'הרמת ריסים',
      description: 'מראה טבעי ומורם המדגיש את הריסים שלך ללא צורך במסקרה.',
      duration: '60 דקות',
      priceFrom: '₪260',
      note: 'התהליך כולל ניקוי, הרמה מדויקת וקיבוע עדין לתוצאה מחמיאה לאורך זמן.',
      icon: (
        <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.5 12c2.2-3.2 5-4.8 8.5-4.8s6.3 1.6 8.5 4.8c-2.2 3.2-5 4.8-8.5 4.8s-6.3-1.6-8.5-4.8Z" />
          <path d="M7.3 10.9c1.1 1 2.9 1.6 4.7 1.6 1.8 0 3.6-.6 4.7-1.6" />
          <path d="M9.6 14.6h4.8" />
        </svg>
      ),
    },
    {
      id: 'srv-lash-full',
      title: 'הדבקת ריסים',
      description: 'מראה מלא, נשי ומדויק בהתאמה אישית לסגנון הרצוי.',
      duration: '90 דקות',
      priceFrom: '₪350',
      note: 'בחירת אורך ועובי בהתאמה אישית, עם הדבקה מקצועית לשמירה על נוחות ומראה טבעי.',
      icon: (
        <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.2 13.2c2.2-3.1 4.8-4.7 7.8-4.7s5.6 1.6 7.8 4.7" />
          <path d="M6.5 10.7c.9.9 2.2 1.4 3.5 1.4m4 0c1.3 0 2.6-.5 3.5-1.4" />
          <path d="M7 14.8c1.2-.8 3.1-1.3 5-1.3s3.8.5 5 1.3" />
        </svg>
      ),
    },
    {
      id: 'srv-brow-design',
      title: 'עיצוב גבות',
      description: 'התאמה מקצועית למבנה הפנים למראה נקי ומחמיא.',
      duration: '40 דקות',
      priceFrom: '₪140',
      note: 'הטיפול מתחיל באבחון תווי הפנים ומסתיים בעיצוב מדויק שמדגיש את ההבעה הטבעית.',
      icon: (
        <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.8 14.4c2.3-2.7 5-4.1 8.2-4.1s5.9 1.4 8.2 4.1" />
          <path d="M5.7 11.2h4.7m2.2 0h5.7" />
          <path d="m10.3 8.1 1.7 1.7-1.7 1.7" />
        </svg>
      ),
    },
    {
      id: 'srv-brow-lift',
      title: 'הרמת גבות',
      description: 'מראה מורם ומסודר בגימור טבעי ועדין.',
      duration: '55 דקות',
      priceFrom: '₪220',
      note: 'שילוב טכניקה עדינה לעיצוב והרמה שנותן מראה מסודר, פתוח ומחמיא לפנים.',
      icon: (
        <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.6 15.1c2.2-2.8 5-4.2 8.4-4.2s6.2 1.4 8.4 4.2" />
          <path d="m9.3 8.7 2.7-2.7 2.7 2.7" />
          <path d="M12 6.1v4.7" />
          <path d="M8.2 17h7.6" />
        </svg>
      ),
    },
  ]
  return (
    <main id="top">
      <section className="lux-hero">
        <div className="lux-hero__visual">
          <img src="/hero-model.png" alt="מודל לטיפולי גבות וריסים" className="lux-hero__image" />
          <span className="lux-hero__fade" aria-hidden="true" />
        </div>

        <div className="lux-hero__content">
          <div className="lux-hero__content-inner">
            <h1 className="lux-hero__title">
              <span className="lux-hero__title-gradient" data-text="יופי שמתחיל במבט מושלם">
                יופי שמתחיל במבט מושלם
              </span>
            </h1>
            <p className="lux-hero__subtitle">
              עיצוב גבות מקצועי בהתאמה אישית, למראה טבעי, מדויק ומחמיא לפנים שלך.
            </p>
            <div className="lux-hero__actions">
              <Link className="btn btn-primary" to="/book">
                <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" ry="2.5" />
                  <line x1="3.5" y1="9" x2="20.5" y2="9" />
                  <line x1="8" y1="3.5" x2="8" y2="7" />
                  <line x1="16" y1="3.5" x2="16" y2="7" />
                </svg>
                <span className="btn-text">לקביעת תור</span>
              </Link>
              <Link className="btn btn-light" to="/gallery">
                <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="11 6 5 12 11 18" />
                </svg>
                <span className="btn-text">גלריית עבודות</span>
              </Link>
            </div>
            <p className="lux-hero__benefits-line">מראה טבעי • התאמה אישית • תוצאה מדויקת</p>
          </div>
        </div>
      </section>

      <div className="landing-content">
        <section className="container section about-section">
          <div className="about-section__inner">
            <h2>למה לבחור בסטודיו</h2>

            <div className="about-pillars">
              {[
                {
                  title: 'התאמה אישית למבנה הפנים',
                  subtitle: 'אבחון מדויק שמותאם לתווים שלך',
                  icon: (
                    <svg className="about-pillar__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 4.5c3.6 0 6.5 2.9 6.5 6.5s-2.9 6.5-6.5 6.5-6.5-2.9-6.5-6.5S8.4 4.5 12 4.5Z" />
                      <path d="M8.5 14.5c1-.9 2.2-1.4 3.5-1.4s2.5.5 3.5 1.4" />
                    </svg>
                  ),
                },
                {
                  title: 'מראה טבעי ועדין',
                  subtitle: 'תוצאה נקייה שמחמיאה בלי להכביד',
                  icon: (
                    <svg className="about-pillar__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.5 12c2.1-3.4 5.1-5.1 8.5-5.1s6.4 1.7 8.5 5.1c-2.1 3.4-5.1 5.1-8.5 5.1S5.6 15.4 3.5 12Z" />
                      <circle cx="12" cy="12" r="2.4" />
                    </svg>
                  ),
                },
                {
                  title: 'דיוק וסטריליות ברמה גבוהה',
                  subtitle: 'עבודה מוקפדת עם סטנדרט מקצועי גבוה',
                  icon: (
                    <svg className="about-pillar__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 4h8" />
                      <path d="M9 4v5l-3.2 5.3A3.2 3.2 0 0 0 8.5 19h7a3.2 3.2 0 0 0 2.7-4.7L15 9V4" />
                    </svg>
                  ),
                },
                {
                  title: 'יחס אישי וחוויית טיפול נעימה',
                  subtitle: 'ליווי קשוב באווירה רגועה ומכבדת',
                  icon: (
                    <svg className="about-pillar__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 20s-6.5-4.2-6.5-9.1A3.9 3.9 0 0 1 12 8.1a3.9 3.9 0 0 1 6.5 2.8C18.5 15.8 12 20 12 20Z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <article key={item.title} className="about-pillar">
                  {item.icon}
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="container section studio-services">
          <h2>שירותי הסטודיו</h2>
          <p className="lead studio-services__subtitle">טיפולים מקצועיים בהתאמה אישית למראה טבעי, מדויק ומחמיא.</p>
          <div className="studio-services-menu">
            {studioServices.map((service) => (
              <article key={service.id} className="service-row">
                <div className="service-row__main">
                  <div className="service-row__text">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <p className="service-note">{service.note}</p>
                  </div>
                </div>
                <div className="service-row__meta">
                  <div className="service-row__meta-icon">{service.icon}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="container section">
          <h2>גלריית תוצאות</h2>
          <p className="lead gallery-subtitle">לקוחות אמיתיות, תוצאות טבעיות ומדויקות.</p>
          <div className="gallery-showcase">
            {galleryMockTiles.map((title, index) => (
              <figure key={`${title}-${index}`} className={`gallery-tile gallery-tile--slot-${index + 1}`}>
                <button type="button" className="gallery-tile-btn" onClick={() => setOpenGalleryIndex(index)} aria-label={`פתחי תמונה ${title || index + 1}`}>
                  <div className="gallery-tile__inner">
                    <span className="gallery-star" aria-hidden="true">
                      ★
                    </span>
                    {title ? <span className="gallery-label">{title}</span> : null}
                  </div>
                </button>
              </figure>
            ))}
          </div>
        </section>
        {openGalleryIndex !== null ? (
          <div className="gallery-modal" role="dialog" aria-modal="true" aria-label="תצוגת גלריה" onClick={() => setOpenGalleryIndex(null)}>
            <div className="gallery-modal__card" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="gallery-modal__close" onClick={() => setOpenGalleryIndex(null)} aria-label="סגירה">
                ×
              </button>
              <div className="gallery-modal__preview">
                <span className="gallery-star" aria-hidden="true">
                  ★
                </span>
                {galleryMockTiles[openGalleryIndex] ? <h4>{galleryMockTiles[openGalleryIndex]}</h4> : <h4>תמונה מהגלריה</h4>}
              </div>
            </div>
          </div>
        ) : null}

        <section className="container section reviews">
          <h2>לקוחות מספרות</h2>
          <div className="cards">
            {[
              'שירות מדויק ומקצועי, התוצאה טבעית ויפה.',
              'הכי נוח שקבעתי תור אונליין בדקה.',
              'יחס אישי, סטודיו מהמם וממש רגוע.',
            ].map((text) => (
              <article key={text} className="card">
                <p className="stars">★★★★★</p>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container section faq">
          <div className="faq-split">
            <aside className="faq-intro card">
              <h2>שאלות נפוצות</h2>
              <p className="lead">כל מה שחשוב לדעת לפני קביעת התור.</p>
              <Link className="btn btn-primary" to="/book">
                קבעי תור
              </Link>
            </aside>

            <div className="faq-accordion">
              {faqItems.map((item, index) => {
                const isOpen = openFaqIndex === index
                return (
                  <article key={item.q} className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span className="faq-plus">{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className={`faq-panel ${isOpen ? 'faq-panel-open' : ''}`}>
                      <p>{item.a}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footer-grid">
            <div className="footer-col">
              <img src="/amit-logo.png" alt="Amit" className="footer-logo" />
              <p className="muted">סטודיו לעיצוב גבות והרמת ריסים</p>
              <p>הרצליה</p>
            </div>
            <div className="footer-col">
              <h4>קישורים מהירים</h4>
              <a href="/#top">בית</a>
              <a href="/#services">שירותים</a>
              <a href="/#gallery">גלריה</a>
            </div>
            <div className="footer-col">
              <h4>יצירת קשר</h4>
              <div className="social-row">
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 11.7c0 4.5-3.7 8.3-8.3 8.3-1.4 0-2.8-.4-4-1L4 20l1-3.6a8.3 8.3 0 1 1 15-.7Z" />
                    <path d="M8.7 9.1c.2-.4.4-.5.7-.5h.6c.2 0 .4.1.5.4l.7 1.8c.1.3 0 .5-.1.7l-.5.6c.5.9 1.3 1.7 2.3 2.2l.6-.4c.2-.1.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.6c0 .3-.1.6-.4.7-.5.3-1.1.4-1.6.3-2.9-.4-5.8-3.2-6.2-6.1-.1-.5 0-1.1.3-1.6Z" />
                  </svg>
                </a>
                <a href={settings.instagram} target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="4" />
                    <circle cx="12" cy="12" r="3.5" />
                    <circle cx="17.2" cy="6.8" r="1" />
                  </svg>
                </a>
                <a href="https://www.tiktok.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.5 4v9.2a3.8 3.8 0 1 1-3-3.7" />
                    <path d="M14.5 4c1 .9 2.1 1.5 3.5 1.6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="container footer-bottom-row">
              <p>© 2026 Amit Beauty Studio. כל הזכויות שמורות.</p>
              <p className="footer-credit">
                Built by{' '}
                <a href="https://www.sg-digital.net/" target="_blank" rel="noreferrer">
                  S.G Digita
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
