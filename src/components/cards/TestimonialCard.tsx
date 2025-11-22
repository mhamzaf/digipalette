'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  company: string
  role: string
  text: string
  rating: number
  delay?: number
}

export function TestimonialCard({ name, company, role, text, rating, delay = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="glass rounded-lg p-6"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed">
        &quot;{text}&quot;
      </p>

      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center text-white font-bold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {role} at {company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
