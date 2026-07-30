"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, MessageCircle, X } from "lucide-react"
import Logo from "@/components/Logo"

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Método", href: "#metodo" },
  { label: "Jornada", href: "#jornada" },
  { label: "Procedimentos", href: "#procedimentos" },
  { label: "Depoimentos", href: "#depoimentos" },
]

const WHATSAPP_HREF = `https://wa.me/5598999999999?text=${encodeURIComponent(
  "Olá, gostaria de agendar uma consulta"
)}`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const textColor = scrolled ? "text-rose-bg" : "text-rose-text"

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-colors duration-[400ms] ease-in-out ${
        scrolled ? "bg-rose-dark" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#hero" className={`flex items-center gap-2.5 ${textColor}`}>
          <Logo className={`h-7 w-7 shrink-0 ${scrolled ? "text-rose-light" : "text-rose-primary"}`} />
          <span className="flex flex-col leading-tight">
            <span className="font-cormorant text-xl font-semibold">Dra. Clara Vasconcelos</span>
            <span className="font-inter text-[11px] tracking-wide text-rose-primary">Harmonização Facial</span>
          </span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 md:flex md:items-center md:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-inter text-sm font-medium transition-colors duration-300 hover:text-rose-primary ${textColor}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm bg-rose-primary px-6 py-3 font-inter text-sm font-medium text-rose-bg transition-colors duration-300 hover:bg-rose-primary/90 md:inline-flex"
          >
            <MessageCircle size={16} />
            Agendar Consulta
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Agendar consulta via WhatsApp"
            className={`inline-flex md:hidden ${textColor}`}
          >
            <MessageCircle size={22} />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className={`inline-flex md:hidden ${textColor}`}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden bg-rose-dark md:hidden"
          >
            <nav className="flex flex-col px-6 pb-8 pt-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-rose-bg/10 py-4 font-inter text-base font-medium text-rose-bg transition-colors duration-300 hover:text-rose-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
