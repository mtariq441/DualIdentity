import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const partners = [
  "Partner Logo",
  "University",
  "Conference",
  "Corporation", 
  "Foundation",
  "Institute"
];

export default function PartnersSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl font-bold mb-4" data-testid="partners-title">
            Trusted by Leading Organizations
          </h2>
          <p className="text-muted-foreground" data-testid="partners-subtitle">
            Conferences, universities, and companies shaping the future
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60"
        >
          {partners.map((partner, index) => (
            <Card 
              key={index}
              className="flex items-center justify-center h-16 bg-card border border-border transition-opacity hover:opacity-100"
              data-testid={`partner-${index}`}
            >
              <span className="text-sm font-medium text-muted-foreground">
                {partner}
              </span>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
