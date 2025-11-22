'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { SERVICES, validateForm } from '@/lib/constants'
import { ScrollReveal } from '@/components/animations/AnimatedElements'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors = validateForm(formData)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormData({ name: '', email: '', service: '', message: '' })
        setTimeout(() => setSubmitSuccess(false), 5000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setErrors({ submit: 'Failed to send message. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full pt-20">
      {/* Hero Section with Background Image Effect */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-700 dark:from-primary-900 dark:to-primary-800 text-white overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%27%20height=%2760%27%20viewBox=%270%200%2060%2060%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg%20fill=%27none%27%20fill-rule=%27evenodd%27%3E%3Cg%20fill=%27%23ffffff%27%20fill-opacity=%270.1%27%3E%3Cpath%20d=%27M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Have a project in mind? Let&apos;s discuss how we can help bring your vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <ScrollReveal>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Mail className="w-6 h-6 text-primary-700 dark:text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">
                      Email
                    </h3>
                    <a
                      href="mailto:hello@digipalette.com"
                      className="text-slate-600 dark:text-slate-400 hover:text-primary-700 dark:hover:text-primary-500"
                    >
                      hello@digipalette.com
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Phone className="w-6 h-6 text-primary-700 dark:text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">
                      Phone
                    </h3>
                    <a
                      href="tel:+1234567890"
                      className="text-slate-600 dark:text-slate-400 hover:text-primary-700 dark:hover:text-primary-500"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <MapPin className="w-6 h-6 text-primary-700 dark:text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">
                      Location
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      San Francisco, CA 94105<br />
                      United States
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Hours */}
              <ScrollReveal>
                <div className="glass rounded-lg p-6">
                  <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">
                    Business Hours
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                    <span className="font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                    <span className="font-semibold">Saturday:</span> 10:00 AM - 4:00 PM
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    <span className="font-semibold">Sunday:</span> Closed
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-lg p-8"
              >
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg"
                  >
                    <p className="text-green-700 dark:text-green-400 font-semibold">
                      ✓ Message sent successfully! We&apos;ll get back to you soon.
                    </p>
                  </motion.div>
                )}

                {errors.submit && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <p className="text-red-700 dark:text-red-400 font-semibold">
                      {errors.submit}
                    </p>
                  </motion.div>
                )}

                <div className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border ${
                        errors.name
                          ? 'border-red-500'
                          : 'border-white/20 dark:border-white/10'
                      } focus:outline-none focus:border-primary-700 transition-colors text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-white/20 dark:border-white/10'
                      } focus:outline-none focus:border-primary-700 transition-colors text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Service Field */}
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">
                      Service of Interest *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border ${
                        errors.service
                          ? 'border-red-500'
                          : 'border-white/20 dark:border-white/10'
                      } focus:outline-none focus:border-primary-700 transition-colors text-slate-900 dark:text-white`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map(service => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-red-500 text-sm mt-1">{errors.service}</p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border ${
                        errors.message
                          ? 'border-red-500'
                          : 'border-white/20 dark:border-white/10'
                      } focus:outline-none focus:border-primary-700 transition-colors text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 resize-none`}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 bg-gradient-to-r from-primary-700 to-primary-900 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={20} />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </motion.button>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 text-center">
                  * Required fields
                </p>
              </motion.form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
