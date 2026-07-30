"use client"

import { useEffect, useRef } from "react"
import { Sparkles, Smile, Scissors, Leaf, Droplets, Zap } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const PROCEDURES = [
  {
    Icon: Sparkles,
    name: "Harmonização Facial",
    text: "Protocolo completo para equilíbrio e naturalidade facial",
  },
  {
    Icon: Smile,
    name: "Preenchimento Labial",
    text: "Volume e definição com resultado harmonioso",
  },
  {
    Icon: Scissors,
    name: "Bichectomia",
    text: "Contorno facial refinado com técnica minimamente invasiva",
  },
  {
    Icon: Leaf,
    name: "Bioestimuladores",
    text: "Regeneração natural do colágeno para longevidade estética",
  },
  {
    Icon: Droplets,
    name: "Lipo de Papada",
    text: "Definição do contorno do pescoço e mandíbula",
  },
  {
    Icon: Zap,
    name: "Skinbooster",
    text: "Hidratação profunda e luminosidade duradoura",
  },
]

export default function Procedures() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(Array.from(gridRef.current?.children ?? []), {
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: gridRef.current, start: "top 80%", once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="procedimentos" ref={sectionRef} className="bg-rose-bg py-[100px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-primary">
            Serviços
          </p>
          <h2 className="mt-4 font-cormorant text-[2.8rem] font-semibold text-rose-text">
            O que realizamos
          </h2>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROCEDURES.map(({ Icon, name, text }) => (
            <div
              key={name}
              className="overflow-hidden rounded border border-rose-pale bg-rose-bg"
            >
              <div className="group relative flex aspect-[4/3] items-center justify-center bg-rose-pale">
                <Icon size={40} color="#825E5E" />
                <div className="absolute inset-0 bg-rose-text/0 transition-colors duration-300 group-hover:bg-rose-text/[0.12]" />
              </div>
              <div className="px-5 pb-5 pt-4">
                <h3 className="font-cormorant text-[1.3rem] font-semibold text-rose-text">
                  {name}
                </h3>
                <p className="mt-2 font-inter text-[13px] text-rose-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
