import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function Pricing() {
  return (
    <section id="pricing" className="py-12 sm:py-24">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No setup costs. Just one flat rate for premium
            support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          <Card className="flex flex-col border-border hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="text-xl">Starter</CardTitle>
              <CardDescription>For light assistance</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$12</span>
                <span className="text-muted-foreground">/hour</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Billed monthly at $240
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3 text-sm">
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>20 Hours / month</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Dedicated Assistant</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Admin & Research Tasks</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Email Support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-transparent"
                variant="outline"
                asChild
              >
                <Link href="#contact">Get Started</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col border-primary shadow-lg scale-105 z-10 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <CardHeader>
              <CardTitle className="text-xl">Growth</CardTitle>
              <CardDescription>For growing businesses</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$10</span>
                <span className="text-muted-foreground">/hour</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Billed monthly at $800
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3 text-sm">
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>80 Hours / month</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Dedicated Assistant</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Admin, Social & Basic Design</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Account Manager</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Backup Assistant Available</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full h-12 text-base" asChild>
                <Link href="#contact">Get Started</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col border-border hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="text-xl">Full-Time</CardTitle>
              <CardDescription>For maximum output</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$9</span>
                <span className="text-muted-foreground">/hour</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Billed monthly at $1,440
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3 text-sm">
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>160 Hours / month</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Dedicated Assistant</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>All specialized skills included</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Priority Account Manager</span>
                </li>
                <li className="flex gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Immediate Replacement Guarantee</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-transparent"
                variant="outline"
                asChild
              >
                <Link href="#contact">Get Started</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Need a custom plan?</p>
          <Button variant="link" className="text-primary" asChild>
            <Link href="#contact">Contact our sales team &rarr;</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
