import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Building, GraduationCap } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-gradient"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1516550893923-42d407bd4833?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380')`
        }}
      />
      <div className="cinematic-overlay absolute inset-0" />
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl font-bold mb-6"
          data-testid="hero-title"
        >
          Where History Inspires Tomorrow
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 text-white/90"
          data-testid="hero-subtitle"
        >
          Experience Vienna through the lens of greatness – where past achievements fuel future innovation
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={() => scrollToSection("companies")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 h-auto text-lg font-semibold transition-all duration-300 hover:scale-105"
            data-testid="button-companies"
          >
            <Building className="mr-2 h-5 w-5" />
            For Companies & Conferences
          </Button>
          <Button
            onClick={() => scrollToSection("schools")}
            className="bg-urban hover:bg-urban/90 text-urban-foreground px-8 py-4 h-auto text-lg font-semibold transition-all duration-300 hover:scale-105"
            data-testid="button-schools"
          >
            <GraduationCap className="mr-2 h-5 w-5" />
            For Schools & Youth
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
