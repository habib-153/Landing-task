"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function LeadForm() {
  return (
    <section id="contact" className="py-12 sm:py-24 bg-secondary/30">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ready to reclaim your time?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Fill out the form to get a free quote and consultation. We'll
              match you with the perfect assistant for your needs within 24
              hours.
            </p>

            <div className="space-y-6">
              <div className="p-4 bg-background rounded-lg border border-border shadow-sm">
                <h4 className="font-bold mb-1">Free Consultation</h4>
                <p className="text-sm text-muted-foreground">
                  15-minute call to discuss your needs.
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border shadow-sm">
                <h4 className="font-bold mb-1">Personalized Match</h4>
                <p className="text-sm text-muted-foreground">
                  We handpick candidates based on your requirements.
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border shadow-sm">
                <h4 className="font-bold mb-1">Zero Obligation</h4>
                <p className="text-sm text-muted-foreground">
                  Get a quote and decide if it's right for you.
                </p>
              </div>
            </div>
          </div>

          <Card className="shadow-xl border-primary/20">
            <CardHeader className="bg-primary text-primary-foreground rounded-t-xl">
              <CardTitle className="text-2xl">Get a Free Quote</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Tell us what you need help with.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Quote request submitted successfully!", {
                    description: "We'll get back to you within 24 hours.",
                  });
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" placeholder="Jane" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" placeholder="Doe" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="business-type">Business Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-commerce</SelectItem>
                      <SelectItem value="agency">Agency</SelectItem>
                      <SelectItem value="saas">SaaS</SelectItem>
                      <SelectItem value="real-estate">Real Estate</SelectItem>
                      <SelectItem value="consulting">
                        Consulting / Coaching
                      </SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="needs">What support do you need?</Label>
                  <Textarea
                    id="needs"
                    placeholder="E.g., Email management, social media, data entry..."
                    className="min-h-[80px]"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold shadow-md"
                >
                  Get My Free Quote
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting this form, you agree to our privacy policy.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
