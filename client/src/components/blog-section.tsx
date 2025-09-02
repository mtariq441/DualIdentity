import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    title: "The Future of Experiential Learning in Urban Environments",
    excerpt: "How cities like Vienna are becoming living classrooms for the next generation of leaders...",
    category: "Education",
    date: "Nov 15, 2024",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    categoryColor: "primary"
  },
  {
    title: "Vienna's Path to Carbon Neutrality: Lessons for Global Cities",
    excerpt: "Exploring innovative urban solutions that make Vienna a model for sustainable city development...",
    category: "Sustainability",
    date: "Nov 12, 2024",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    categoryColor: "urban"
  },
  {
    title: "Building Tomorrow's Leaders: Vienna's Innovation Ecosystem",
    excerpt: "How Vienna's startup culture and academic excellence create perfect conditions for leadership development...",
    category: "Innovation",
    date: "Nov 8, 2024",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    categoryColor: "primary"
  }
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl font-bold mb-4" data-testid="blog-title">
            Thought Leadership
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="blog-subtitle">
            Insights on Education & Innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full overflow-hidden border border-border hover:shadow-lg transition-shadow cursor-pointer" data-testid={`blog-post-${index}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Badge 
                      variant="secondary" 
                      className={`${post.categoryColor === 'primary' ? 'bg-primary/10 text-primary' : 'bg-urban/10 text-urban'} text-xs px-3 py-1 font-medium`}
                    >
                      {post.category}
                    </Badge>
                    <span className="text-muted-foreground text-xs ml-3">{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <button className={`${post.categoryColor === 'primary' ? 'text-primary hover:text-primary/80' : 'text-urban hover:text-urban/80'} font-medium text-sm transition-colors`}>
                    Read More →
                  </button>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
