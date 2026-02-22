'use client'

import { Users, CreditCard, Percent, ArrowRight } from 'lucide-react'

const metrics = [
  {
    icon: Users,
    label: 'Clientes ativos',
    value: '300',
    suffix: 'empresas',
  },
  {
    icon: CreditCard,
    label: 'Volume mensal',
    value: 'R$ 50',
    suffix: 'milhões',
  },
  {
    icon: Percent,
    label: 'Spread médio',
    value: '2,5',
    suffix: '%',
  },
]

export function ROISection() {
  return (
    <section className="section bg-surface-cream scroll-mt-header" id="roi">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            Quanto sua empresa está deixando na mesa?
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            Veja um cenário ilustrativo de captura de receita para um ERP de médio porte.
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-2 md:px-0">
          {/* Scenario card */}
          <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-elevated overflow-hidden">
            {/* Input metrics */}
            <div className="p-5 md:p-8 lg:p-10">
              <p className="text-xs md:text-sm font-semibold text-ink-muted uppercase tracking-wider mb-6 md:mb-8">
                Cenário ilustrativo: ERP com base ativa
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                {metrics.map((metric, index) => (
                  <div
                    key={index}
                    className="text-center p-5 md:p-6 bg-surface-cream rounded-xl md:rounded-2xl"
                  >
                    <div className="icon-box bg-white shadow-subtle mx-auto mb-3 md:mb-4">
                      <metric.icon className="w-5 h-5 text-brand-green" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs md:text-sm text-ink-muted mb-1 md:mb-2">{metric.label}</p>
                    <p className="text-xl md:text-2xl lg:text-3xl font-bold text-ink whitespace-nowrap">
                      {metric.value}
                      <span className="text-sm md:text-base font-medium text-ink-muted ml-1">
                        {metric.suffix}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="p-5 md:p-8 lg:p-10 bg-ink">
              <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 md:gap-8">
                <div className="text-center lg:text-left w-full lg:w-auto">
                  <p className="text-ink-subtle uppercase tracking-wider text-xs md:text-sm font-semibold mb-3 md:mb-4">
                    Receita capturada
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6">
                    <div className="text-center sm:text-left">
                      <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white whitespace-nowrap">
                        R$ 1,25M
                      </p>
                      <p className="text-ink-subtle text-sm md:text-base">por mês</p>
                    </div>
                    <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-ink-subtle rotate-90 sm:rotate-0" />
                    <div className="text-center sm:text-left">
                      <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green whitespace-nowrap">
                        R$ 15M
                      </p>
                      <p className="text-ink-subtle text-sm md:text-base">por ano</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 w-full lg:max-w-sm">
                  <p className="text-white/80 text-sm leading-relaxed text-center lg:text-left">
                    Resultado obtido sem aquisição adicional de clientes, sem alteração
                    do core business — apenas internalizando a margem que já circula
                    no ecossistema.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 md:mt-12 text-center px-2">
            <p className="text-ink-muted text-sm md:text-base mb-3 md:mb-4">
              Este é apenas um cenário ilustrativo. O potencial real depende do seu
              volume e perfil de clientes.
            </p>
            <a
              href="#contato"
              className="text-brand-green font-semibold hover:text-brand-green-dark transition-colors inline-flex items-center gap-2"
            >
              Solicite uma análise personalizada
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
