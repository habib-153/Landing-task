import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO, Digital Trends",
    content:
      "My VA from EliteAssist saved me 40 hours in the first month alone. I can finally focus on strategy instead of email.",
    metric: "Saved 40hrs/month",
  },
  {
    name: "Michael Chen",
    role: "Founder, Growthify",
    content:
      "The onboarding was seamless. My assistant was trained and ready to go on day one. Best investment for my agency.",
    metric: "2x Revenue Growth",
  },
  {
    name: "Jessica Ross",
    role: "Director, Ross Realty",
    content:
      "I was skeptical about remote assistants, but the quality of work is outstanding. Better than my local hires at half the cost.",
    metric: "Reduced Costs by 60%",
  },
];

export function SocialProof() {
  return (
    <section className="py-12 sm:py-24 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Real Results for Real Businesses
          </h2>
          <p className="text-lg text-muted-foreground">
            Join hundreds of satisfied business owners who reclaimed their time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-background border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "{t.content}"
                </p>
                <div className="mb-4 inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                  {t.metric}
                </div>
                <div>
                  <p className="font-bold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-8 border-t border-border/50">
          <p className="text-center text-sm font-medium text-muted-foreground mb-8">
            TRUSTED BY FAST-GROWING COMPANIES
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Using text as placeholder for logos */}
            <span className="text-2xl font-bold font-serif">ACME Corp</span>
            <span className="text-2xl font-bold font-mono">GlobalTech</span>
            <span className="text-2xl font-bold font-sans">Nexus</span>
            <span className="text-2xl font-bold">Starlight</span>
            <span className="text-2xl font-bold font-serif italic">
              Venture
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
