import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Leaf, Rocket, MapPin, Lightbulb, Users, Recycle, Building, TreePine, Brain, Cog, Globe } from "lucide-react";

const experiences = [
  {
    category: "Greatness Tours",
    title: "Leadership, Innovation & Personal Branding",
    description: "Experience Vienna through the lens of history's most influential leaders, innovators, and visionaries who shaped the world from this imperial city.",
    image: "https://pixabay.com/get/ga85764eed136a78f03f6e15f6e132371109c53a8e28949c188a397f9996644c2c3335deee470e46ea012477eb8c3594193c95656e2e937500c0d34e2b9632211_1280.jpg",
    features: [
      { icon: MapPin, text: "Imperial Leadership Legacy Tours" },
      { icon: Lightbulb, text: "Innovation & Mindset Workshops" },
      { icon: Users, text: "Executive Networking Experiences" }
    ],
    buttonText: "Discover Personal Greatness",
    buttonClass: "luxury-button text-white",
    accentColor: "primary",
    icon: Crown
  },
  {
    category: "Greatness through Sustainability",
    title: "Sustainable Cities, Green Innovation & Future Planning",
    description: "Explore Vienna's transformation into Europe's most sustainable capital through cutting-edge urban planning, renewable energy, and circular economy initiatives.",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: [
      { icon: Recycle, text: "Circular Economy Success Stories" },
      { icon: Building, text: "Green Architecture & Smart Buildings" },
      { icon: TreePine, text: "Urban Sustainability Projects" }
    ],
    buttonText: "Discover Urban Greatness",
    buttonClass: "luxury-button-urban text-white",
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
    <section id="experiences" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-luxury-gold/10 rounded-full text-sm font-medium text-luxury-gold tracking-wider uppercase mb-6">
            Premium Experiences
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="experiences-title">
            Curated Vienna Journeys
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed" data-testid="experiences-subtitle">
            Three distinct paths to discover Vienna's greatness, each designed to inspire 
            and transform through immersive storytelling and expert-guided exploration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="premium-card h-full overflow-hidden group" data-testid={`card-experience-${index}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={experience.image}
                    alt={`${experience.title} experience`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  <div className="absolute top-6 left-6">
                    <div className="flex items-center space-x-2">
                      <experience.icon className={`h-6 w-6 text-white`} />
                      <span className="text-white font-medium text-sm tracking-wide uppercase">
                        {experience.category}
                      </span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-4 leading-tight">{experience.title}</h3>
                  <p className="text-muted-foreground mb-6 text-base font-light leading-relaxed">{experience.description}</p>
                  <div className="space-y-4 mb-8">
                    {experience.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start text-sm group/item">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-colors ${
                          experience.accentColor === 'primary' ? 'bg-primary/10 group-hover/item:bg-primary/20' : 
                          experience.accentColor === 'urban' ? 'bg-urban/10 group-hover/item:bg-urban/20' : 
                          'bg-primary/10 group-hover/item:bg-primary/20'
                        }`}>
                          <feature.icon className={`h-4 w-4 ${
                            experience.accentColor === 'primary' ? 'text-primary' : 
                            experience.accentColor === 'urban' ? 'text-urban' : 
                            'text-primary'
                          }`} />
                        </div>
                        <span className="font-medium leading-relaxed">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                  <button 
                    className={`w-full py-4 font-semibold text-lg transition-all duration-300 group/btn ${experience.buttonClass}`}
                    data-testid={`button-${experience.buttonText.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {experience.buttonText}
                    <experience.icon className="ml-2 h-5 w-5 transition-transform group-hover/btn:scale-110" />
                  </button>
                </CardContent>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
