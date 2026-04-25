'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cyberspace-950">
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-6xl font-display font-bold mb-8"
      >
        <span className="bg-gradient-to-r from-plasma-cyan via-white to-plasma-magenta bg-clip-text text-transparent">
          CONFLUX
        </span>
      </motion.div>

      {/* Animated loader */}
      <div className="relative">
        {/* Outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-2 border-plasma-cyan/30 border-t-plasma-cyan rounded-full"
        />
        {/* Inner ring (counter-rotate) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 w-12 h-12 border-2 border-plasma-magenta/30 border-t-plasma-magenta rounded-full"
        />
        {/* Centered icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles size={16} className="text-plasma-amber animate-pulse" />
        </div>
      </div>

      {/* Loading text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-white/50 font-mono text-xs uppercase tracking-widest"
      >
        Initializing Audio Core...
      </motion.p>
    </div>
  )
}
