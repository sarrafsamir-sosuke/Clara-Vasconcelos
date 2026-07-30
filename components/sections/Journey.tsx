"use client"

import { useEffect, useRef } from "react"
import { MessageCircle, ClipboardList, Sparkles, HeartHandshake } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Consulta de Avaliação",
    description:
      "Nos conhecemos, entendo o que você deseja e avalio seu rosto com um olhar clínico e cuidadoso. Sem pressão, sem compromisso.",
    side: "left" as const,
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planejamento Personalizado",
    description:
      "Criamos juntas o seu protocolo exclusivo. Cada procedimento é escolhido pensando no seu rosto, no seu ritmo e nos seus objetivos.",
    side: "right" as const,
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Procedimento com Cuidado",
    description:
      "Cada detalhe é executado com técnica apurada e produtos premium. Você está em mãos seguras durante todo o processo.",
    side: "left" as const,
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Acompanhamento Contínuo",
    description:
      "O resultado é monitorado de perto. Estou presente antes, durante e depois para garantir que você ame o que vê no espelho.",
    side: "right" as const,
  },
]

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const desktopRowsRef = useRef<(HTMLDivElement | null)[]>([])
  const mobileRowsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const mm = gsap.matchMedia()

    mm.add(
      { isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" },
      (context) => {
        const { isDesktop } = (context.conditions ?? {}) as {
          isDesktop: boolean
          isMobile: boolean
        }

        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 40%",
              scrub: 1,
            },
          }
        )

        const rows = isDesktop ? desktopRowsRef.current : mobileRowsRef.current
        const start = isDesktop ? "top 78%" : "top 82%"

        rows.forEach((row, i) => {
          if (!row) return
          const content = row.querySelector(".step-content")
          const circle = row.querySelector(".step-circle")
          const isLeft = steps[i].side === "left"

          if (content) {
            gsap.fromTo(
              content,
              isDesktop ? { autoAlpha: 0, x: isLeft ? -60 : 60 } : { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: row, start, once: true },
              }
            )
          }

          if (circle) {
            gsap.fromTo(
              circle,
              { scale: 0.5, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.5,
                ease: "back.out(1.7)",
                scrollTrigger: { trigger: row, start, once: true },
              }
            )
          }
        })
      },
      containerRef
    )

    return () => mm.revert()
  }, [])

  return (
    <section id="jornada" className="bg-rose-bg px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-center font-inter text-xs font-medium uppercase tracking-widest text-rose-primary">
          Sua jornada
        </p>
        <h2 className="mb-4 text-center font-cormorant text-5xl font-semibold leading-tight text-rose-text">
          Do primeiro contato ao resultado
        </h2>
        <p className="mx-auto mb-24 max-w-lg text-center font-inter text-lg leading-relaxed text-rose-muted">
          Um processo pensado para você se sentir segura em cada etapa.
        </p>

        <div ref={containerRef} className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px -translate-x-1/2 bg-rose-pale md:left-1/2" />
          <div
            ref={lineRef}
            className="absolute left-6 top-0 bottom-0 w-px origin-top -translate-x-1/2 bg-rose-primary md:left-1/2"
          />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                ref={(el) => {
                  mobileRowsRef.current[i] = el
                }}
                className="mb-16 flex gap-6 last:mb-0 md:hidden"
              >
                <div className="step-circle relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-rose-pale bg-rose-bg">
                  <span className="font-cormorant text-base font-semibold text-rose-primary">
                    {step.number}
                  </span>
                </div>
                <div className="step-content pt-2">
                  <Icon size={18} color="#C4A5A5" className="mb-2" />
                  <h3 className="mb-2 font-cormorant text-xl font-semibold text-rose-text">
                    {step.title}
                  </h3>
                  <p className="font-inter text-sm leading-relaxed text-rose-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}

          {steps.map((step, i) => {
            const Icon = step.icon
            const isLeft = step.side === "left"
            return (
              <div
                key={step.number}
                ref={(el) => {
                  desktopRowsRef.current[i] = el
                }}
                className="relative mb-20 hidden items-center last:mb-0 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
              >
                <div className={isLeft ? "pr-10" : ""}>
                  {isLeft && (
                    <div className="step-content ml-auto max-w-sm text-right">
                      <Icon size={20} color="#C4A5A5" className="mb-3 inline-block" />
                      <h3 className="mb-2 font-cormorant text-2xl font-semibold text-rose-text">
                        {step.title}
                      </h3>
                      <p className="font-inter text-sm leading-relaxed text-rose-muted">
                        {step.description}
                      </p>
                    </div>
                  )}
                </div>

                <div className="step-circle relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border-2 border-rose-pale bg-rose-bg">
                  <span className="font-cormorant text-lg font-semibold text-rose-primary">
                    {step.number}
                  </span>
                </div>

                <div className={!isLeft ? "pl-10" : ""}>
                  {!isLeft && (
                    <div className="step-content mr-auto max-w-sm text-left">
                      <Icon size={20} color="#C4A5A5" className="mb-3 inline-block" />
                      <h3 className="mb-2 font-cormorant text-2xl font-semibold text-rose-text">
                        {step.title}
                      </h3>
                      <p className="font-inter text-sm leading-relaxed text-rose-muted">
                        {step.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
