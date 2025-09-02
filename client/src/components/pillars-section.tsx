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
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="pillars-title">
            Two Pillars of Greatness
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="pillars-subtitle">
            Discover Vienna through dual lenses of personal transformation and urban innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2" data-testid="card-personal-greatness">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bus className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold mb-4 text-primary">Personal Greatness</h3>
                  <p className="text-muted-foreground">Leadership, Innovation, Branding, Mindset</p>
                </div>
                <div className="space-y-4">
                  {personalFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <feature.icon className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2" data-testid="card-urban-greatness">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-urban/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <House className="h-10 w-10 text-urban" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold mb-4 text-urban">Urban Greatness</h3>
                  <p className="text-muted-foreground">Sustainability, House Development, Future Vision</p>
                </div>
                <div className="space-y-4">
                  {urbanFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <feature.icon className="h-5 w-5 text-urban flex-shrink-0" />
                      <span className="text-sm">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
