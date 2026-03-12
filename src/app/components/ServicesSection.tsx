import { motion } from 'motion/react'
import { TrendingUp, Zap, Package, Settings } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const services = [
  {
    titleKey: 'card1Title' as const,
    descKey: 'card1Desc' as const,
    icon: TrendingUp,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    titleKey: 'card2Title' as const,
    descKey: 'card2Desc' as const,
    icon: Zap,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    titleKey: 'card3Title' as const,
    descKey: 'card3Desc' as const,
    icon: Package,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    titleKey: 'card4Title' as const,
    descKey: 'card4Desc' as const,
    icon: Settings,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
]

export function ServicesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-white"
      aria-labelledby="services-heading"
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
            id="services-heading"
            className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4"
          >
            {t.services.title}
          </h2>
          <p className="text-lg text-gray-600">
            {t.services.subtitle}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.article
              key={service.titleKey}
              className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${service.iconBg} ${service.iconColor} flex items-center justify-center mb-6`}
                aria-hidden
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t.services[service.titleKey]}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t.services[service.descKey]}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
