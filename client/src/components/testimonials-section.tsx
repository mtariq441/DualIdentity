import { motion } from "framer-motion";
import { useState } from "react";
import { Quote, Star, Play, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    type: "video",
    quote: "Vienna transformed our leadership perspective. The experience connected our past achievements with future possibilities in ways we never imagined.",
    author: "Sarah Mitchell",
    title: "CEO, Innovation Partners",
    company: "Fortune 500 Technology Company",
    rating: 5,
    videoThumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Corporate Leadership"
  },
  {
    type: "case_study",
    quote: "Our students returned as sustainability ambassadors. The Urban Greatness program gave them tools to envision and create the cities of tomorrow.",
    author: "Dr. Michael Chen",
    title: "Director of Educational Programs",
    company: "International Academy Vienna",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Educational Impact",
    impact: "250+ students reached",
    outcome: "30% increase in sustainability career interest"
  },
  {
    type: "video",
    quote: "The perfect blend of history and innovation. Our conference delegates experienced Vienna's greatness and left with actionable insights for leading change.",
    author: "James Richardson",
    title: "Conference Director",
    company: "Global Leadership Summit",
    rating: 5,
    videoThumbnail: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Conference Excellence"
  }
];

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="premium-glass inline-block px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase mb-8 border border-primary/20">
            <span className="text-gradient-gold">Impact Stories</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[0.9]">
            <span className="block">Testimonials &</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-urban">Case Studies</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed">
            Trusted by institutions shaping the future, from Fortune 500 companies to leading educational organizations
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="premium-card p-12 lg:p-16 text-center relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-10 left-10 w-32 h-32 border border-primary rounded-full" />
              <div className="absolute bottom-10 right-10 w-24 h-24 border border-urban rounded-full" />
            </div>

            <div className="relative z-10">
              {/* Category Badge */}
              <div className="inline-block px-6 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary tracking-wider uppercase mb-8">
                {testimonials[activeTestimonial].category}
              </div>

              {/* Quote Icon */}
              <motion.div
                className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.3 }}
              >
                <Quote className="h-8 w-8 text-primary" />
              </motion.div>

              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-8">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Star className="h-6 w-6 fill-current text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-2xl lg:text-3xl font-light leading-relaxed mb-12 max-w-4xl mx-auto text-foreground/90 italic">
                "{testimonials[activeTestimonial].quote}"
              </blockquote>

              <div className="flex flex-col lg:flex-row items-center justify-center lg:space-x-12 space-y-8 lg:space-y-0">
                {/* Author Info */}
                <div className="text-center lg:text-left">
                  <div className="font-semibold text-xl mb-1">{testimonials[activeTestimonial].author}</div>
                  <div className="text-muted-foreground font-medium mb-1">{testimonials[activeTestimonial].title}</div>
                  <div className="text-sm text-muted-foreground">{testimonials[activeTestimonial].company}</div>
                  
                  {/* Impact Metrics for Case Studies */}
                  {testimonials[activeTestimonial].type === 'case_study' && (
                    <div className="mt-4 flex flex-col lg:flex-row lg:space-x-6 space-y-2 lg:space-y-0 text-sm">
                      <div className="premium-glass px-4 py-2 rounded-full">
                        <span className="text-primary font-medium">{testimonials[activeTestimonial].impact}</span>
                      </div>
                      <div className="premium-glass px-4 py-2 rounded-full">
                        <span className="text-urban font-medium">{testimonials[activeTestimonial].outcome}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Media Content */}
                <div className="flex-shrink-0">
                  {testimonials[activeTestimonial].type === 'video' ? (
                    <motion.div
                      className="relative group cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                    >
                      <img
                        src={testimonials[activeTestimonial].videoThumbnail}
                        alt="Video testimonial"
                        className="w-64 h-48 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl group-hover:bg-black/30 transition-colors">
                        <div className="premium-glass p-4 rounded-full">
                          <Play className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.img
                      src={testimonials[activeTestimonial].image}
                      alt="Case study"
                      className="w-64 h-48 object-cover rounded-xl"
                      whileHover={{ scale: 1.05 }}
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-8 mt-12">
            <motion.button
              onClick={prevTestimonial}
              className="premium-glass p-4 rounded-xl border border-primary/20 hover:bg-primary/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeTestimonial === index 
                      ? 'bg-primary scale-125' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              className="premium-glass p-4 rounded-xl border border-primary/20 hover:bg-primary/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>
          </div>
        </div>

        {/* Partners Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden"
        >
          <h3 className="text-center text-xl font-medium text-muted-foreground mb-12">
            Trusted by institutions shaping the future
          </h3>
          <div className="relative">
            <div className="flex space-x-16 animate-pulse-soft">
              {['Vienna University', 'Innovation Labs', 'Global Leaders', 'Future Cities', 'Sustainability Now'].map((partner, index) => (
                <div key={index} className="flex-shrink-0 text-lg font-medium text-muted-foreground/60 tracking-wider">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}