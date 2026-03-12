import { LanguageProvider } from './app/i18n/LanguageContext'
import { Navigation } from './app/components/Navigation'
import { HeroSection } from './app/components/HeroSection'
import { AboutSection } from './app/components/AboutSection'
import { ServicesSection } from './app/components/ServicesSection'
import { CaseStudiesSection } from './app/components/CaseStudiesSection'
import { ExpertiseSection } from './app/components/ExpertiseSection'
import { TestimonialsSection } from './app/components/TestimonialsSection'
import { ContactSection } from './app/components/ContactSection'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-gray-900">
        <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ExpertiseSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      </div>
    </LanguageProvider>
  )
}

export default App
