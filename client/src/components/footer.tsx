import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Mountain, Linkedin, Twitter, Instagram, ArrowRight } from "lucide-react";
import type { InsertNewsletterSubscription } from "@shared/schema";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const subscribeNewsletter = useMutation({
    mutationFn: async (data: InsertNewsletterSubscription) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully Subscribed!",
        description: "You'll receive our latest insights and updates.",
      });
      setEmail("");
    },
    onError: (error) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Please enter your email",
        description: "Email is required for newsletter subscription.",
        variant: "destructive",
      });
      return;
    }

    subscribeNewsletter.mutate({ email });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-urban/20 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="text-primary h-8 w-8" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight" data-testid="footer-logo">In the Footsteps</span>
                <span className="font-serif font-bold text-lg leading-tight -mt-1">of Greatness</span>
              </div>
            </div>
            <p className="text-background/80 mb-6 max-w-md font-light leading-relaxed" data-testid="footer-description">
              Where history inspires tomorrow. Experience Vienna through transformative journeys connecting 
              personal greatness with urban innovation, designed for discerning organizations and institutions.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="secondary"
                size="icon"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="social-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="social-twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="bg-urban hover:bg-urban/90 text-urban-foreground"
                data-testid="social-instagram"
              >
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4" data-testid="footer-links-title">Quick Links</h3>
            <ul className="space-y-2 text-background/80">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-background transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("experiences")}
                  className="hover:text-background transition-colors"
                  data-testid="footer-link-experiences"
                >
                  Experiences
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("companies")}
                  className="hover:text-background transition-colors"
                  data-testid="footer-link-companies"
                >
                  For Companies
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("schools")}
                  className="hover:text-background transition-colors"
                  data-testid="footer-link-schools"
                >
                  For Schools
                </button>
              </li>
              <li>
                <button className="hover:text-background transition-colors" data-testid="footer-link-blog">
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-background transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4" data-testid="newsletter-title">Newsletter</h3>
            <p className="text-background/80 text-sm mb-4" data-testid="newsletter-description">
              Stay updated with Vienna's latest innovations and educational insights.
            </p>
            <form onSubmit={handleNewsletterSignup} className="flex space-x-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-background/10 border-background/20 text-background placeholder:text-background/60 focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="input-newsletter-email"
              />
              <Button
                type="submit"
                disabled={subscribeNewsletter.isPending}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-newsletter-signup"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center text-background/60 text-sm">
          <p data-testid="footer-copyright">&copy; 2024 In the Footsteps of Greatness. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="hover:text-background transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </button>
            <button className="hover:text-background transition-colors" data-testid="footer-terms">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
