import { Check, ShieldCheck, Users, Wallet } from "lucide-react";

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-12 sm:py-24 bg-primary text-primary-foreground"
    >
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Why Business Owners Trust Us
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              We're not just a staffing agency. We're your growth partner. We
              handle the heavy lifting so you get a plug-and-play solution.
            </p>

            <ul className="space-y-6">
              {[
                "Rigorous Vetting Process (Top 1% Only)",
                "Dedicated Account Manager for Every Client",
                "Free Replacement Guarantee if not satisfied",
                "Secure Data Handling Protocols",
                "No Long-term Contracts",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Check className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
              <Wallet className="h-10 w-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-2">Affordable Pricing</h3>
              <p className="text-sm text-primary-foreground/70">
                Save up to 70% compared to hiring local full-time employees.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
              <Users className="h-10 w-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-2">Skilled Pros</h3>
              <p className="text-sm text-primary-foreground/70">
                University educated professionals with proven track records.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
              <ShieldCheck className="h-10 w-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-2">Zero Risk</h3>
              <p className="text-sm text-primary-foreground/70">
                Easy replacement guarantee. If it's not a fit, we fix it fast.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
              <Check className="h-10 w-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-2">Easy Onboarding</h3>
              <p className="text-sm text-primary-foreground/70">
                Get started in as little as 24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
