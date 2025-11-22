'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { TEAM_MEMBERS } from '@/lib/constants'
import { ScrollReveal } from '@/components/animations/AnimatedElements'

export default function About() {
  const timeline = [
    { year: 2015, title: 'Founded', description: 'DigiPalette was founded with a vision to transform digital spaces' },
    { year: 2017, title: '50+ Projects', description: 'Reached milestone of completing 50 successful projects' },
    { year: 2019, title: 'Expanded Team', description: 'Grew our talented team to deliver bigger projects' },
    { year: 2024, title: 'Industry Leader', description: 'Recognized as a leading software agency in our region' },
  ]

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-700 dark:from-primary-900 dark:to-primary-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About DigiPalette</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Passionate about creating innovative digital solutions that drive business growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="glass rounded-lg p-8">
                <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Our Mission</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  To empower businesses with cutting-edge technology and creative solutions that drive measurable results. We believe in the power of innovation and work tirelessly to deliver excellence in every project we undertake.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="glass rounded-lg p-8">
                <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Our Vision</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  To be the most trusted and innovative software agency globally, recognized for delivering transformative digital solutions that create lasting impact. We aspire to lead the industry through continuous innovation and exceptional client success.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Our Core Values
            </h2>
          </ScrollReveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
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
                icon: '🎯',
                title: 'Excellence',
                description: 'We strive for excellence in everything we do, from code quality to customer service',
              },
              {
                icon: '💡',
                title: 'Innovation',
                description: 'We embrace new technologies and creative approaches to solve complex problems',
              },
              {
                icon: '🤝',
                title: 'Partnership',
                description: 'We treat our clients as partners, invested in their long-term success',
              },
              {
                icon: '⚡',
                title: 'Agility',
                description: 'We adapt quickly to changing needs and market demands',
              },
              {
                icon: '🔒',
                title: 'Integrity',
                description: 'We conduct our business with transparency and ethical standards',
              },
              {
                icon: '📈',
                title: 'Growth',
                description: 'We commit to continuous learning and professional development',
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="glass rounded-lg p-8 text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-bold text-lg mb-3 text-slate-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Our Journey
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-700 to-primary-900 dark:from-primary-700 dark:to-primary-900" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="glass rounded-lg p-6">
                      <p className="text-primary-700 dark:text-primary-500 font-bold text-lg mb-2">
                        {item.year}
                      </p>
                      <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                      viewport={{ once: true }}
                      className="w-4 h-4 rounded-full bg-primary-700 dark:bg-primary-500 ring-4 ring-white dark:ring-slate-950 ring-offset-4 dark:ring-offset-slate-950"
                    />
                  </div>

                  {/* Empty space */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Our Team
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Talented professionals dedicated to bringing your vision to life
            </p>
          </ScrollReveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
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
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={member.id}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                className="group relative overflow-hidden rounded-lg transition-all duration-300"
              >
                {/* Professional Team Member Card with Image */}
                <div className="relative overflow-hidden rounded-lg bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  {/* Team Member Image Container */}
                  <div className="relative h-64 md:h-72 bg-gradient-to-br from-primary-900/10 to-primary-700/10 overflow-hidden">
                    {/* Display member emoji as placeholder or replace with actual image URL */}
                    <div className="w-full h-full flex items-center justify-center text-6xl md:text-8xl bg-gradient-to-br from-primary-700/5 to-primary-900/5">
                      {member.image}
                    </div>
                    
                    {/* Optional: Overlay gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Team Member Info */}
                  <div className="p-6 text-center">
                    <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-primary-700 dark:text-primary-500 font-semibold text-sm mb-3">
                      {member.role}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                    
                    {/* Social Links (Optional) */}
                    <div className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a href="#" className="text-primary-700 hover:text-primary-900 dark:text-primary-500 dark:hover:text-primary-400 transition">
                        LinkedIn
                      </a>
                    </div>
                  </div>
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
              Join Us on This Journey
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Let&apos;s create something extraordinary together
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Get In Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
