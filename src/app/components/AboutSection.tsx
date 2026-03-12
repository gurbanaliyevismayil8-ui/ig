import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const focusKeys = ['focus1', 'focus2', 'focus3', 'focus4'] as const

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-gray-50"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              id="about-heading"
              className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight"
            >
              {t.about.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t.about.text}
            </p>
            <div
              className="rounded-xl border-l-4 border-blue-600 bg-blue-50/80 p-5 mt-6"
              role="complementary"
              aria-labelledby="about-role-heading"
            >
              <h3
                id="about-role-heading"
                className="text-lg font-bold text-gray-900 mb-2"
              >
                {t.about.roleTitle}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {t.about.roleText}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-lg p-8 lg:p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t.about.focusTitle}
            </h3>
            <ul className="space-y-4" role="list">
              {focusKeys.map((key, i) => (
                <motion.li
                  key={key}
                  className="flex items-center gap-3 text-gray-700"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * i }}
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-blue-600" aria-hidden />
                  </span>
                  <span>{t.about[key]}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
