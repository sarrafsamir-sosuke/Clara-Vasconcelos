"use client"

import { MessageCircle } from "lucide-react"

export default function MobileCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 z-40 flex h-14 w-full items-stretch bg-rose-dark md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href="https://wa.me/5598999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 font-inter text-[15px] font-medium text-rose-bg"
      >
        <MessageCircle size={20} color="#C4A5A5" />
        Agendar via WhatsApp
      </a>
    </div>
  )
}
