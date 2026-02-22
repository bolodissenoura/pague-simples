import { Zap } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Diagnóstico estratégico',
    description:
      'Mapeamos volume, perfil da base e oportunidades de captura de valor.',
  },
  {
    number: '02',
    title: 'Estruturação regulatória',
    description:
      'Definimos modelo regulatório e selecionamos parceiros de infraestrutura.',
  },
  {
    number: '03',
    title: 'Modelagem econômica',
    description:
      'Business case detalhado com projeção de receitas, custos e breakeven.',
  },
  {
    number: '04',
    title: 'Implementação operacional',
    description:
      'Integração técnica, onboarding de equipe e lançamento controlado.',
  },
  {
    number: '05',
    title: 'Acompanhamento contínuo',
    description:
      'Monitoramos KPIs e identificamos oportunidades de otimização.',
  },
]

export function ProcessSection() {
  return (
    <section className="section bg-surface-cream scroll-mt-header" id="como-funciona">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            Metodologia estruturada.{' '}
            <span className="text-brand-green">Resultado previsível.</span>
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            Nossa abordagem combina visão estratégica, rigor técnico e acompanhamento
            próximo para minimizar riscos e acelerar resultados.
          </p>
        </div>

        {/* Process steps */}
        <div className="max-w-3xl mx-auto px-2 md:px-0">
          <div className="relative">
            {/* Vertical line - hidden on mobile */}
            <div className="absolute left-6 md:left-8 top-8 bottom-8 w-px bg-ink/10 hidden md:block" />

            <div className="space-y-4 md:space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="relative flex gap-4 md:gap-6 lg:gap-8">
                  {/* Step number */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl border-2 border-brand-green flex items-center justify-center shadow-soft">
                      <span className="text-sm md:text-lg font-bold text-brand-green">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Step content */}
                  <div className="flex-1 card-elevated p-4 md:p-6 lg:p-8">
                    <h3 className="text-base md:text-lg lg:text-xl font-bold text-ink mb-1 md:mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing message */}
          <div className="mt-10 md:mt-16 text-center">
            <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-3 md:py-4 bg-brand-green/10 rounded-full">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-green rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" />
              </div>
              <p className="text-sm md:text-base lg:text-lg font-medium text-ink text-left">
                Não é apenas tecnologia. É um{' '}
                <span className="text-brand-green font-bold">
                  novo ativo estratégico
                </span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
