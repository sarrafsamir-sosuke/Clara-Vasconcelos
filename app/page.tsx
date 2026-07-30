import Navbar from "@/components/Navbar"
import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import About from "@/components/sections/About"
import Method from "@/components/sections/Method"
import Journey from "@/components/sections/Journey"
import Procedures from "@/components/sections/Procedures"
import WhyWebsite from "@/components/sections/WhyWebsite"
import Testimonials from "@/components/sections/Testimonials"
import CtaFinal from "@/components/sections/CtaFinal"
import Footer from "@/components/Footer"
import MobileCTA from "@/components/MobileCTA"

export default function Home() {
  return (
    <main className="pb-14 md:pb-0">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Method />
      <Journey />
      <Procedures />
      <WhyWebsite />
      <Testimonials />
      <CtaFinal />
      <Footer />
      <MobileCTA />
    </main>
  )
}
