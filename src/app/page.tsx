import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { SocialProofSection } from '@/components/sections/SocialProofSection'
import { ProblemSection } from '@/components/sections/ProblemSection'
import { ComparisonSection } from '@/components/sections/ComparisonSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { ROISection } from '@/components/sections/ROISection'
import { BenefitsSection } from '@/components/sections/BenefitsSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { CTASection } from '@/components/sections/CTASection'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero - Posicionamento estratégico */}
        <HeroSection />

        {/* 2. Social Proof - Credibilidade */}
        {/* <SocialProofSection /> */}

        {/* 3. O Movimento do Mercado - Problem / Why Now */}
        <ProblemSection />

        {/* 4. Comparativo - Produto vs. Alternativas */}
        <ComparisonSection />

        {/* 5. Features & Value - O que estruturamos */}
        <FeaturesSection />

        {/* 6. ROI / Business Case - Caso ilustrativo */}
        <ROISection />

        {/* 7. Benefícios Estruturais */}
        <BenefitsSection />

        {/* 8. Nossa Abordagem - Process / How it Works */}
        <ProcessSection />

        {/* 9. CTA Final - Closing Section */}
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
