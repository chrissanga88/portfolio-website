import { Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import CertificationsPage from './pages/CertificationsPage.tsx'
import EducationPage from './pages/EducationPage.tsx'
import ExperiencePage from './pages/ExperiencePage.tsx'
import HomePage from './pages/HomePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="education" element={<EducationPage />} />
        <Route path="certifications" element={<CertificationsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
