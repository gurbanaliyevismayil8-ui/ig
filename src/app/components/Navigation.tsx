import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import type { Locale } from '../i18n/translations'

const localeLabels: Record<Locale, string> = {
  en: 'EN',
  az: 'AZ',
  ru: 'RU',
}

const navHrefs = [
  { key: 'about' as const, href: '#about' },
  { key: 'services' as const, href: '#services' },
  { key: 'work' as const, href: '#work' },
  { key: 'expertise' as const, href: '#expertise' },
  { key: 'contact' as const, href: '#contact' },
]

export function Navigation() {
  const { t, locale, setLocale } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = () => setMobileOpen(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#"
            className="text-gray-900 dark:text-white font-semibold text-lg tracking-tight"
            onClick={handleNavClick}
          >
            Ismayil Gurbanaliyev
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {/* Language switcher */}
            <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1" role="group" aria-label="Language">
              {(['en', 'az', 'ru'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    locale === loc
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  aria-pressed={locale === loc}
                  aria-label={`Language: ${localeLabels[loc]}`}
                >
                  {localeLabels[loc]}
                </button>
              ))}
            </div>
            {navHrefs.map(({ key, href }) => (
              <a
                key={href}
                href={href}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 text-sm font-medium"
              >
                {t.nav[key]}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {t.nav.cta}
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5" role="group" aria-label="Language">
              {(['en', 'az', 'ru'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    locale === loc ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                  aria-pressed={locale === loc}
                >
                  {localeLabels[loc]}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
              {navHrefs.map(({ key, href }) => (
                <a
                  key={href}
                  href={href}
                  className="block py-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors"
                  onClick={handleNavClick}
                >
                  {t.nav[key]}
                </a>
              ))}
              <a
                href="#contact"
                className="block w-full text-center py-3 mt-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
                onClick={handleNavClick}
              >
                {t.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
