import {
  TrendingUp,
  RefreshCcw,
  Users,
  BarChart3,
  Lock,
  Trophy,
} from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Aumento de receita',
    description:
      'Capture spread sobre cada transação. Transforme volume em receita recorrente.',
  },
  {
    icon: RefreshCcw,
    title: 'Recorrência financeira',
    description:
      'Nova linha de receita previsível, independente de vendas ou expansão.',
  },
  {
    icon: Users,
    title: 'Retenção elevada',
    description:
      'Clientes que usam seus serviços financeiros têm menor propensão a migrar.',
  },
  {
    icon: BarChart3,
    title: 'Previsibilidade de caixa',
    description:
      'Visibilidade total sobre fluxos. Planejamento financeiro com dados reais.',
  },
  {
    icon: Lock,
    title: 'Lock-in estratégico',
    description:
      'Quanto mais o cliente usa, mais difícil é trocar de plataforma.',
  },
  {
    icon: Trophy,
    title: 'Posicionamento competitivo',
    description:
      'Ofereça o que concorrentes não conseguem: ecossistema financeiro completo.',
  },
]

const stats = [
  { value: '+40%', label: 'Aumento de LTV' },
  { value: '-35%', label: 'Redução churn' },
  { value: '2.5x', label: 'Receita/cliente' },
  { value: '3M', label: 'Tempo para ROI' },
]

export function BenefitsSection() {
  return (
    <section className="section bg-surface-beige scroll-mt-header" id="beneficios">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            Benefícios estruturais para o{' '}
            <span className="text-brand-green">longo prazo</span>
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            A internalização não gera apenas receita incremental.
            Ela transforma a estrutura competitiva do seu negócio.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3 md:gap-4">
              <div className="icon-box-sm bg-white shadow-subtle flex-shrink-0">
                <benefit.icon className="w-4 h-4 md:w-5 md:h-5 text-brand-green" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-ink mb-1 md:mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm md:text-base text-ink-muted">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats highlight box */}
        <div className="bg-ink rounded-2xl md:rounded-[2rem] p-5 md:p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-center">
            <div className="text-center lg:text-left">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-4">
                Não é sobre virar um banco.
              </h3>
              <p className="text-sm md:text-base lg:text-lg text-ink-subtle">
                É sobre capturar valor que já existe no seu ecossistema e que hoje
                vai para terceiros. Transforme custo em receita sem mudar seu core business.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-center">
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-green mb-0.5 md:mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm text-ink-subtle">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
