"use client"

import { useEffect, useRef } from "react"
import { BadgeCheck } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const CREDENTIALS = [
  "CRM 12345/MA",
  "Especialista em Harmonização Facial",
  "Membro da SBCPF",
  "Pós-graduação em Estética Avançada",
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textColRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        x: -50,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      })

      gsap.from(Array.from(textColRef.current?.children ?? []), {
        x: 50,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" ref={sectionRef} className="bg-rose-bg py-[60px] md:py-[100px]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2 md:gap-0 md:px-10">
        <div ref={imageRef} className="md:pr-16">
          <div className="relative aspect-[4/5] w-full rounded border border-rose-primary bg-rose-pale">
            <span className="absolute inset-0 flex items-center justify-center font-cormorant text-lg italic text-rose-primary">
              Foto Dra. Clara
            </span>
          </div>
        </div>

        <div ref={textColRef} className="md:border-l md:border-rose-primary md:pl-16">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-primary">
            Conheça a especialista
          </p>
          <h2 className="mt-4 font-cormorant text-[2.8rem] font-semibold text-rose-text">
            Técnica, olhar clínico e resultado natural.
          </h2>
          <p className="mt-6 font-inter text-base leading-[1.7] text-rose-muted">
            Formada em Medicina pela UFMA, com especialização em Harmonização Facial e Estética
            Avançada, a Dra. Clara Vasconcelos construiu sua carreira com um princípio simples:
            cada rosto é único e merece um tratamento à altura.
          </p>
          <p className="mt-4 font-inter text-base leading-[1.7] text-rose-muted">
            Com mais de 800 procedimentos realizados em São Luís, ela desenvolveu o Método CVR,
            uma abordagem integrada que combina avaliação facial tridimensional, protocolos
            personalizados e acompanhamento pós-procedimento.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {CREDENTIALS.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <BadgeCheck size={16} color="#825E5E" />
                <span className="font-inter text-sm font-medium text-rose-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
