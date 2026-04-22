import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './components/layout/AdminLayout'
import { SiteLayout } from './components/layout/SiteLayout'
import { AppProvider } from './context/AppContext'
import { AdminAppointmentsPage } from './pages/admin/AdminAppointmentsPage'
import { AdminCalendarPage } from './pages/admin/AdminCalendarPage'
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage'
import { AdminServicesPage } from './pages/admin/AdminServicesPage'
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage'
import { BookPage } from './pages/site/BookPage'
import { BookingSuccessPage } from './pages/site/BookingSuccessPage'
import { GalleryPage } from './pages/site/GalleryPage'
import { HomePage } from './pages/site/HomePage'
import { ServicesPage } from './pages/site/ServicesPage'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/book/:serviceId" element={<BookPage />} />
          <Route path="/booking-success" element={<BookingSuccessPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="appointments" element={<AdminAppointmentsPage />} />
          <Route path="calendar" element={<AdminCalendarPage />} />
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="gallery" element={<AdminGalleryPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}

export default App
