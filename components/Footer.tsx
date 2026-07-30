import { AtSign, Phone } from "lucide-react"
import Logo from "@/components/Logo"

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Procedimentos", href: "#procedimentos" },
  { label: "Método", href: "#metodo" },
  { label: "Depoimentos", href: "#depoimentos" },
]

export default function Footer() {
  return (
    <footer className="bg-rose-dark pb-10 pt-[60px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-6 w-6 shrink-0 text-rose-light" />
              <p className="font-cormorant text-[1.2rem] font-semibold text-rose-bg">
                Dra. Clara Vasconcelos
              </p>
            </div>
            <p className="font-inter text-[13px] text-rose-light">Harmonização Facial</p>
            <p className="mt-3 font-inter text-sm text-rose-pale/60">
              Harmonização com técnica e naturalidade.
            </p>
          </div>

          <div>
            <p className="font-inter text-[11px] font-medium uppercase tracking-[0.1em] text-rose-pale/40">
              Navegação
            </p>
            <nav className="mt-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-inter text-sm text-rose-pale/70 transition-colors duration-200 hover:text-rose-light"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-inter text-[11px] font-medium uppercase tracking-[0.1em] text-rose-pale/40">
              Contato
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Phone size={14} color="#EDD9D9" />
                <span className="font-inter text-sm text-rose-pale/70">(98) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <AtSign size={14} color="#EDD9D9" />
                <span className="font-inter text-sm text-rose-pale/70">@draclara.vasconcelos</span>
              </div>
            </div>
            <p className="mt-3 font-inter text-[11px] text-rose-pale/40">
              Procedimentos realizados por profissional habilitada. CRM 12345/MA
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-rose-light/20 pt-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="font-inter text-xs text-rose-pale/40">
              2025 Dra. Clara Vasconcelos. Todos os direitos reservados.
            </p>
            <p className="font-inter text-xs text-rose-pale/40">
              Desenvolvido por <span className="text-rose-light">Capta</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
