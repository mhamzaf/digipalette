'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface ProjectCardProps {
  title: string
  category: string
  description: string
  image: string
  delay?: number
}

export function ProjectCard({ title, category, description, image, delay = 0 }: ProjectCardProps) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-xl glass-hover p-6 h-full">
        {/* Background Icon/Image */}
        <div className="absolute top-0 right-0 text-8xl opacity-10 group-hover:opacity-20 transition-opacity duration-300">
          {image}
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-700/20 dark:bg-primary-700/40 text-primary-700 dark:text-primary-500">
              {category}
            </span>
            <motion.span
              animate={isHovered ? { x: 5 } : { x: 0 }}
              className="text-xl"
            >
              →
            </motion.span>
          </div>

          <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-500 transition-colors">
            {title}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            {description}
          </p>

          <motion.div
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-white/10"
          >
            <p className="text-xs text-slate-500 dark:text-slate-500">
              View Case Study →
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
