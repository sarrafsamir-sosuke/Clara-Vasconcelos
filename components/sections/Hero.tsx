"use client"

import { useEffect, useRef } from "react"
import { CalendarCheck } from "lucide-react"
import { gsap, SplitText } from "@/lib/gsap"

const WHATSAPP_HREF = `https://wa.me/5598999999999?text=${encodeURIComponent(
  "Olá, gostaria de agendar uma consulta"
)}`

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    let ctx: gsap.Context | undefined
    let cancelled = false

    document.fonts.ready.then(() => {
      if (cancelled || !h1Ref.current) return

      ctx = gsap.context(() => {
        const split = SplitText.create(h1Ref.current, { type: "lines" })

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(split.lines, { y: 60, autoAlpha: 0, stagger: 0.15, duration: 0.9 }, 0)
          .from(eyebrowRef.current, { autoAlpha: 0, duration: 0.6 }, 0.3)
          .from(imageRef.current, { autoAlpha: 0, scale: 0.97, duration: 0.9 }, 0.4)
          .from(paragraphRef.current, { autoAlpha: 0, duration: 0.6 }, 0.6)
          .from(ctaRef.current, { autoAlpha: 0, y: 20, duration: 0.6 }, 0.8)
      }, containerRef)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-rose-bg pt-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-[60%_40%] md:gap-16 md:px-10">
        <div>
          <p
            ref={eyebrowRef}
            className="font-inter text-xs font-medium uppercase tracking-[0.1em] text-rose-primary"
          >
            Harmonização Facial em São Luís, MA
          </p>

          <h1
            ref={h1Ref}
            className="mt-5 font-cormorant text-[2.8rem] font-semibold leading-[1.1] text-rose-text md:text-[4.5rem]"
          >
            Sua beleza, com a técnica que ela merece.
          </h1>

          <p ref={paragraphRef} className="mt-6 max-w-[480px] font-inter text-[17px] text-rose-muted">
            Procedimentos personalizados para realçar o que já é seu, com resultado natural e
            duradouro.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-rose-dark px-7 py-[14px] font-inter text-sm font-medium text-rose-bg transition-colors duration-300 hover:bg-rose-dark/90"
            >
              <CalendarCheck size={16} />
              Agendar Consulta
            </a>

            <a
              href="#procedimentos"
              className="inline-flex items-center rounded-sm border border-rose-text px-7 py-[14px] font-inter text-sm font-medium text-rose-text transition-colors duration-300 hover:bg-rose-text hover:text-rose-bg"
            >
              Ver procedimentos
            </a>
          </div>
        </div>

        <div
          ref={imageRef}
          className="relative aspect-[3/4] w-full rounded border border-rose-primary bg-rose-pale"
        >
          <span className="absolute inset-0 flex items-center justify-center font-cormorant text-lg italic text-rose-primary">
            Foto Dra. Clara
          </span>
        </div>
      </div>
    </section>
  )
}
