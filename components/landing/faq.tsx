import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do you train the VAs?",
    answer:
      "All our VAs undergo a rigorous 4-week training program covering administrative tasks, common software (Google Workspace, Slack, Asana), and soft skills. We also provide specialized training for roles like social media management or customer support.",
  },
  {
    question: "What is the guarantee?",
    answer:
      "We offer a 100% satisfaction guarantee. If you're not happy with your assistant in the first two weeks, we will replace them at no extra cost or refund your unused hours.",
  },
  {
    question: "What time zones do you support?",
    answer:
      "We support all major time zones including EST, PST, GMT, and AEST. We'll match you with an assistant who works during your preferred business hours.",
  },
  {
    question: "How fast can I get started?",
    answer:
      "Typically, we can have you matched and onboarded within 24 to 48 hours after your initial consultation.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No long-term contracts! Our services are month-to-month. You can upgrade, downgrade, or cancel with just 30 days' notice.",
  },
  {
    question: "How do replacements work?",
    answer:
      "If your VA is sick or goes on leave, we have backup assistants ready to step in. If you want to switch VAs permanently, simply let your account manager know and we'll arrange a new match immediately.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-12 sm:py-24">
      <div className="container max-w-3xl mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about working with EliteAssist.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
