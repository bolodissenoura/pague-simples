import { Check, X } from 'lucide-react'

const comparisonData = [
  {
    feature: 'Captura de spread sobre volume',
    own: true,
    traditional: false,
  },
  {
    feature: 'Conta digital sob marca própria',
    own: true,
    traditional: false,
  },
  {
    feature: 'Controle total da experiência',
    own: true,
    traditional: false,
  },
  {
    feature: 'Receita recorrente por transação',
    own: true,
    traditional: false,
  },
  {
    feature: 'Governança centralizada',
    own: true,
    traditional: false,
  },
  {
    feature: 'Independência de parceiros',
    own: true,
    traditional: false,
  },
  {
    feature: 'Dados financeiros proprietários',
    own: true,
    traditional: false,
  },
  {
    feature: 'Redução de churn',
    own: true,
    traditional: false,
  },
]

export function ComparisonSection() {
  return (
    <section className="section bg-surface-cream scroll-mt-header" id="comparativo">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            Internalizar ou continuar pagando spread?
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            Compare os dois cenários e entenda o impacto estratégico de cada escolha.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto px-2 md:px-0">
          <div className="bg-white rounded-2xl md:rounded-[2rem] border border-ink/[0.04] overflow-hidden shadow-soft">
            {/* Table Header */}
            <div className="grid grid-cols-5 md:grid-cols-3">
              <div className="col-span-3 md:col-span-1 p-4 md:p-6 bg-surface-cream border-b border-ink/[0.06]">
                <span className="text-xs md:text-sm font-semibold text-ink-muted uppercase tracking-wider">
                  Critério
                </span>
              </div>
              <div className="p-4 md:p-6 bg-brand-green/5 border-b border-brand-green/10 text-center">
                <span className="text-xs md:text-sm font-bold text-brand-green uppercase tracking-wider hidden md:inline">
                  Operação Própria
                </span>
                <span className="text-xs font-bold text-brand-green uppercase tracking-wider md:hidden">
                  Própria
                </span>
              </div>
              <div className="p-4 md:p-6 bg-surface-cream border-b border-ink/[0.06] text-center">
                <span className="text-xs md:text-sm font-semibold text-ink-muted uppercase tracking-wider hidden md:inline">
                  Bancos Tradicionais
                </span>
                <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider md:hidden">
                  Bancos
                </span>
              </div>
            </div>

            {/* Table Body */}
            {comparisonData.map((row, index) => (
              <div
                key={index}
                className={`grid grid-cols-5 md:grid-cols-3 ${
                  index !== comparisonData.length - 1 ? 'border-b border-ink/[0.04]' : ''
                }`}
              >
                <div className="col-span-3 md:col-span-1 p-3 md:p-5 flex items-center">
                  <span className="text-sm md:text-base text-ink font-medium">{row.feature}</span>
                </div>
                <div className="p-3 md:p-5 flex items-center justify-center bg-brand-green/[0.02]">
                  {row.own ? (
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-brand-green/10 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-brand-green" strokeWidth={2.5} />
                    </div>
                  ) : (
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-ink/5 rounded-full flex items-center justify-center">
                      <X className="w-4 h-4 md:w-5 md:h-5 text-ink-subtle" />
                    </div>
                  )}
                </div>
                <div className="p-3 md:p-5 flex items-center justify-center">
                  {row.traditional ? (
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-brand-green/10 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-brand-green" strokeWidth={2.5} />
                    </div>
                  ) : (
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-ink/5 rounded-full flex items-center justify-center">
                      <X className="w-4 h-4 md:w-5 md:h-5 text-ink-subtle" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="mt-8 md:mt-10 text-center px-2">
            <p className="text-sm md:text-base text-ink-muted">
              A internalização não substitui seu core business —{' '}
              <span className="font-semibold text-ink">potencializa</span> o valor
              que você já gera.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
