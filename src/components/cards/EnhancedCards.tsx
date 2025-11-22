'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import { HoverScaleEffect } from '@/components/animations/AdvancedAnimations'

/**
 * Enhanced Service Card with hover effects
 */
export function ServiceCard({
  icon: Icon,
  title,
  description,
  features = [],
}: {
  icon: React.ComponentType<{ size: number; className: string }>
  title: string
  description: string
  features?: string[]
}) {
  return (
    <HoverScaleEffect>
      <motion.div
        whileHover={{ y: -8 }}
        className="relative group h-full"
      >
        <div className="relative h-full p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg dark:shadow-slate-900/30 transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-900/50">
          {/* Animated Background Gradient */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 bg-gradient-to-br from-primary-700 to-primary-900 transition-opacity duration-300" />

          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="mb-6 w-16 h-16 rounded-xl bg-gradient-to-br from-primary-700/10 to-primary-900/10 dark:from-primary-700/20 dark:to-primary-900/20 flex items-center justify-center"
          >
            <Icon size={32} className="text-primary-700 dark:text-primary-500" />
          </motion.div>

          {/* Content */}
          <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white relative z-10">
            {title}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed relative z-10">
            {description}
          </p>

          {/* Features List */}
          {features.length > 0 && (
            <ul className="space-y-2 mb-6 relative z-10">
              {features.map((feature, i) => (
                <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary-700 dark:bg-primary-500 mt-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* Arrow Icon */}
          <motion.div
            className="text-primary-700 dark:text-primary-500 relative z-10"
            whileHover={{ x: 5 }}
          >
            <ArrowRight size={24} />
          </motion.div>
        </div>
      </motion.div>
    </HoverScaleEffect>
  )
}

/**
 * Enhanced Project Card with image and hover effects
 */
export function ProjectCard({
  image,
  title,
  category,
  description,
  tags = [],
}: {
  image: string
  title: string
  category: string
  description: string
  tags?: string[]
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-lg dark:shadow-slate-900/30 hover:shadow-2xl dark:hover:shadow-slate-900/50 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden bg-slate-200 dark:bg-slate-700">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Category Badge */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
          className="absolute top-4 left-4 px-3 py-1 bg-primary-700 text-white text-xs font-semibold rounded-full"
        >
          {category}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Learn More Link */}
        <motion.div
          className="flex items-center gap-2 text-primary-700 dark:text-primary-500 font-semibold text-sm"
          whileHover={{ x: 5 }}
        >
          View Project <ArrowRight size={16} />
        </motion.div>
      </div>
    </motion.div>
  )
}

/**
 * Enhanced Testimonial Card with star rating
 */
export function TestimonialCard({
  name,
  role,
  company,
  message,
  image,
  rating = 5,
}: {
  name: string
  role: string
  company: string
  message: string
  image?: string
  rating?: number
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg dark:shadow-slate-900/30 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300"
    >
      {/* Star Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="text-yellow-400"
          >
            <Star size={18} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Message */}
      <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed">
        "{message}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {image && (
          <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 flex-shrink-0">
            <Image
              src={image}
              alt={name}
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div>
          <p className="font-bold text-slate-900 dark:text-white">{name}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {role} at {company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Feature Item Card
 */
export function FeatureItem({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ size: number; className: string }>
  title: string
  description: string
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center"
    >
      <motion.div
        whileHover={{ rotate: 10, scale: 1.1 }}
        className="mb-4 mx-auto w-16 h-16 rounded-xl bg-gradient-to-br from-primary-700/10 to-primary-900/10 dark:from-primary-700/20 dark:to-primary-900/20 flex items-center justify-center"
      >
        <Icon size={32} className="text-primary-700 dark:text-primary-500" />
      </motion.div>
      <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}

/**
 * CTA Card with gradient background
 */
export function CTACard({
  title,
  description,
  buttonText = 'Get Started',
  buttonHref = '/contact',
}: {
  title: string
  description: string
  buttonText?: string
  buttonHref?: string
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-3xl p-12 md:p-16 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white text-center"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          {description}
        </p>
        <Link
          href={buttonHref}
          className="inline-block px-8 py-4 bg-white text-primary-700 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 font-semibold"
        >
          {buttonText}
        </Link>
      </div>
    </motion.div>
  )
}
