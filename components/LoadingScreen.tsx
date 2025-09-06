'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 60)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loading-screen">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-6xl font-orbitron font-bold text-glow-red glow-text mb-4">
            ROHAN TANWAR
          </h1>
          <p className="text-xl font-rajdhani text-gray-300">
            Initializing Portfolio System...
          </p>
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '300px' }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="mx-auto mb-4"
        >
          <div className="w-full bg-cyber-gray rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-glow-red to-red-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm font-rajdhani text-gray-400"
        >
          Loading: {progress}%
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-xs font-orbitron text-gray-500"
        >
          <p>SYSTEM: Portfolio v1.0</p>
          <p>THEME: Cyberpunk Red</p>
          <p>STATUS: Initializing 3D Environment...</p>
        </motion.div>
      </div>
    </div>
  )
} 