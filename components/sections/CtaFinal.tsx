"use client"

import { useEffect, useRef } from "react"
import { MessageCircle } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const WHATSAPP_HREF = `https://wa.me/5598999999999?text=${encodeURIComponent(
  "Olá, quero agendar minha avaliação gratuita"
)}`

export default function CtaFinal() {
  const sectionRef = useRef<HTMLElement>(null)
  const h2Ref = useRef<HTMLHeadingElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      })

      tl.from(h2Ref.current, { y: 40, autoAlpha: 0, duration: 0.8 }, 0)
      tl.from(
        Array.from(bottomRef.current?.children ?? []),
        { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.15 },
        0.2
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-rose-primary py-[100px]">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <h2 ref={h2Ref} className="font-cormorant text-[3rem] font-semibold text-rose-bg">
          Pronta para começar?
        </h2>

        <div ref={bottomRef}>
          <p className="mt-5 font-inter text-[17px] text-rose-bg/80">
            Agende sua avaliação gratuita e descubra o protocolo ideal para o seu rosto.
          </p>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-rose-dark px-9 py-4 font-inter text-base font-medium text-rose-bg transition-colors duration-300 hover:bg-rose-bg hover:text-rose-dark"
          >
            <MessageCircle size={18} />
            Falar com a Dra. Clara no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
