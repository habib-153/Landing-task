import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-32 overflow-hidden">
      <div className="container relative z-10 px-4">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm text-primary font-medium rounded-full border-primary/10 bg-primary/5"
          >
            Trusted by 150+ Businesses Worldwide
          </Badge>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl mb-6 text-balance">
            Hire a Skilled Virtual Assistant. <br className="hidden sm:block" />
            <span className="text-primary">Save Time. Grow Faster.</span>
          </h1>

          <p className="mt-4 text-base sm:text-xl text-muted-foreground max-w-2xl text-balance mb-10">
            Affordable, trained, and reliable VAs ready to support your business
            today. Stop drowning in tasks and start focusing on strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-12">
            <Button
              size="lg"
              className="text-base px-8 h-14 rounded-full shadow-lg shadow-primary/20"
              asChild
            >
              <Link href="#book-consultation">
                Book a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 h-14 rounded-full bg-background hover:bg-secondary/50"
              asChild
            >
              <Link href="#pricing">Get Pricing</Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden"
                  >
                    <img
                      src={`/placeholder-u.png?height=32&width=32&text=U${i}`}
                      alt={`User ${i}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium">
                  4.9/5 from 500+ reviews
                </span>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-border" />
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-[10%] right-[10%] w-96 h-96 bg-blue-200/10 rounded-full blur-3xl" />
      </div>
    </section>
  );
}
