"use client"

import { useEffect, useRef } from "react"
import { Search, Smartphone, CalendarCheck } from "lucide-react"
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"

const PILLARS = [
  {
    Icon: Search,
    title: "Encontrada no Google",
    text: "Quando alguém pesquisar harmonização facial em São Luís, você aparece primeiro. Não a concorrência.",
  },
  {
    Icon: Smartphone,
    title: "Pensado para o celular",
    text: "Mais de 80% dos seus futuros pacientes vão acessar pelo celular. Cada pixel foi construído para isso.",
  },
  {
    Icon: CalendarCheck,
    title: "Focado em agendar",
    text: "Cada seção tem um objetivo: transformar visitante em consulta marcada.",
  },
]

export default function WhyWebsite() {
  const sectionRef = useRef<HTMLElement>(null)
  const h2Ref = useRef<HTMLHeadingElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    let ctx: gsap.Context | undefined
    let cancelled = false

    document.fonts.ready.then(() => {
      if (cancelled || !sectionRef.current) return

      ctx = gsap.context(() => {
        const split = h2Ref.current
          ? SplitText.create(h2Ref.current, { type: "words" })
          : null

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        })

        if (split) {
          tl.from(split.words, { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 0)
        }

        tl.from(
          Array.from(columnsRef.current?.children ?? []),
          { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.2 },
          0.3
        )
      }, sectionRef)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="bg-rose-dark py-[100px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-light">
            Por que ter um site?
          </p>
          <h2
            ref={h2Ref}
            className="mt-4 font-cormorant text-[2.8rem] font-semibold text-rose-bg"
          >
            Seu site trabalha enquanto você dorme.
          </h2>
        </div>

        <div
          ref={columnsRef}
          className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {PILLARS.map(({ Icon, title, text }) => (
            <div key={title} className="text-center md:text-left">
              <Icon size={40} color="#C4A5A5" />
              <h3 className="mt-5 font-cormorant text-[1.4rem] font-semibold text-rose-bg">
                {title}
              </h3>
              <p className="mt-3 font-inter text-[15px] leading-[1.7] text-rose-pale/70">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-rose-light/20 pt-8 text-center">
          <p className="font-inter text-xs text-rose-light">
            Desenvolvido por Capta / Sites que convertem
          </p>
        </div>
      </div>
    </section>
  )
}
