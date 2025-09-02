import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PillarsSection from "@/components/pillars-section";
import WhyViennaSection from "@/components/why-vienna-section";
import CompaniesSection from "@/components/companies-section";
import SchoolsSection from "@/components/schools-section";
import ExperiencesSection from "@/components/experiences-section";
import StorytellingSection from "@/components/storytelling-section";
import TestimonialsSection from "@/components/testimonials-section";
import PartnersSection from "@/components/partners-section";
import BlogSection from "@/components/blog-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <PillarsSection />
      <WhyViennaSection />
      <CompaniesSection />
      <SchoolsSection />
      <ExperiencesSection />
      <StorytellingSection />
      <TestimonialsSection />
      <PartnersSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
