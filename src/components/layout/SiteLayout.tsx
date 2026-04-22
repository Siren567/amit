import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'

export function SiteLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <div className="site-shell" dir="rtl">
      <header className="site-header">
        <div className="container top-nav-row">
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="פתחי תפריט"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
          <NavLink className="brand brand-center" to="/">
            <img src="/amit-logo.png" alt="עמית" className="brand-logo" />
          </NavLink>
          <nav className={`main-nav ${mobileMenuOpen ? 'main-nav-open' : ''}`}>
            <a href="/#top" onClick={closeMobileMenu}>
              בית
            </a>
            <a href="/#services" onClick={closeMobileMenu}>
              שירותים
            </a>
            <a href="/#gallery" onClick={closeMobileMenu}>
              גלריה
            </a>
          </nav>
          <NavLink className="cta-nav" to="/book" onClick={closeMobileMenu}>
            לקביעת תור
          </NavLink>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
