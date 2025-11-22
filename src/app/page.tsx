'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Zap,
  Palette,
  TrendingUp,
  Code2,
  Smartphone,
  Globe,
  CheckCircle2,
} from 'lucide-react'
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  FloatingElement,
  PulseGlow,
} from '@/components/animations/AdvancedAnimations'
import {
  ServiceCard,
  ProjectCard,
  TestimonialCard as EnhancedTestimonialCard,
  FeatureItem,
  CTACard,
} from '@/components/cards/EnhancedCards'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] pt-32 pb-20 md:py-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-gradient-to-tl from-primary-700/20 to-transparent dark:from-primary-700/10 blur-3xl"
            animate={{ y: [0, 50, 0], x: [0, 50, 0] }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          />
          <motion.div
            className="absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full bg-gradient-to-br from-primary-900/20 to-transparent dark:from-primary-900/10 blur-3xl"
            animate={{ y: [0, -50, 0], x: [0, -50, 0] }}
            transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse' }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Main Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12 md:mb-16"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-6 md:mb-8 px-4 py-2 rounded-full bg-gradient-to-r from-primary-700/10 to-primary-900/10 dark:from-primary-700/20 dark:to-primary-900/20 border border-primary-700/30 dark:border-primary-700/40"
            >
              <span className="text-xs md:text-sm font-semibold bg-gradient-to-r from-primary-700 to-primary-900 dark:from-primary-500 dark:to-primary-400 bg-clip-text text-transparent">
                ✨ Welcome to DigiPalette
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight">
              <motion.span
                className="block bg-gradient-to-r from-primary-900 via-primary-700 to-primary-800 dark:from-primary-700 dark:via-primary-500 dark:to-neutral-50 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Digital Solutions
              </motion.span>
              <motion.span
                className="block text-slate-900 dark:text-white mt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                That Transform Business
              </motion.span>
            </h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed px-4"
            >
              Expert software development, creative design, and digital marketing services tailored to elevate your brand and drive measurable growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary-700 to-primary-900 text-white rounded-lg hover:shadow-2xl hover:shadow-primary-700/50 transition-all duration-300 hover:scale-105 font-semibold flex items-center justify-center gap-2"
              >
                Start Your Project
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/projects"
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300 font-semibold"
              >
                View Our Work
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating Feature Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-16 md:mt-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized performance' },
              { icon: '🎨', title: 'Beautiful Design', desc: 'Modern aesthetics' },
              { icon: '📈', title: 'Growth Focus', desc: 'Results driven' },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-6 md:p-8 bg-white/40 dark:bg-white/5 backdrop-blur-lg rounded-2xl border border-white/30 dark:border-white/10 text-center hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-bold mb-2 text-slate-900 dark:text-white text-lg">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-16 md:mb-20">
              <motion.h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
                Our Services
              </motion.h2>
              <motion.p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Comprehensive digital solutions tailored to your business needs
              </motion.p>
            </div>
          </ScrollReveal>

          {/* Services Grid */}
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  icon: Code2,
                  title: 'Web Development',
                  description: 'Custom web applications built with modern technologies',
                  features: ['React & Next.js', 'Responsive Design', 'Performance Optimized'],
                },
                {
                  icon: Smartphone,
                  title: 'Mobile Apps',
                  description: 'Native and cross-platform mobile applications',
                  features: ['iOS & Android', 'User-Friendly', 'Scalable Architecture'],
                },
                {
                  icon: Palette,
                  title: 'UI/UX Design',
                  description: 'Beautiful and intuitive user experiences',
                  features: ['Figma Design', 'Prototyping', 'User Research'],
                },
                {
                  icon: Globe,
                  title: 'Digital Marketing',
                  description: 'Strategic marketing to grow your audience',
                  features: ['SEO Optimization', 'Social Media', 'Content Strategy'],
                },
                {
                  icon: Zap,
                  title: 'Performance',
                  description: 'Lightning-fast applications and websites',
                  features: ['CDN Integration', 'Caching Strategy', 'Optimization'],
                },
                {
                  icon: TrendingUp,
                  title: 'Analytics',
                  description: 'Data-driven insights for your business',
                  features: ['Real-time Analytics', 'Reporting', 'Insights'],
                },
              ].map((service, index) => (
                <StaggerItem key={index}>
                  <ServiceCard
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    features={service.features}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {/* View All Button */}
          <ScrollReveal>
            <div className="text-center mt-16 md:mt-20">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-700 to-primary-900 text-white rounded-lg hover:shadow-2xl hover:shadow-primary-700/50 transition-all duration-300 hover:scale-105 font-semibold"
              >
                View All Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 dark:from-primary-900 dark:via-primary-900 dark:to-primary-800 relative overflow-hidden">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: 150, label: 'Projects Delivered', suffix: '+' },
              { number: 50, label: 'Happy Clients', suffix: '+' },
              { number: 15, label: 'Team Members', suffix: '+' },
              { number: 10, label: 'Years Experience', suffix: '+' },
            ].map((stat, index) => (
              <StaggerItem key={index}>
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-2"
                  >
                    {stat.number}{stat.suffix}
                  </motion.div>
                  <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Showcase of our recent work and successful client projects
              </p>
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  image:
                    'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop',
                  title: 'E-Commerce Platform',
                  category: 'Web Development',
                  description: 'Full-stack e-commerce solution with payment integration',
                  tags: ['React', 'Node.js', 'MongoDB'],
                },
                {
                  image:
                    'https://images.unsplash.com/photo-1460925895917-aef4c720b60c?w=600&h=400&fit=crop',
                  title: 'Analytics Dashboard',
                  category: 'Dashboard',
                  description: 'Real-time analytics platform with data visualization',
                  tags: ['Next.js', 'Chart.js', 'Firebase'],
                },
                {
                  image:
                    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop',
                  title: 'Mobile App',
                  category: 'Mobile',
                  description: 'Cross-platform mobile application for task management',
                  tags: ['React Native', 'Firebase', 'Redux'],
                },
              ].map((project, index) => (
                <StaggerItem key={index}>
                  <ProjectCard
                    image={project.image}
                    title={project.title}
                    category={project.category}
                    description={project.description}
                    tags={project.tags}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {/* View All Projects */}
          <ScrollReveal>
            <div className="text-center mt-16 md:mt-20">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-700 to-primary-900 text-white rounded-lg hover:shadow-2xl hover:shadow-primary-700/50 transition-all duration-300 hover:scale-105 font-semibold"
              >
                View All Projects
                <ArrowRight size={20} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
                Technologies We Use
              </h2>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Built with cutting-edge tools and frameworks for modern web development
              </p>
            </div>
          </ScrollReveal>

          {/* Tech Stack Grid */}
          <StaggerContainer>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
              {[
                { name: 'React', icon: '⚛️' },
                { name: 'Next.js', icon: '▲' },
                { name: 'TypeScript', icon: '📘' },
                { name: 'Tailwind', icon: '🎨' },
                { name: 'Framer Motion', icon: '✨' },
                { name: 'Node.js', icon: '🚀' },
              ].map((tech, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="group relative p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg dark:shadow-slate-900/30 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 text-center cursor-pointer"
                  >
                    {/* Animated Background */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 bg-gradient-to-br from-primary-700 to-primary-900 transition-opacity duration-300" />

                    <div className="text-4xl md:text-5xl mb-3 relative z-10">{tech.icon}</div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm md:text-base relative z-10">
                      {tech.name}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
                What Clients Say
              </h2>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Trusted by leading companies worldwide
              </p>
            </div>
          </ScrollReveal>

          {/* Testimonials Grid */}
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  name: 'John Smith',
                  role: 'CEO',
                  company: 'TechCorp',
                  message:
                    'DigiPalette exceeded our expectations with their professionalism and technical expertise. Our new website drives significant business growth.',
                  image:
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                  rating: 5,
                },
                {
                  name: 'Sarah Johnson',
                  role: 'Product Manager',
                  company: 'StartupXYZ',
                  message:
                    'Working with DigiPalette was a game-changer for our project. They understood our vision and delivered beyond expectations.',
                  image:
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                  rating: 5,
                },
                {
                  name: 'Mike Davis',
                  role: 'Founder',
                  company: 'Design Studio',
                  message:
                    'The team at DigiPalette brought our vision to life with stunning design and seamless functionality. Highly recommended!',
                  image:
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <StaggerItem key={index}>
                  <EnhancedTestimonialCard
                    name={testimonial.name}
                    role={testimonial.role}
                    company={testimonial.company}
                    message={testimonial.message}
                    image={testimonial.image}
                    rating={testimonial.rating}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 dark:from-primary-900 dark:via-primary-900 dark:to-primary-800 relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-white leading-tight">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-8 md:mb-10 leading-relaxed">
              Let&apos;s discuss how we can help you achieve your goals and drive measurable growth for your organization.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 rounded-lg hover:shadow-2xl transition-all duration-300 font-semibold hover:bg-slate-50"
              >
                Get In Touch
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

