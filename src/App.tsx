import { MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { BackToTop } from './components/ui/BackToTop.tsx'
import { LanguageProvider } from './i18n.tsx'
import { useSmoothAnchors } from './lib/smoothScroll.ts'
import { sections } from './sections.tsx'

export default function App() {
  useSmoothAnchors()

  return (
    <LanguageProvider>
      {/* Honors the visitor's "reduce motion" setting for every animation */}
      <MotionConfig reducedMotion="user">
        <Header />
        <main id="main">{sections}</main>
        <Footer />
        <BackToTop />
      </MotionConfig>
    </LanguageProvider>
  )
}
