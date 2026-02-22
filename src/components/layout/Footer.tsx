import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface-beige py-8 md:py-12 border-t border-ink/[0.06]">
      <div className="container-main">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 md:gap-3">
            <Image
              src="/logosvg.svg"
              alt="Pague Simples"
              width={24}
              height={26}
              className="md:w-7 md:h-[30px]"
            />
            <span className="text-base md:text-lg font-bold text-ink tracking-tight">
              pague<span className="text-brand-green">simples</span>
            </span>
          </a>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
            <a
              href="#"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Privacidade
            </a>
            <a
              href="#"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Termos
            </a>
            <a
              href="mailto:contato@paguesimples.com.br"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Contato
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs md:text-sm text-ink-muted text-center md:text-right">
            © {currentYear} Pague Simples
          </p>
        </div>
      </div>
    </footer>
  )
}
