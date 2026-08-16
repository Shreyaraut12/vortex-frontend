'use client'
import { motion } from 'framer-motion'

export function AnimatedFile({ filename, tone = 'default' }) {
  const toneClasses =
    tone === 'staged'
      ? 'border-green-500/30 bg-green-500/10 text-green-300'
      : 'border-white/10 bg-white/5 text-gray-300'

  return (
    <motion.div
      layoutId={`file-${filename}`}
      layout
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-mono ${toneClasses}`}
    >
      <span className="text-xs opacity-60">📄</span>
      {filename}
    </motion.div>
  )
}
