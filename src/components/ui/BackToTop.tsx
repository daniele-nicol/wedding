import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useT } from '../../i18n.tsx'

const text = {
  it: { label: 'Torna su' },
  en: { label: 'Back to top' },
}

/** Floating button that appears once the visitor has scrolled past the hero. */
export function BackToTop() {
  const t = useT(text)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.2)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#hero"
          aria-label={t.label}
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full bg-primary-strong text-surface shadow-lg shadow-ink/20 md:right-8 md:bottom-8"
        >
          <ArrowUp aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
