import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Bus, House, Crown, Lightbulb, Megaphone, Brain, Leaf, Route, Recycle, CloudSun } from "lucide-react";

const personalFeatures = [
  { icon: Crown, text: "Leadership Development & Executive Training" },
  { icon: Lightbulb, text: "Innovation Workshops & Ideation Sessions" },
  { icon: Megaphone, text: "Personal Branding & Communication" },
  { icon: Brain, text: "Mindset Transformation & Resilience" }
];

const urbanFeatures = [
  { icon: Leaf, text: "Sustainable Architecture & Green Building" },
  { icon: Route, text: "Smart House Planning & Urban Mobility" },
  { icon: Recycle, text: "Circular Economy & Waste Innovation" },
  { icon: CloudSun, text: "Renewable Energy & Climate Solutions" }
];

export default function PillarsSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-muted/20">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary tracking-wider uppercase mb-6">
            Our Philosophy
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="pillars-title">
            Two Pillars of Greatness
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed" data-testid="pillars-subtitle">
            Discover Vienna through dual lenses of personal transformation and urban innovation, 
            connecting past achievements with future possibilities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card h-full group" data-testid="card-personal-greatness">
              <CardContent className="p-10">
                <div className="text-center mb-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Bus className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl lg:text-4xl font-bold mb-4 text-primary">Personal Greatness</h3>
                  <p className="text-lg text-muted-foreground font-light">Leadership, Innovation, Branding, Mindset</p>
                </div>
                <div className="space-y-5">
                  {personalFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4 group/item">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover/item:bg-primary/20 transition-colors">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-base font-medium text-foreground leading-relaxed">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card h-full group" data-testid="card-urban-greatness">
              <CardContent className="p-10">
                <div className="text-center mb-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-urban/20 to-urban/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <House className="h-12 w-12 text-urban" />
                  </div>
                  <h3 className="font-serif text-3xl lg:text-4xl font-bold mb-4 text-urban">Urban Greatness</h3>
                  <p className="text-lg text-muted-foreground font-light">Sustainability, City Development, Future Vision</p>
                </div>
                <div className="space-y-5">
                  {urbanFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4 group/item">
                      <div className="flex-shrink-0 w-10 h-10 bg-urban/10 rounded-lg flex items-center justify-center group-hover/item:bg-urban/20 transition-colors">
                        <feature.icon className="h-5 w-5 text-urban" />
                      </div>
                      <span className="text-base font-medium text-foreground leading-relaxed">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
