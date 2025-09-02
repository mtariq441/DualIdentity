import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Leaf, Rocket, MapPin, Lightbulb, Users, Recycle, Building, TreePine, Brain, Cog, Globe } from "lucide-react";

const experiences = [
  {
    category: "Greatness Tours",
    title: "Innovation, Branding, Leadership",
    description: "Walk in the footsteps of Vienna's greatest innovators and learn from their timeless principles.",
    image: "https://pixabay.com/get/ga85764eed136a78f03f6e15f6e132371109c53a8e28949c188a397f9996644c2c3335deee470e46ea012477eb8c3594193c95656e2e937500c0d34e2b9632211_1280.jpg",
    features: [
      { icon: MapPin, text: "Historic Leadership Sites" },
      { icon: Lightbulb, text: "Innovation Workshops" },
      { icon: Users, text: "Executive Networking" }
    ],
    buttonText: "Explore Leadership Tours",
    buttonClass: "bg-primary hover:bg-primary/90 text-primary-foreground",
    accentColor: "primary",
    icon: Crown
  },
  {
    category: "Greatness through Sustainability",
    title: "Recycling, Green Architecture, Urban Planning",
    description: "Discover how Vienna became Europe's most liveable city through sustainable innovation.",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: [
      { icon: Recycle, text: "Circular Economy Models" },
      { icon: Building, text: "Green Architecture Tours" },
      { icon: TreePine, text: "Urban Forest Projects" }
    ],
    buttonText: "Explore Sustainability",
    buttonClass: "bg-urban hover:bg-urban/90 text-urban-foreground",
    accentColor: "urban",
    icon: Leaf
  },
  {
    category: "Future Vienna",
    title: "Visionary Workshops",
    description: "Interactive sessions exploring Vienna's 2050 vision and emerging trends in urban development.",
    image: "https://pixabay.com/get/gdc04c567743c4e6f5b1f584f22db2d22b20d6ce46c003c7b7ef46716613bdf9524e3e8e8d84aa4855b4f27f93e78decf5803bef5f25aa4aa0de2445969105311_1280.jpg",
    features: [
      { icon: Brain, text: "Future Thinking Sessions" },
      { icon: Cog, text: "Smart City Technologies" },
      { icon: Globe, text: "Global Impact Planning" }
    ],
    buttonText: "Explore Future Vienna",
    buttonClass: "bg-gradient-to-r from-primary to-urban text-white",
    accentColor: "gradient",
    icon: Rocket
  }
];

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="experiences-title">
            Our Experiences
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="experiences-subtitle">
            Three categories of transformative Vienna journeys
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="h-full overflow-hidden border border-border shadow-lg transition-all duration-300 hover:scale-102 hover:shadow-2xl" data-testid={`card-experience-${index}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={experience.image}
                    alt={`${experience.title} experience`}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <experience.icon className={`h-5 w-5 mr-2 ${experience.accentColor === 'primary' ? 'text-primary' : experience.accentColor === 'urban' ? 'text-urban' : 'text-primary'}`} />
                    <span className={`font-semibold text-sm ${experience.accentColor === 'primary' ? 'text-primary' : experience.accentColor === 'urban' ? 'text-urban' : 'gradient-text'}`}>
                      {experience.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">{experience.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{experience.description}</p>
                  <div className="space-y-2 mb-6">
                    {experience.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <feature.icon className={`h-4 w-4 mr-2 flex-shrink-0 ${experience.accentColor === 'primary' ? 'text-primary' : experience.accentColor === 'urban' ? 'text-urban' : 'text-primary'}`} />
                        {feature.text}
                      </div>
                    ))}
                  </div>
                  <Button 
                    className={`w-full py-3 font-semibold transition-all duration-300 hover:scale-105 ${experience.buttonClass}`}
                    data-testid={`button-${experience.buttonText.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {experience.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
