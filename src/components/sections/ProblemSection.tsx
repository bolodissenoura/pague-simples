import { ExternalLink, TrendingUp, Building2 } from 'lucide-react'

const cases = [
  {
    company: 'C&A',
    icon: Building2,
    description:
      'Encerrou parceria com Bradesco e recomprou serviços financeiros por R$ 651 milhões para estruturar braço financeiro próprio.',
    link: 'https://www.infomoney.com.br/mercados/ca-encerra-parceria-com-bradesco-e-recompra-servicos-financeiros-por-r-651-mi/',
  },
  {
    company: '99',
    icon: TrendingUp,
    description:
      'Evoluiu de mobilidade para ecossistema financeiro completo com conta digital, captando R$ 700 milhões para expandir crédito.',
    link: 'https://www.letsmoney.com.br/noticias/99pay-capta-r-700-mi-para-expandir-credito-digital/',
  },
]

export function ProblemSection() {
  return (
    <section className="section bg-surface-beige scroll-mt-header" id="mercado">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            O mercado já se movimentou.{' '}
            <span className="text-brand-green">Sua empresa está pronta?</span>
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            Empresas que dependem de bancos tradicionais estão perdendo margem, dados
            estratégicos e controle operacional todos os dias.
          </p>
        </div>

        {/* Problem/Opportunity cards */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 mb-12 md:mb-20">
          <div className="card-elevated">
            <div className="icon-box bg-red-50 mb-4 md:mb-6">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-ink mb-3 md:mb-4">
              O custo da dependência bancária
            </h3>
            <p className="text-sm md:text-base text-ink-muted mb-3 md:mb-4">
              Cada transação processada por terceiros representa margem que sua empresa
              deixa na mesa. Taxas de adquirência, custos de antecipação e spreads bancários
              corroem o resultado operacional.
            </p>
            <p className="text-sm md:text-base text-ink-muted">
              Além disso, os dados financeiros dos seus clientes — comportamento de pagamento,
              fluxo de caixa, sazonalidade — ficam com o banco, não com você.
            </p>
          </div>

          <div className="card-elevated">
            <div className="icon-box bg-brand-green/10 mb-4 md:mb-6">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-ink mb-3 md:mb-4">
              A oportunidade da internalização
            </h3>
            <p className="text-sm md:text-base text-ink-muted mb-3 md:mb-4">
              Empresas líderes de diversos setores estão internalizando operações financeiras
              para capturar o spread que antes ia para terceiros. Não se trata de virar um banco
              — trata-se de capturar valor que já circula no seu ecossistema.
            </p>
            <p className="text-sm md:text-base text-ink-muted">
              Com a infraestrutura certa, sua empresa transforma custo em receita e
              dependência em controle estratégico.
            </p>
          </div>
        </div>

        {/* Market cases */}
        <div className="card-elevated p-5 md:p-8 lg:p-10">
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-ink mb-6 md:mb-10 text-center">
            Quem já internalizou serviços financeiros
          </h3>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {cases.map((item, index) => (
              <div
                key={index}
                className="group p-4 md:p-6 bg-surface-cream rounded-xl md:rounded-2xl hover:bg-surface-beige transition-colors duration-300"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="icon-box-sm md:icon-box bg-white shadow-subtle group-hover:shadow-soft transition-shadow flex-shrink-0">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-brand-green" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base md:text-lg font-bold text-ink mb-2">
                      {item.company}
                    </h4>
                    <p className="text-sm md:text-base text-ink-muted mb-3 md:mb-4">{item.description}</p>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
                    >
                      Ver caso completo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-ink/[0.06] text-center">
            <p className="text-base md:text-lg text-ink-light max-w-2xl mx-auto px-2">
              Empresas estão se tornando instituições financeiras dentro do seu próprio
              contexto operacional — e capturando a margem que antes ia para terceiros.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
