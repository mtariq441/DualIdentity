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
    <section id="companies" className="section-padding bg-gradient-to-b from-primary/5 to-background">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary tracking-wider uppercase mb-6">
            Executive Excellence
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="companies-title">
            For Companies & Conferences
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed" data-testid="companies-subtitle">
            Transform your leadership team through Vienna's legacy of innovation, 
            combining world-class venues with transformative experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="premium-card h-full group" data-testid={`card-${benefit.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-4 text-primary">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-6 text-base font-light leading-relaxed">{benefit.description}</p>
                  <ul className="space-y-3">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm group/item">
                        <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-md flex items-center justify-center mr-3 mt-0.5 group-hover/item:bg-primary/20 transition-colors">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>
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
          <button
            onClick={scrollToContact}
            className="luxury-button text-white px-12 py-6 text-xl font-semibold group"
            data-testid="button-plan-corporate-experience"
          >
            Plan Your Corporate Experience
            <Route className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
