import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Building, GraduationCap, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-gradient"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1516550893923-42d407bd4833?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380')`
        }}
      />
      <div className="cinematic-overlay absolute inset-0" />
      
      <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium tracking-wider uppercase border border-white/20">
            Premium Educational Experiences
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.95]"
          data-testid="hero-title"
        >
          Where History 
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">
            Inspires Tomorrow
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl lg:text-3xl mb-4 text-white/95 max-w-4xl mx-auto font-light leading-relaxed"
          data-testid="hero-subtitle"
        >
          In the Footsteps of Greatness
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl mb-12 text-white/80 max-w-3xl mx-auto font-light"
        >
          Experience Vienna through transformative journeys that connect past achievements 
          with future innovation, inspiring personal and urban greatness.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button
            onClick={() => scrollToSection("companies")}
            className="luxury-button text-white px-10 py-5 text-lg font-semibold group"
            data-testid="button-companies"
          >
            <Building className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
            For Companies & Conferences
          </button>
          <button
            onClick={() => scrollToSection("schools")}
            className="luxury-button-urban text-white px-10 py-5 text-lg font-semibold group"
            data-testid="button-schools"
          >
            <GraduationCap className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
            For Schools & Youth
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center text-white/70 hover:text-white transition-colors group"
            data-testid="scroll-indicator"
          >
            <span className="text-sm font-medium mb-2 tracking-wide">Discover More</span>
            <ChevronDown className="h-6 w-6 animate-bounce group-hover:animate-none" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
