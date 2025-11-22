import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          {/* Logo placeholder */}
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            VA
          </div>
          <span>EliteAssist</span>
        </div>

        {/* Minimal Navigation as requested */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link
            href="#services"
            className="hover:text-primary transition-colors"
          >
            Services
          </Link>
          <Link href="#why-us" className="hover:text-primary transition-colors">
            Why Us
          </Link>
          <Link
            href="#pricing"
            className="hover:text-primary transition-colors"
          >
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-primary transition-colors">
            FAQ
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" className="hidden sm:flex">
            <Link href="#pricing">Get Pricing</Link>
          </Button>
          <Button asChild>
            <Link href="#book-consultation">Book Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
