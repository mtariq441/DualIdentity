import { motion } from "framer-motion";

export default function WhyViennaSection() {
  return (
    <section className="py-20 bg-background" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="why-vienna-title">
            Why Vienna?
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="why-vienna-subtitle">
            From imperial legacy to sustainable future
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-urban"></div>
              <div className="pl-12 space-y-8">
                <div className="relative">
                  <div className="absolute -left-10 w-6 h-6 bg-primary rounded-full"></div>
                  <h3 className="font-serif text-2xl font-bold mb-2" data-testid="historic-vienna-title">
                    Historic Vienna
                  </h3>
                  <p className="text-muted-foreground" data-testid="historic-vienna-description">
                    Imperial palaces, artistic heritage, and centuries of cultural innovation that shaped European thought leadership.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-10 w-6 h-6 bg-urban rounded-full"></div>
                  <h3 className="font-serif text-2xl font-bold mb-2" data-testid="modern-vienna-title">
                    Modern Sustainability Hub
                  </h3>
                  <p className="text-muted-foreground" data-testid="modern-vienna-description">
                    Leading smart city initiatives, renewable energy projects, and innovative urban planning for the 21st century.
                  </p>
                </div>
              </div>
            </div>
            
            <blockquote className="font-serif text-xl italic text-center p-6 bg-muted/50 rounded-lg border-l-4 border-primary" data-testid="vienna-quote">
              "Vienna perfectly embodies the balance between honoring our past and building our future."
              <footer className="text-sm text-muted-foreground mt-2">— European Innovation Council</footer>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://pixabay.com/get/gd0787c03c1d584f34b22076b206578c5bc5cba65875a6b37ee4d56b6e53bad9d0d08964bb177aa77901fa2b045fc2e581f6af22c7b1551c702fbeff1e67d2e27_1280.jpg"
              alt="Vienna architecture blending historic and modern elements"
              className="rounded-2xl shadow-2xl w-full"
              data-testid="vienna-architecture-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
