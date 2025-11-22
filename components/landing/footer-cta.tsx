import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FooterCTA() {
  return (
    <section className="py-12 sm:py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-5 bg-center bg-cover mix-blend-overlay"></div>
      <div className="container relative z-10 text-center px-4">
        <h2 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
          Ready to Save Time and Grow Faster?
        </h2>
        <p className="text-primary-foreground/80 text-base sm:text-xl max-w-2xl mx-auto mb-8 sm:mb-10">
          Join the top performing businesses that trust EliteAssist for their
          operations. Start your journey to freedom today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Button
            size="lg"
            variant="secondary"
            className="text-primary font-bold h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base w-full sm:w-auto"
            asChild
          >
            <Link href="#book-consultation">
              Book a Call Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base w-full sm:w-auto"
            asChild
          >
            <Link href="#pricing">View Plans</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
