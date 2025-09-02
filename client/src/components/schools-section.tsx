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
    <section id="schools" className="py-20 bg-urban/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="schools-title">
            For Schools & Youth
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="schools-subtitle">
            Interactive Learning & Sustainability in Action
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border border-border hover:shadow-lg transition-shadow" data-testid={`card-${program.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-urban/10 rounded-lg flex items-center justify-center mb-4">
                    <program.icon className="h-6 w-6 text-urban" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{program.description}</p>
                  <ul className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-urban mr-2 flex-shrink-0" />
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
            className="bg-urban hover:bg-urban/90 text-urban-foreground px-8 py-4 h-auto text-lg font-semibold transition-all duration-300 hover:scale-105"
            data-testid="button-book-school-tour"
          >
            Book a School Tour
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
