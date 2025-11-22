'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface StatCounterProps {
  number: number
  label: string
  suffix?: string
  delay?: number
}

export function StatCounter({ number, label, suffix = '', delay = 0 }: StatCounterProps) {
  const [count, setCount] = useState(0)

  React.useEffect(() => {
    let start = 0
    const end = number
    const duration = 2000
    const increment = end / (duration / 50)

    const timer = setInterval(() => {
      start += increment
      if (start > end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 50)

    return () => clearInterval(timer)
  }, [number])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-900 to-primary-700 dark:from-primary-700 dark:to-neutral-50 bg-clip-text text-transparent mb-2">
        {count}
        {suffix}
      </div>
      <p className="text-slate-600 dark:text-slate-400 font-medium">{label}</p>
    </motion.div>
  )
}
