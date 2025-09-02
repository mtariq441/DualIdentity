import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Leaf, Rocket, MapPin, Lightbulb, Users, Recycle, Building, TreePine, Brain, Cog, Globe, ChevronLeft, ChevronRight, Play } from "lucide-react";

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
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % experiences.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + experiences.length) % experiences.length);
  };

  return (
    <section id="experiences" className="section-padding bg-gradient-to-br from-muted/20 via-background to-muted/30 relative overflow-hidden" ref={sectionRef}>
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y }}
      >
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-urban/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="premium-glass inline-block px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase mb-8 border border-white/20">
            <span className="text-gradient-gold">Cinematic Experiences</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[0.9]" data-testid="experiences-title">
            <span className="block">Suggested Programs</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-urban">& Experiences</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-5xl mx-auto font-light leading-relaxed" data-testid="experiences-subtitle">
            Immersive carousel of transformative Vienna journeys, each with parallax storytelling 
            and cinematic presentation designed for visionary organizations.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel Navigation */}
          <div className="flex justify-between items-center mb-12">
            <div className="flex space-x-4">
              {experiences.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-primary scale-125' : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex space-x-2">
              <motion.button
                onClick={prevSlide}
                className="premium-glass p-3 rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="premium-glass p-3 rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>

          {/* Carousel Content */}
          <div className="relative overflow-hidden rounded-3xl">
            <motion.div
              className="flex"
              animate={{ x: `${-currentSlide * 100}%` }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {experiences.map((experience, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2">
                  <motion.div
                    className="group scale-on-hover"
                    onHoverStart={() => setHoveredCard(index)}
                    onHoverEnd={() => setHoveredCard(null)}
                  >
                    <div className="premium-card h-full overflow-hidden bg-gradient-to-br from-card to-card/50 border-2 border-white/10" data-testid={`card-experience-${index}`}>
                      <div className="relative overflow-hidden h-96">
                        <motion.img
                          src={experience.image}
                          alt={`${experience.title} experience`}
                          className="w-full h-full object-cover"
                          animate={{
                            scale: hoveredCard === index ? 1.1 : 1,
                          }}
                          transition={{ duration: 0.6 }}
                        />
                        
                        {/* Video Play Overlay */}
                        <motion.div
                          className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          whileHover={{ opacity: 1 }}
                        >
                          <motion.div
                            className="premium-glass p-6 rounded-full border border-white/30"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Play className="h-8 w-8 text-white" />
                          </motion.div>
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-6 left-6">
                          <motion.div
                            className="premium-glass px-4 py-2 rounded-full border border-white/30"
                            whileHover={{ scale: 1.05 }}
                          >
                            <div className="flex items-center space-x-2">
                              <experience.icon className="h-5 w-5 text-white" />
                              <span className="text-white font-medium text-sm tracking-wider uppercase">
                                {experience.category}
                              </span>
                            </div>
                          </motion.div>
                        </div>

                        {/* Quick Summary Overlay */}
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 p-6 text-white"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{
                            y: hoveredCard === index ? 0 : 20,
                            opacity: hoveredCard === index ? 1 : 0
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <h4 className="font-serif text-lg font-bold mb-2">{experience.title}</h4>
                          <p className="text-sm text-white/90 line-clamp-2">{experience.description}</p>
                        </motion.div>
                      </div>
                      <CardContent className="p-8">
                        <h3 className="font-serif text-3xl lg:text-4xl font-bold mb-6 leading-tight">{experience.title}</h3>
                        <p className="text-muted-foreground mb-8 text-lg font-light leading-relaxed">{experience.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                          {experience.features.map((feature, featureIndex) => (
                            <motion.div
                              key={featureIndex}
                              className="flex flex-col items-center text-center p-4 premium-glass rounded-xl border border-white/10 group/item"
                              whileHover={{ scale: 1.02, y: -2 }}
                            >
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                                experience.accentColor === 'primary' ? 'bg-primary/20 group-hover/item:bg-primary/30' : 
                                experience.accentColor === 'urban' ? 'bg-urban/20 group-hover/item:bg-urban/30' : 
                                'bg-primary/20 group-hover/item:bg-primary/30'
                              }`}>
                                <feature.icon className={`h-6 w-6 ${
                                  experience.accentColor === 'primary' ? 'text-primary' : 
                                  experience.accentColor === 'urban' ? 'text-urban' : 
                                  'text-primary'
                                }`} />
                              </div>
                              <span className="font-medium text-sm leading-tight">{feature.text}</span>
                            </motion.div>
                          ))}
                        </div>
                        
                        <motion.button 
                          className={`w-full py-5 font-semibold text-lg transition-all duration-300 group/btn rounded-xl ${experience.buttonClass}`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-testid={`button-${experience.buttonText.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <span className="flex items-center justify-center">
                            {experience.buttonText}
                            <experience.icon className="ml-3 h-6 w-6 transition-transform group-hover/btn:scale-110" />
                          </span>
                        </motion.button>
                      </CardContent>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
