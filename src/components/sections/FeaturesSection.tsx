import {
  Wallet,
  CreditCard,
  TrendingUp,
  Shield,
  FileText,
  LineChart,
} from 'lucide-react'

const features = [
  {
    icon: Wallet,
    color: 'bg-blue-50 text-blue-500',
    title: 'Conta digital integrada',
    description:
      'Sua própria infraestrutura de contas digitais, integrada ao seu ecossistema.',
  },
  {
    icon: CreditCard,
    color: 'bg-purple-50 text-purple-500',
    title: 'Processamento sob sua marca',
    description:
      'Boleto, Pix e links de pagamento com sua identidade. Receita direta para você.',
  },
  {
    icon: TrendingUp,
    color: 'bg-brand-green/10 text-brand-green',
    title: 'Antecipação de recebíveis',
    description:
      'Ofereça crédito à sua base sem capital próprio. Capture spread e aumente fidelização.',
  },
  {
    icon: Shield,
    color: 'bg-amber-50 text-amber-500',
    title: 'Governança e conciliação',
    description:
      'Visibilidade total sobre fluxos e conciliação automatizada. Reduza erros operacionais.',
  },
  {
    icon: FileText,
    color: 'bg-rose-50 text-rose-500',
    title: 'Modelagem regulatória',
    description:
      'Operação estruturada dentro do framework regulatório adequado. Compliance garantido.',
  },
  {
    icon: LineChart,
    color: 'bg-cyan-50 text-cyan-500',
    title: 'Otimização contínua',
    description:
      'Dashboards em tempo real, alertas e recomendações de melhoria constantes.',
  },
]

export function FeaturesSection() {
  return (
    <section className="section bg-surface-beige scroll-mt-header" id="solucao">
      <div className="container-main">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-display-sm lg:text-display-md font-bold text-ink mb-4 md:mb-6 text-balance">
            Estruturação completa.{' '}
            <span className="text-brand-green">Da estratégia à operação.</span>
          </h2>
          <p className="text-base md:text-lg text-ink-muted text-pretty">
            Não entregamos apenas tecnologia. Estruturamos um novo ativo estratégico
            para sua empresa — com metodologia, compliance e acompanhamento.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-hover group p-5 md:p-8"
            >
              <div className={`icon-box-sm md:icon-box ${feature.color} mb-4 md:mb-6`}>
                <feature.icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-base md:text-lg lg:text-xl font-bold text-ink mb-2 md:mb-3">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base text-ink-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
