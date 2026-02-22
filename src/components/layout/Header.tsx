'use client'

import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#solucao', label: 'Solução' },
    { href: '#como-funciona', label: 'Como Funciona' },
    { href: '#beneficios', label: 'Benefícios' },
  ]

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out-expo',
        isScrolled
          ? 'bg-surface-cream/95 backdrop-blur-xl py-3 md:py-4'
          : 'bg-transparent py-4 md:py-6'
      )}
    >
      <div className="container-main">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 md:gap-3 group">
            <Image
              src="/logosvg.svg"
              alt="Pague Simples"
              width={28}
              height={30}
              className="w-6 h-[26px] md:w-7 md:h-[30px] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-lg md:text-xl font-bold text-ink tracking-tight">
              pague<span className="text-brand-green">simples</span>
            </span>
          </a>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-ink-light hover:text-ink font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <a href="#contato" className="hidden md:inline-flex btn-primary btn-sm">
            Fale conosco
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 -mr-2 text-ink"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-ink/[0.06] pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-ink-light hover:text-ink font-medium py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary mt-2 text-center"
              >
                Fale conosco
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
