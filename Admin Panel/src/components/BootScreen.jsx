import React from 'react'
import { motion } from 'framer-motion'

// Mirrors the portfolio website's "Booting Portfolio" loader
export default function BootScreen({ label = 'Booting Admin Panel' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 min-h-screen bg-[#0f172a]">
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full"
      />
      <div className="flex items-end text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-slate-400">
        <span>{label}</span>
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            className="text-brand-500"
          >
            .
          </motion.span>
        ))}
      </div>
    </div>
  )
}
