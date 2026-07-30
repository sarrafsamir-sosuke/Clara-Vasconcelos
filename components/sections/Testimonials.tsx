"use client"

import { useEffect, useRef } from "react"
import { Quote } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const TESTIMONIALS = [
  {
    text: "Resultado natural demais. Ninguém percebeu que fiz algo, mas todo mundo notou que eu tava diferente.",
    author: "Maria S., Harmonização Facial",
  },
  {
    text: "Fui com medo e saí apaixonada. A doutora explica tudo antes de fazer qualquer coisa.",
    author: "Camila R., Preenchimento Labial",
  },
  {
    text: "Pesquisei muito antes de escolher e o que me convenceu foi a forma como ela trabalha.",
    author: "Fernanda L., Bioestimulador",
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(Array.from(cardsRef.current?.children ?? []), {
        y: 30,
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
    <section id="depoimentos" ref={sectionRef} className="bg-rose-pale py-[100px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-primary">
            Depoimentos
          </p>
          <h2 className="mt-4 font-cormorant text-[2.5rem] font-semibold text-rose-text">
            O que dizem nossas pacientes
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="mt-14 flex gap-6 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory] md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
        >
          {TESTIMONIALS.map(({ text, author }) => (
            <div
              key={author}
              className="min-w-[85%] flex-shrink-0 rounded border border-rose-light/40 bg-rose-bg px-7 py-9 [scroll-snap-align:start] sm:min-w-[60%] md:min-w-0"
            >
              <Quote size={32} color="#825E5E" />
              <p className="mt-5 font-cormorant text-[1.2rem] italic leading-[1.7] text-rose-text">
                {text}
              </p>
              <p className="mt-5 font-inter text-[13px] font-medium text-rose-primary">{author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
