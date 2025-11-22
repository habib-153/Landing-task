import { Clock, TrendingUp, Award, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ProblemSolution() {
  return (
    <section className="py-12 sm:py-24 bg-secondary/30">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl mb-6">
              Running a Business is Hard. <br />
              <span className="text-primary">
                But You Don't Have to Do It Alone.
              </span>
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                  <span className="text-destructive text-xl font-bold">!</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    Drowning in busywork?
                  </h3>
                  <p className="text-muted-foreground">
                    Spending hours on admin tasks instead of growing your
                    business.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                  <span className="text-destructive text-xl font-bold">!</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    Hiring is expensive and risky
                  </h3>
                  <p className="text-muted-foreground">
                    Recruiting, training, and benefits cost a fortune and take
                    weeks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 transform rotate-3 rounded-3xl -z-10" />
            <Card className="border-none shadow-xl bg-background">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">
                  The Solution:{" "}
                  <span className="text-primary">Your Dedicated VA</span>
                </h3>
                <p className="text-muted-foreground mb-8">
                  Get a pre-vetted, highly skilled assistant who plugs directly
                  into your workflow. We handle the hiring, training, and
                  management so you can focus on what matters.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center text-center p-4 bg-secondary/50 rounded-xl">
                    <Clock className="h-8 w-8 text-primary mb-2" />
                    <span className="font-semibold text-sm">
                      Save 20+ Hrs/Wk
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-secondary/50 rounded-xl">
                    <TrendingUp className="h-8 w-8 text-primary mb-2" />
                    <span className="font-semibold text-sm">
                      Save 70% Costs
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-secondary/50 rounded-xl">
                    <Award className="h-8 w-8 text-primary mb-2" />
                    <span className="font-semibold text-sm">Top 1% Talent</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-secondary/50 rounded-xl">
                    <RefreshCw className="h-8 w-8 text-primary mb-2" />
                    <span className="font-semibold text-sm">
                      Instant Replacement
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
