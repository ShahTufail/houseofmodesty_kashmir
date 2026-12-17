import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import SiteLayout from './layouts/SiteLayout.jsx'
import CatalogPage from './pages/CatalogPage.jsx'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="Catalog" element={<CatalogPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
