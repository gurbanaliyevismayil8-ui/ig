import { motion } from 'motion/react'
import { Check, ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const pelicanImage = '/images/pelican-logo.jpeg'
const pelicanBgImage = '/images/pelican-background.png'
const labTestLogo = '/images/labtest-logo.jpg'

const caseStudyConfig = [
  {
    titleKey: 'pelicanTitle' as const,
    descKey: 'pelicanDesc' as const,
    resultKeys: ['pelican1', 'pelican2', 'pelican3', 'pelican4'] as const,
    gradient: 'from-blue-500 to-blue-600',
    image: pelicanImage,
  },
  {
    titleKey: 'processTitle' as const,
    descKey: 'processDesc' as const,
    resultKeys: ['process1', 'process2', 'process3', 'process4'] as const,
    gradient: 'from-purple-500 to-purple-600',
    image: pelicanBgImage,
  },
  {
    titleKey: 'labTitle' as const,
    descKey: 'labDesc' as const,
    resultKeys: ['lab1', 'lab2', 'lab3', 'lab4'] as const,
    gradient: 'from-emerald-500 to-emerald-600',
    image: labTestLogo,
  },
]

export function CaseStudiesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="work"
      className="py-20 lg:py-32 bg-gray-50"
      aria-labelledby="work-heading"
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
            id="work-heading"
            className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4"
          >
            {t.work.title}
          </h2>
          <p className="text-lg text-gray-600">
            {t.work.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {caseStudyConfig.map((study, i) => (
            <motion.article
              key={study.titleKey}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div className="relative h-40 bg-gray-100">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${study.gradient} opacity-90`}
                  aria-hidden
                />
                <img
                  src={study.image}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {t.work[study.titleKey]}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {t.work[study.descKey]}
                </p>
                <ul className="space-y-3" role="list">
                  {study.resultKeys.map((key) => (
                    <li
                      key={key}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <Check
                        className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                        aria-hidden
                      />
                      <span>{t.work[key]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
          >
            {t.work.discussProject}
            <ArrowRight
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              aria-hidden
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
