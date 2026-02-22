const stats = [
  {
    value: 'R$ 2B+',
    label: 'em volume estruturado',
  },
  {
    value: '45+',
    label: 'operações ativas',
  },
  {
    value: '300+',
    label: 'empresas atendidas',
  },
  {
    value: '15M+',
    label: 'transações/mês',
  },
]

export function SocialProofSection() {
  return (
    <section className="py-10 md:py-16 bg-ink">
      <div className="container-main">
        <p className="text-center text-ink-subtle text-sm md:text-base mb-8 md:mb-12 px-4">
          Infraestrutura financeira para empresas de médio e grande porte
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm md:text-base text-ink-subtle">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
