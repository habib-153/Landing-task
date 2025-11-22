import {
  Mail,
  ShoppingCart,
  Share2,
  Search,
  Headphones,
  Database,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const services = [
  {
    title: "Admin Support",
    description:
      "Inbox management, scheduling, travel arrangements, and file organization.",
    icon: Mail,
  },
  {
    title: "Ecommerce Support",
    description:
      "Product listing, order processing, inventory management, and returns.",
    icon: ShoppingCart,
  },
  {
    title: "Social Media",
    description:
      "Content scheduling, community engagement, basic graphics, and reporting.",
    icon: Share2,
  },
  {
    title: "Lead Generation",
    description:
      "List building, data entry, prospect research, and outreach support.",
    icon: Database,
  },
  {
    title: "Customer Support",
    description:
      "Email responses, live chat support, ticket management, and FAQs.",
    icon: Headphones,
  },
  {
    title: "SEO Assistance",
    description:
      "Keyword research, blog posting, backlink outreach, and basic optimization.",
    icon: Search,
  },
];

export function Services() {
  return (
    <section id="services" className="py-12 sm:py-24">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Everything You Need to Scale
          </h2>
          <p className="text-lg text-muted-foreground">
            Our VAs are trained in the most in-demand skills to support every
            aspect of your business growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-secondary hover:border-primary/50 hover:shadow-md transition-all duration-300 group"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mb-2">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
