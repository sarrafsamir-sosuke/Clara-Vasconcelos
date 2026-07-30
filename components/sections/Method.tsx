"use client"

import { useEffect, useRef } from "react"
import { ClipboardList, HeartHandshake, ScanFace } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const CARDS = [
  {
    Icon: ScanFace,
    title: "Avaliação Tridimensional",
    text: "Cada rosto é analisado em proporção, simetria e movimento antes de qualquer procedimento.",
  },
  {
    Icon: ClipboardList,
    title: "Protocolo Personalizado",
    text: "Nenhum tratamento é igual ao do paciente anterior. Cada plano é construído exclusivamente para você.",
  },
  {
    Icon: HeartHandshake,
    title: "Acompanhamento Contínuo",
    text: "O resultado é acompanhado após o procedimento para garantir que supere suas expectativas.",
  },
]

export default function Method() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(Array.from(cardsRef.current?.children ?? []), {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: cardsRef.current, start: "top 80%", once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="metodo" ref={sectionRef} className="bg-rose-pale py-[100px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-primary">
            Diferenciais
          </p>
          <h2 className="mt-4 font-cormorant text-[2.8rem] font-semibold text-rose-text">
            O Método CVR
          </h2>
        </div>

        <div ref={cardsRef} className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map(({ Icon, title, text }) => (
            <div key={title} className="rounded border-t-2 border-rose-primary bg-rose-bg px-7 py-9">
              <Icon size={36} color="#825E5E" />
              <h3 className="mt-5 font-cormorant text-[1.4rem] font-semibold text-rose-text">
                {title}
              </h3>
              <p className="mt-3 font-inter text-[15px] leading-[1.7] text-rose-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
