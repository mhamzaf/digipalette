'use client'

import React, { use } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { SERVICES, FAQS } from '@/lib/constants'
import { Accordion } from '@/components/accordion/Accordion'
import { ScrollReveal } from '@/components/animations/AnimatedElements'

interface ServiceDetailProps {
  params: Promise<{
    slug: string
  }>
}

export default function ServiceDetail({ params }: ServiceDetailProps) {
  const { slug } = use(params)
  const service = SERVICES.find(s => s.slug === slug)
  const faqItems = FAQS[slug as keyof typeof FAQS] || []

  if (!service) {
    return (
      <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="text-primary-700 hover:text-primary-900">
            Back to Services
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-700 dark:from-primary-900 dark:to-primary-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 mb-8 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              <ScrollReveal>
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
                  Key Features
                </h2>
              </ScrollReveal>

              <motion.div
                className="space-y-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                {service.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    className="flex items-start gap-4 p-4 glass rounded-lg"
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary-700 dark:text-primary-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{feature}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-lg p-8 sticky top-32"
              >
                <h3 className="font-bold text-lg mb-6 text-slate-900 dark:text-white">
                  Service Details
                </h3>

                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Timeframe</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{service.timeframe}</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Starting Price</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{service.pricing}</p>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <Link
                      href="/contact"
                      className="w-full inline-block px-6 py-3 bg-gradient-to-r from-primary-700 to-primary-900 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-center font-semibold"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {faqItems.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
            </ScrollReveal>

            <Accordion items={faqItems} />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-900 to-primary-700 dark:from-primary-900 dark:to-primary-800">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Let&apos;s discuss how {service.title.toLowerCase()} can transform your business
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Get Started Today
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
