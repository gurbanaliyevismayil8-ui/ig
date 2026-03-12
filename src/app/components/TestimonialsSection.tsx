import { motion } from 'motion/react'
import { Quote } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export function TestimonialsSection() {
  const { t } = useLanguage()

  return (
    <section
      className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="testimonials-heading"
            className="text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-gray-300">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.blockquote
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 lg:p-10 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Quote
              className="w-10 h-10 text-blue-400/80 mb-4"
              aria-hidden
            />
            <p className="text-xl lg:text-2xl text-white/95 leading-relaxed mb-6">
              &ldquo;{t.testimonials.quote1}&rdquo;
            </p>
            <footer>
              <p className="font-semibold text-white">{t.testimonials.author1}</p>
              <p className="text-gray-400">{t.testimonials.company1}</p>
            </footer>
          </motion.blockquote>
          <motion.blockquote
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 lg:p-10 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Quote
              className="w-10 h-10 text-blue-400/80 mb-4"
              aria-hidden
            />
            <p className="text-xl lg:text-2xl text-white/95 leading-relaxed mb-6">
              &ldquo;{t.testimonials.quote2}&rdquo;
            </p>
            <footer>
              <p className="font-semibold text-white">{t.testimonials.author2}</p>
              <p className="text-gray-400">{t.testimonials.company2}</p>
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  )
}
