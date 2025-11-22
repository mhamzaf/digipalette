'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number
}

interface ServiceCardProps {
  title: string
  description: string
  icon: keyof typeof LucideIcons
  slug: string
  delay?: number
}

export function ServiceCard({ title, description, icon, slug, delay = 0 }: ServiceCardProps) {
  const IconComponent = LucideIcons[icon] as React.ComponentType<IconProps>

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Link href={`/services/${slug}`}>
        <div className="glass glass-hover p-6 rounded-xl h-full cursor-pointer group">
          <div className="mb-4 p-3 w-fit rounded-lg bg-gradient-to-br from-primary-700/20 to-primary-900/20 dark:from-primary-700/40 dark:to-primary-900/40 group-hover:bg-gradient-to-br group-hover:from-primary-700/30 group-hover:to-primary-900/30 transition-all">
            {IconComponent && (
              <IconComponent 
                size={28} 
                className="text-primary-700 dark:text-primary-500" 
              />
            )}
          </div>

          <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">
            {title}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            {description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-primary-700 dark:text-primary-500 font-medium text-sm group-hover:gap-3 transition-all">
            Learn More
            <span className="inline-block">→</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
