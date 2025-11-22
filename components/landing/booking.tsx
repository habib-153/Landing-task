import { Calendar } from "lucide-react";

export function Booking() {
  return (
    <section id="book-consultation" className="py-12 sm:py-24 bg-primary/5">
      <div className="container text-center max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
          <Calendar className="h-6 w-6 text-primary mr-2" />
          <span className="text-primary font-semibold">Schedule a Call</span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
          Book a Free 15-Minute Consultation
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Not sure which plan is right for you? Chat with one of our experts to
          find the perfect solution for your business needs.
        </p>

        <div className="bg-background border border-border rounded-xl overflow-hidden shadow-sm">
          <iframe
            src="https://calendly.com/h-r-sihab155/30min"
            width="100%"
            height="700"
            frameBorder="0"
            className="rounded-xl"
            title="Schedule a consultation"
          />
        </div>
      </div>
    </section>
  );
}
