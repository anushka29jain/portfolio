import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Brief branded loading screen shown while fonts/assets settle in on first paint.
export default function LoadingScreen() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
              className="w-14 h-14 rounded-full border-2 border-white/10 border-t-primary-light border-r-accent"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-sm tracking-[0.3em] uppercase text-slate-400"
            >
              Anushka Jain
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
