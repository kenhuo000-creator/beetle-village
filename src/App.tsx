import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import GuidePage from './pages/GuidePage'
import BusinessPage from './pages/BusinessPage'
import QuizPage from './pages/QuizPage'
import RecordsPage from './pages/RecordsPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
        </Route>
      </Routes>
    </>
  )
}
