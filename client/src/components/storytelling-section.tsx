import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Clock, MapPin, Lightbulb } from "lucide-react";

const timelineSteps = [
  {
    era: "Past",
    title: "Imperial Legacy",
    description: "Vienna's emperors, composers, and philosophers created frameworks for leadership that transcend time.",
    year: "1278-1918",
    icon: Clock,
    color: "primary",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    era: "Present", 
    title: "Innovation Capital",
    description: "Today's Vienna leads Europe in sustainability, technology, and quality of life innovations.",
    year: "2024",
    icon: MapPin,
    color: "urban",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    era: "Future",
    title: "Global Vision",
    description: "Vienna's 2050 vision sets the blueprint for how great cities inspire great leaders worldwide.",
    year: "2050",
    icon: Lightbulb,
    color: "accent",
    image: "https://images.unsplash.com/photo-1516550893923-42d407bd4833?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  }
];

export default function StorytellingSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section 
      ref={sectionRef}
      className="section-padding relative overflow-hidden parallax-bg"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&h=1380')`
      }}
    >
      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />
      
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute inset-0"
        style={{ y, scale }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-urban/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="premium-glass inline-block px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase mb-8 border border-white/30">
            <span className="text-gradient-gold">Our Philosophy</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[0.9] text-white">
            Past → Present → Future
          </h2>
          <p className="text-xl md:text-2xl text-white/85 max-w-4xl mx-auto font-light leading-relaxed">
            Vienna's greatness flows through time, connecting imperial wisdom with visionary innovation
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-urban to-accent opacity-50" />
          
          <div className="space-y-32">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-16' : 'text-left pl-16'}`}>
                  <motion.div
                    className="premium-glass p-8 rounded-2xl border border-white/20 backdrop-blur-md"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className={`inline-block px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase mb-4 ${
                      step.color === 'primary' ? 'bg-primary/20 text-primary' :
                      step.color === 'urban' ? 'bg-urban/20 text-urban' :
                      'bg-accent/20 text-accent'
                    }`}>
                      {step.era}
                    </div>
                    <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-3 text-white">{step.title}</h3>
                    <p className="text-white/80 mb-4 font-light leading-relaxed">{step.description}</p>
                    <div className="text-sm text-white/60 font-medium">{step.year}</div>
                  </motion.div>
                </div>

                {/* Timeline Icon */}
                <div className="w-2/12 flex justify-center">
                  <motion.div
                    className={`w-16 h-16 rounded-full flex items-center justify-center premium-glass border-2 ${
                      step.color === 'primary' ? 'border-primary/50 bg-primary/20' :
                      step.color === 'urban' ? 'border-urban/50 bg-urban/20' :
                      'border-accent/50 bg-accent/20'
                    }`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <step.icon className={`h-8 w-8 ${
                      step.color === 'primary' ? 'text-primary' :
                      step.color === 'urban' ? 'text-urban' :
                      'text-accent'
                    }`} />
                  </motion.div>
                </div>

                {/* Image */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pl-16' : 'pr-16'}`}>
                  <motion.div
                    className="relative overflow-hidden rounded-2xl group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <motion.button
            className="premium-glass px-12 py-6 text-xl font-semibold text-white rounded-2xl border-2 border-white/30 hover:bg-white/10 transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="flex items-center">
              Discover Your Vienna Story
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}