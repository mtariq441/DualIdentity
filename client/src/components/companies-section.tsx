import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Route, Users, Star, Check } from "lucide-react";

const benefits = [
  {
    icon: Route,
    title: "Suggested Tours & Programs",
    description: "Curated experiences combining Vienna's leadership heritage with modern innovation hubs.",
    features: ["Executive Leadership Tours", "Innovation District Visits", "Startup Ecosystem Immersion"]
  },
  {
    icon: Users,
    title: "Team Building Benefits",
    description: "Transform your team through inspiring experiences that blend culture with professional development.",
    features: ["Enhanced Team Collaboration", "Leadership Skills Development", "Cultural Intelligence Building"]
  },
  {
    icon: Star,
    title: "Success Stories",
    description: "Trusted by leading organizations for transformative Vienna experiences.",
    features: ["Tech Fortune 500", "European Conference Group", "Innovation Summit"]
  }
];

export default function CompaniesSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="companies" className="py-20 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="companies-title">
            For Companies & Conferences
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="companies-subtitle">
            Leadership, Innovation & Team Development in Vienna
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border border-border hover:shadow-lg transition-shadow" data-testid={`card-${benefit.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{benefit.description}</p>
                  <ul className="space-y-2">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 h-auto text-lg font-semibold transition-all duration-300 hover:scale-105"
            data-testid="button-plan-corporate-experience"
          >
            Plan Your Corporate Experience
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
