import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/landing/hero"
import { ProblemSolution } from "@/components/landing/problem-solution"
import { Services } from "@/components/landing/services"
import { WhyUs } from "@/components/landing/why-us"
import { SocialProof } from "@/components/landing/social-proof"
import { Pricing } from "@/components/landing/pricing"
import { LeadForm } from "@/components/landing/lead-form"
import { Booking } from "@/components/landing/booking"
import { FAQ } from "@/components/landing/faq"
import { FooterCTA } from "@/components/landing/footer-cta"
import { SiteFooter } from "@/components/site-footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground ">
      <SiteHeader />
      <main>
        <Hero />
        <ProblemSolution />
        <Services />
        <WhyUs />
        <SocialProof />
        <Pricing />
        <LeadForm />
        <Booking />
        <FAQ />
        <FooterCTA />
      </main>
      <SiteFooter />
    </div>
  )
}
