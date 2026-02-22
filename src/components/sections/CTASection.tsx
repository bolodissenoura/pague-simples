import { ArrowRight, FileText, Shield, Lock, Users } from 'lucide-react'

const trustItems = [
  { icon: Shield, label: 'Compliance garantido' },
  { icon: Lock, label: 'Dados protegidos' },
  { icon: Users, label: 'Time dedicado' },
]

export function CTASection() {
  return (
    <section className="section bg-ink scroll-mt-header" id="contato">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center px-2">
          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-white mb-4 md:mb-6 text-balance">
            Cada mês sem internalizar é margem que vai para terceiros.
          </h2>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-ink-subtle mb-8 md:mb-12 text-pretty">
            Se sua empresa já processa alto volume de transações, os ativos estratégicos
            já existem. O que falta é estruturar a captura de valor.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-10 md:mb-14">
            <a href="mailto:contato@paguesimples.com.br" className="btn-accent w-full sm:w-auto group">
              Agende uma conversa
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#roi" className="btn bg-white/10 text-white hover:bg-white/15 px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto">
              <FileText className="mr-2 w-5 h-5" />
              Veja o business case
            </a>
          </div>

          {/* Trust elements */}
          <div className="pt-8 md:pt-10 border-t border-white/10">
            <p className="text-xs md:text-sm text-ink-subtle mb-6 md:mb-8">
              Conversa consultiva sem compromisso. Entenda o potencial antes de decidir.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
              {trustItems.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-ink-subtle">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-brand-green" strokeWidth={1.5} />
                  <span className="text-xs md:text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
