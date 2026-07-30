"use client"

import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

type StatItem =
  | { isText?: false; value: number; prefix?: string; suffix?: string; label: string }
  | { isText: true; text: string; label: string }

const STATS: StatItem[] = [
  { value: 800, prefix: "+", label: "procedimentos realizados" },
  { value: 6, suffix: " anos", label: "de experiência" },
  { value: 98, suffix: "%", label: "de satisfação" },
  { isText: true, text: "CRM 12345/MA", label: "profissional habilitada" },
]

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)
  const numberRefs = useRef<Array<HTMLParagraphElement | null>>([])

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      STATS.forEach((stat, i) => {
        if (stat.isText) return
        const el = numberRefs.current[i]
        if (el) el.textContent = `${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""}`
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        autoAlpha: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      })

      STATS.forEach((stat, i) => {
        if (stat.isText) return
        const el = numberRefs.current[i]
        if (!el) return

        const counter = { val: 0 }
        gsap.to(counter, {
          val: stat.value,
          duration: 2,
          ease: "power2.out",
          snap: { val: 1 },
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
          onUpdate: () => {
            el.textContent = `${stat.prefix ?? ""}${Math.round(counter.val)}${stat.suffix ?? ""}`
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-rose-dark py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 md:grid-cols-4 md:px-10">
        {STATS.map((stat, i) => (
          <div key={stat.label} className="text-center">
            <p
              ref={(el) => {
                numberRefs.current[i] = el
              }}
              className="font-cormorant text-[3.5rem] font-semibold leading-none text-rose-light"
            >
              {stat.isText ? stat.text : `${stat.prefix ?? ""}0${stat.suffix ?? ""}`}
            </p>
            <p className="mt-2 font-inter text-xs font-medium uppercase tracking-[0.08em] text-rose-pale/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
