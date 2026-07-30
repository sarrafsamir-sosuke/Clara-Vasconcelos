import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"
import SmoothScroll from "@/components/SmoothScroll"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Dra. Clara Vasconcelos | Harmonização Facial em São Luís",
  description: "Procedimentos personalizados para realçar o que já é seu, com resultado natural e duradouro. Agende sua avaliação.",
  keywords: ["harmonização facial", "São Luís", "Maranhão", "estética", "preenchimento labial"],
  openGraph: {
    title: "Dra. Clara Vasconcelos | Harmonização Facial",
    description: "Resultado natural com técnica. Agende sua avaliação em São Luís, MA.",
    locale: "pt_BR",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Dra. Clara Vasconcelos | Harmonização Facial",
  description: "Procedimentos personalizados para realçar o que já é seu.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Luís",
    addressRegion: "MA",
    addressCountry: "BR",
  },
  url: "https://clinica-demo.vercel.app",
  telephone: "+55-98-99999-9999",
  medicalSpecialty: "Harmonização Facial",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
