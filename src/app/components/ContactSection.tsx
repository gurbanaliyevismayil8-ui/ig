import { motion } from 'motion/react'
import { Mail, Calendar, Phone } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const EMAIL = 'gurbanaliyevismayil8@gmail.com'
const PHONE_AZ = '+994502732633'
const PHONE_US = '+12029251012'

const contactCards = [
  {
    titleKey: 'emailTitle' as const,
    descKey: 'emailDesc' as const,
    ctaKey: 'emailCta' as const,
    href: `mailto:${EMAIL}`,
    icon: Mail,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    titleKey: 'phoneTitle' as const,
    descKey: 'phoneDesc' as const,
    ctaKey: 'phoneCta' as const,
    href: `tel:${PHONE_AZ}`,
    icon: Phone,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    phones: [PHONE_AZ, PHONE_US],
  },
  {
    titleKey: 'callTitle' as const,
    descKey: 'callDesc' as const,
    ctaKey: 'callCta' as const,
    href: '#contact',
    icon: Calendar,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-gray-50"
      aria-labelledby="contact-heading"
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
            id="contact-heading"
            className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4"
          >
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-600">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactCards.map((card, i) => (
            <motion.article
              key={card.titleKey}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-6`}
                aria-hidden
              >
                <card.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t.contact[card.titleKey]}
              </h3>
              <p className="text-gray-600 mb-4">{t.contact[card.descKey]}</p>
              {'phones' in card && card.phones ? (
                <div className="space-y-2 mb-6">
                  {card.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="block text-gray-900 font-medium hover:text-blue-600 transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              ) : card.href.startsWith('mailto:') ? (
                <a
                  href={card.href}
                  className="block text-gray-900 font-medium hover:text-blue-600 transition-colors mb-6 break-all"
                >
                  {EMAIL}
                </a>
              ) : null}
              <a
                href={card.href}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
              >
                {t.contact[card.ctaKey]}
              </a>
            </motion.article>
          ))}
        </div>

        <motion.footer
          className="text-center mt-20 pt-8 border-t border-gray-200 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t.contact.footer}
        </motion.footer>
      </div>
    </section>
  )
}
