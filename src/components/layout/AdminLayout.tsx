import { NavLink, Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const links = [
  { to: '/admin', label: 'דשבורד' },
  { to: '/admin/appointments', label: 'תורים' },
  { to: '/admin/calendar', label: 'יומן' },
  { to: '/admin/services', label: 'שירותים' },
  { to: '/admin/customers', label: 'לקוחות' },
  { to: '/admin/settings', label: 'הגדרות' },
  { to: '/admin/gallery', label: 'גלריה' },
]

export function AdminLayout() {
  const { notifications } = useAppContext()
  return (
    <div className="admin-shell" dir="rtl">
      <aside className="admin-sidebar">
        <h2>ניהול הסטודיו</h2>
        <p className="muted">ממשק ניהול תורים ושירותים</p>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/admin'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="card">
          <h4>התראות</h4>
          <strong>{notifications.filter((n) => !n.read).length}</strong>
          <p className="muted">ממתינות לטיפול</p>
        </div>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  )
}
