'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ASCIIWave } from '@/components/ui/ASCIIWave'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 md:pt-28 pb-16 md:pb-20 bg-surface-cream overflow-hidden">
      {/* Interactive ASCII Wave Background */}
      <ASCIIWave className="z-0 opacity-60" />

      <div className="container-main relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-ink/[0.06] mb-8 md:mb-10">
            <span className="w-2 h-2 bg-brand-green rounded-full" />
            <span className="text-xs md:text-sm font-medium text-ink-light">
              Embedded Finance & Banking as a Service
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-display-lg lg:text-display-xl font-bold text-ink mb-6 md:mb-8 text-balance px-2">
            Sua empresa processa pagamentos.{' '} <br />
            <span className="text-brand-green">Mas quem captura a margem?</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg lg:text-xl text-ink-muted max-w-2xl mx-auto mb-8 md:mb-12 text-pretty px-4">
            Empresas líderes estão internalizando serviços financeiros para capturar receita,
            dados e controle operacional. Estruturamos essa transição com metodologia comprovada.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-12 md:mb-16 px-4">
            <a href="#contato" className="btn-primary w-full sm:w-auto group">
              Agende uma conversa
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#como-funciona" className="btn-secondary w-full sm:w-auto">
              Entenda o processo
            </a>
          </div>

          {/* Dashboard Preview */}
          <div className="relative px-2 md:px-0">
            {/* Main dashboard card */}
            <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-elevated p-5 md:p-8 lg:p-10 border border-ink/[0.04]">
              {/* Dashboard header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8 pb-5 md:pb-6 border-b border-ink/[0.06]">
                <div className="flex items-center gap-3 md:gap-4">
                  <Image
                    src="/logosvg.svg"
                    alt="Logo"
                    width={24}
                    height={26}
                    className="md:w-7 md:h-[30px]"
                  />
                  <div>
                    <p className="text-xs md:text-sm text-ink-muted">Volume Mensal</p>
                    <p className="text-xl md:text-2xl font-bold text-ink">R$ 12.5M</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-brand-green/10 rounded-full self-start sm:self-auto">
                  <span className="w-1.5 md:w-2 h-1.5 md:h-2 bg-brand-green rounded-full" />
                  <span className="text-xs md:text-sm font-semibold text-brand-green">+23% este mês</span>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
                <div className="text-center p-4 md:p-5 bg-surface-cream rounded-xl md:rounded-2xl">
                  <p className="text-2xl md:text-3xl font-bold text-ink mb-0.5 md:mb-1">2.4k</p>
                  <p className="text-xs md:text-sm text-ink-muted">Contas ativas</p>
                </div>
                <div className="text-center p-4 md:p-5 bg-surface-cream rounded-xl md:rounded-2xl">
                  <p className="text-2xl md:text-3xl font-bold text-ink mb-0.5 md:mb-1">R$ 312k</p>
                  <p className="text-xs md:text-sm text-ink-muted">Receita capturada</p>
                </div>
                <div className="text-center p-4 md:p-5 bg-surface-cream rounded-xl md:rounded-2xl">
                  <p className="text-2xl md:text-3xl font-bold text-ink mb-0.5 md:mb-1">2.5%</p>
                  <p className="text-xs md:text-sm text-ink-muted">Spread médio</p>
                </div>
                <div className="text-center p-4 md:p-5 bg-surface-cream rounded-xl md:rounded-2xl">
                  <p className="text-2xl md:text-3xl font-bold text-ink mb-0.5 md:mb-1">98%</p>
                  <p className="text-xs md:text-sm text-ink-muted">Retenção</p>
                </div>
              </div>
            </div>

            {/* Floating notification card - only on xl screens */}
            <div className="absolute left-4 xl:left-0 top-1/3 -translate-y-1/2 -translate-x-1/2 bg-white rounded-xl md:rounded-2xl shadow-medium p-3 md:p-4 border border-ink/[0.04] hidden xl:flex items-center gap-3 z-10">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-green/10 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">Pix Recebido</p>
                <p className="text-xs text-ink-muted">Agora mesmo</p>
              </div>
              <p className="text-sm font-bold text-brand-green whitespace-nowrap">+R$ 1.250</p>
            </div>

            {/* Floating card - only on xl screens */}
            <div className="absolute right-4 xl:right-0 bottom-8 translate-x-1/2 bg-white rounded-xl md:rounded-2xl shadow-medium p-3 md:p-4 border border-ink/[0.04] hidden xl:block z-10">
              <p className="text-xs text-ink-muted mb-1">Receita capturada hoje</p>
              <p className="text-lg md:text-xl font-bold text-ink">R$ 24.830</p>
              <div className="flex items-center gap-1 mt-1">
                <svg className="w-3 h-3 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className="text-xs font-medium text-brand-green">+12% vs ontem</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
