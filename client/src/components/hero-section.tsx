import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Building, GraduationCap, ChevronDown, Play } from "lucide-react";

export default function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 400]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat parallax-bg"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1516550893923-42d407bd4833?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380')`
          }}
        />
        <motion.div 
          className="cinematic-hero absolute inset-0" 
          style={{ y }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full floating-animation"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-20 w-3 h-3 bg-primary/30 rounded-full floating-animation"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-1 h-1 bg-urban/40 rounded-full floating-animation"
          animate={{ scale: [1, 2, 1], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>
      
      <div className="relative z-10 text-center text-white max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="premium-glass inline-block px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase border border-white/30">
            <span className="text-gradient-gold">Premium Cinematic Experiences</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tight"
          data-testid="hero-title"
        >
          <span className="block opacity-90">Where History</span>
          <motion.span 
            className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-300 to-emerald-200"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% 200%" }}
          >
            Inspires Tomorrow
          </motion.span>
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <h2 className="text-2xl md:text-4xl lg:text-5xl mb-4 text-white/95 max-w-5xl mx-auto font-light leading-tight font-serif italic" data-testid="hero-subtitle">
            In the Footsteps of Greatness
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-xl md:text-2xl mb-16 text-white/85 max-w-4xl mx-auto font-light leading-relaxed"
        >
          Leadership, Innovation & Sustainability Experiences in the heart of Vienna
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col lg:flex-row gap-8 justify-center items-center"
        >
          <motion.button
            onClick={() => scrollToSection("companies")}
            className="relative overflow-hidden group px-12 py-6 text-xl font-semibold text-white rounded-2xl border-2 border-white/30 premium-glass backdrop-blur-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-companies"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative flex items-center">
              <Building className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
              Plan a Company Experience
            </span>
          </motion.button>
          
          <motion.button
            onClick={() => scrollToSection("schools")}
            className="relative overflow-hidden group px-12 py-6 text-xl font-semibold text-white rounded-2xl border-2 border-white/30 premium-glass backdrop-blur-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-schools"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-urban to-urban/80"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative flex items-center">
              <GraduationCap className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
              Explore School Programs
            </span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center text-white/60 hover:text-white transition-all duration-300 group premium-glass rounded-full px-6 py-4"
            whileHover={{ y: -5 }}
            data-testid="scroll-indicator"
          >
            <span className="text-sm font-medium mb-2 tracking-wider uppercase">Discover Vienna</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="h-6 w-6" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
