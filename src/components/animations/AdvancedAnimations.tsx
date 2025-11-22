'use client'

import { motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

/**
 * Scroll Reveal - Fade in element when it enters viewport
 */
export function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 50, x: 0 }
      case 'down':
        return { y: -50, x: 0 }
      case 'left':
        return { x: 50, y: 0 }
      case 'right':
        return { x: -50, y: 0 }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...getInitialPosition() }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Stagger Container - Animates children with stagger effect
 */
export function StaggerContainer({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Stagger Item - Child item for StaggerContainer
 */
export function StaggerItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut' },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Number Counter - Animated number increment
 */
export function CounterNumber({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const motionValue = useMotionValue(0)
  const roundedValue = useTransform(motionValue, (latest) => Math.round(latest))
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const unsubscribe = roundedValue.onChange((v) => setDisplayValue(v))
    return unsubscribe
  }, [roundedValue])

  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  return <div ref={ref}>{displayValue}+</div>
}

/**
 * Parallax Section - Parallax background effect
 */
export function ParallaxSection({
  children,
  offset = 50,
}: {
  children: React.ReactNode
  offset?: number
}) {
  const ref = useRef(null)
  const y = useMotionValue(0)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const element = ref.current as HTMLElement
        const rect = element.getBoundingClientRect()
        const scrollY = window.scrollY
        const elementY = element.offsetTop
        const distance = scrollY - elementY
        y.set(distance * 0.5)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [y])

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  )
}

/**
 * Hover Scale Effect - Scale on hover with shadow
 */
export function HoverScaleEffect({
  children,
  scale = 1.05,
  duration = 0.3,
}: {
  children: React.ReactNode
  scale?: number
  duration?: number
}) {
  return (
    <motion.div
      whileHover={{ scale }}
      transition={{ duration, ease: 'easeOut' }}
      className="cursor-pointer"
    >
      {children}
    </motion.div>
  )
}

/**
 * Page Transition - Fade in/out on route change
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Gradient Text Animation - Animated gradient text
 */
export function GradientText({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      className={`bg-gradient-to-r from-primary-900 via-primary-700 to-primary-800 dark:from-primary-700 dark:via-primary-500 dark:to-neutral-50 bg-clip-text text-transparent bg-300% ${className}`}
      animate={{ backgroundPosition: ['0%', '100%'] }}
      transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Floating Animation - Smooth floating effect
 */
export function FloatingElement({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Pulse Animation - Pulsing glow effect
 */
export function PulseGlow({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      className={className}
      animate={{ boxShadow: ['0 0 0 0 rgba(29, 84, 108, 0.7)', '0 0 0 10px rgba(29, 84, 108, 0)'] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Slide-In Animation - Slide in from direction
 */
export function SlideIn({
  children,
  direction = 'left',
  delay = 0,
}: {
  children: React.ReactNode
  direction?: 'left' | 'right' | 'up' | 'down'
  delay?: number
}) {
  const getInitial = () => {
    switch (direction) {
      case 'left':
        return { x: -100, opacity: 0 }
      case 'right':
        return { x: 100, opacity: 0 }
      case 'up':
        return { y: 100, opacity: 0 }
      case 'down':
        return { y: -100, opacity: 0 }
    }
  }

  return (
    <motion.div
      initial={getInitial()}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
