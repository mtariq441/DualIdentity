import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Presentation, MapPin, Sprout, Check } from "lucide-react";

const programs = [
  {
    icon: Presentation,
    title: "Interactive Workshops",
    description: "Hands-on learning experiences that bring Vienna's innovation story to life.",
    features: ["Future Cities Design Lab", "Sustainable Living Workshop", "Innovation Thinking Sessions"]
  },
  {
    icon: MapPin,
    title: "Educational Treasure Hunts",
    description: "Gamified exploration combining Vienna's history with modern challenges.",
    features: ["Digital History Quests", "Sustainability Challenges", "Team Problem Solving"]
  },
  {
    icon: Sprout,
    title: "Sustainability Tours",
    description: "Explore Vienna's green initiatives and sustainable urban development projects.",
    features: ["Green Energy Facilities", "Urban Farming Projects", "Eco-Architecture Tours"]
  }
];

export default function SchoolsSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="schools" className="section-padding bg-gradient-to-b from-urban/5 to-background">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-urban/10 rounded-full text-sm font-medium text-urban tracking-wider uppercase mb-6">
            Future Leaders
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="schools-title">
            For Schools & Youth
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed" data-testid="schools-subtitle">
            Inspire the next generation through interactive learning experiences 
            that connect sustainability education with real-world innovation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="premium-card h-full group" data-testid={`card-${program.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-urban/20 to-urban/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <program.icon className="h-8 w-8 text-urban" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-4 text-urban">{program.title}</h3>
                  <p className="text-muted-foreground mb-6 text-base font-light leading-relaxed">{program.description}</p>
                  <ul className="space-y-3">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm group/item">
                        <div className="flex-shrink-0 w-6 h-6 bg-urban/10 rounded-md flex items-center justify-center mr-3 mt-0.5 group-hover/item:bg-urban/20 transition-colors">
                          <Check className="h-3 w-3 text-urban" />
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
            className="luxury-button-urban text-white px-12 py-6 text-xl font-semibold group"
            data-testid="button-book-school-tour"
          >
            Book a School Tour
            <Sprout className="ml-3 h-6 w-6 transition-transform group-hover:scale-110" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
