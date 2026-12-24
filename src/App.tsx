import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { GetInTouchModal } from './components/GetInTouchModal'
import { ScrollProgressBar } from './components/Motion'
import { Navbar } from './components/Navbar'
import { AboutPage } from './pages/AboutPage'
import { AiPage } from './pages/AiPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ImpactPage } from './pages/ImpactPage'
import { MySpaakPage } from './pages/MySpaakPage'
import { WhatWeDoPage } from './pages/WhatWeDoPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])
  return null
}

function AppShell() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined)
  const [isAiDark, setIsAiDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ai-theme') === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('ai-theme', isAiDark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [isAiDark])

  const handleOpenGetInTouch = (defaultCategory?: string) => {
    setModalTopic(defaultCategory)
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#0D0A02] overflow-x-clip">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar
        onOpenGetInTouch={handleOpenGetInTouch}
        isAiDark={isAiDark}
        onToggleAiDark={() => setIsAiDark((prev) => !prev)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenGetInTouch={handleOpenGetInTouch} />}
          />
          <Route
            path="/our-spaak"
            element={<WhatWeDoPage />}
          />
          <Route
            path="/what-we-do"
            element={<Navigate to="/our-spaak" replace />}
          />
          <Route
            path="/about"
            element={<AboutPage onOpenGetInTouch={handleOpenGetInTouch} />}
          />
          <Route
            path="https://myspaak.com"
            element={<MySpaakPage onOpenGetInTouch={handleOpenGetInTouch} />}
          />
          <Route
            path="/contact"
            element={<ContactPage onOpenGetInTouch={handleOpenGetInTouch} />}
          />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/ai" element={<AiPage isDark={isAiDark} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenGetInTouch={handleOpenGetInTouch} />

      {modalOpen && (
        <GetInTouchModal
          key={modalTopic ?? 'default'}
          initialTopic={modalTopic}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
