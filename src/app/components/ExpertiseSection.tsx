import { motion } from 'motion/react'
import {
  Target,
  Network,
  Zap,
  BarChart3,
  Truck,
  Cloud,
  Database,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const skillKeys = [
  'skill1',
  'skill2',
  'skill3',
  'skill4',
  'skill5',
  'skill6',
  'skill7',
] as const
const icons = [Target, Network, Zap, BarChart3, Truck, Cloud, Database]

export function ExpertiseSection() {
  const { t } = useLanguage()

  return (
    <section
      id="expertise"
      className="py-20 lg:py-32 bg-white"
      aria-labelledby="expertise-heading"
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
            id="expertise-heading"
            className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4"
          >
            {t.expertise.title}
          </h2>
          <p className="text-lg text-gray-600">
            {t.expertise.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {skillKeys.map((key, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={key}
                className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
              >
                <div
                  className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4"
                  aria-hidden
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900">
                  {t.expertise[key]}
                </h3>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
