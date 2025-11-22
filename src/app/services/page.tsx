'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SERVICES } from '@/lib/constants'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { ScrollReveal } from '@/components/animations/AnimatedElements'

export default function Services() {
  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-700 dark:from-primary-900 dark:to-primary-800 text-white overflow-hidden">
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

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to meet every aspect of your business needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.shortDesc}
                icon={service.icon as any}
                slug={service.slug}
                delay={index * 0.05}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Why Choose DigiPalette?
            </h2>
          </ScrollReveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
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
            {[
              {
                title: 'Expert Team',
                description: 'Years of experience across diverse industries',
              },
              {
                title: 'Custom Solutions',
                description: 'Tailored strategies for your unique business needs',
              },
              {
                title: 'Modern Technology',
                description: 'Latest tools and frameworks for optimal performance',
              },
              {
                title: 'Proven Results',
                description: '150+ successful projects delivered globally',
              },
              {
                title: 'Full Support',
                description: 'From concept to launch and beyond',
              },
              {
                title: 'Competitive Pricing',
                description: 'Quality services at reasonable rates',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, x: i % 2 === 0 ? -20 : 20 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="glass rounded-lg p-8 flex gap-4"
              >
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-primary-700 dark:text-primary-500 mt-1" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
              Let&apos;s Build Something Amazing
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Contact us today to discuss your project and how we can help
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
