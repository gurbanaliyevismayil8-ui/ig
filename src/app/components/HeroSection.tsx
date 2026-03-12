import { motion } from 'motion/react'
import { useLanguage } from '../i18n/LanguageContext'

const heroImageUrl = '/images/ismayil.jpeg'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 lg:pt-0"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1]"
            >
              {t.hero.title}
              <span className="text-blue-600"> {t.hero.automation}</span>,{' '}
              <span className="text-blue-600">{t.hero.productStrategy}</span> {t.hero.and}{' '}
              <span className="text-blue-600">{t.hero.operationalOptimization}</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-700 border border-gray-200"
                aria-label="Role"
              >
                {t.hero.consultantBadge}
              </span>
            </div>
            <p className="text-base text-gray-500 max-w-xl leading-relaxed italic">
              {t.hero.consultantLine}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {t.hero.ctaWork}
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
              >
                {t.hero.ctaCaseStudies}
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="absolute -inset-4 bg-blue-100/40 rounded-3xl blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100">
              <img
                src={heroImageUrl}
                alt={t.hero.heroImageAlt}
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
