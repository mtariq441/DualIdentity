import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { MapPin, Mail, Send } from "lucide-react";
import type { InsertContactInquiry } from "@shared/schema";

export default function ContactSection() {
  const [formData, setFormData] = useState<InsertContactInquiry>({
    organizationName: "",
    contactPerson: "",
    email: "",
    experienceType: "",
    goals: "",
    groupSize: 0,
    language: "English"
  });

  const { toast } = useToast();

  const submitInquiry = useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Submitted Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        organizationName: "",
        contactPerson: "",
        email: "",
        experienceType: "",
        goals: "",
        groupSize: 0,
        language: "English"
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.organizationName || !formData.contactPerson || !formData.email || 
        !formData.experienceType || !formData.goals || !formData.groupSize) {
      toast({
        title: "Please fill in all required fields",
        description: "All fields are required to submit your inquiry.",
        variant: "destructive",
      });
      return;
    }

    submitInquiry.mutate(formData);
  };

  const handleInputChange = (field: keyof InsertContactInquiry, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-6 py-2 bg-luxury-gold/10 rounded-full text-sm font-medium text-luxury-gold tracking-wider uppercase mb-6">
            Get Started
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="contact-title">
            Plan Your Vienna Journey
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed" data-testid="contact-subtitle">
            Begin your transformation with a bespoke Vienna experience designed specifically 
            for your organization's goals and aspirations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="premium-card">
            <CardContent className="p-10 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-8" data-testid="contact-form">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label htmlFor="organizationName" className="text-base font-semibold text-foreground">
                      Organization Name *
                    </Label>
                    <Input
                      id="organizationName"
                      type="text"
                      placeholder="Enter your organization name"
                      value={formData.organizationName}
                      onChange={(e) => handleInputChange("organizationName", e.target.value)}
                      className="w-full h-12 text-base border-2 focus:ring-2 focus:ring-primary/20 transition-all"
                      data-testid="input-organization"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson" className="text-base font-semibold text-foreground">
                      Contact Person *
                    </Label>
                    <Input
                      id="contactPerson"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.contactPerson}
                      onChange={(e) => handleInputChange("contactPerson", e.target.value)}
                      className="w-full h-12 text-base border-2 focus:ring-2 focus:ring-primary/20 transition-all"
                      data-testid="input-contact-person"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="w-full"
                      data-testid="input-email"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="experienceType" className="block text-sm font-medium mb-2">
                      Experience Type *
                    </Label>
                    <Select value={formData.experienceType} onValueChange={(value) => handleInputChange("experienceType", value)}>
                      <SelectTrigger className="w-full" data-testid="select-experience-type">
                        <SelectValue placeholder="Select experience type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Corporate Leadership Tours">Corporate Leadership Tours</SelectItem>
                        <SelectItem value="School Educational Programs">School Educational Programs</SelectItem>
                        <SelectItem value="Conference & Events">Conference & Events</SelectItem>
                        <SelectItem value="Custom Experience">Custom Experience</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="goals" className="block text-sm font-medium mb-2">
                    Tell us about your goals *
                  </Label>
                  <Textarea
                    id="goals"
                    rows={4}
                    placeholder="What do you hope to achieve with your Vienna experience?"
                    value={formData.goals}
                    onChange={(e) => handleInputChange("goals", e.target.value)}
                    className="w-full"
                    data-testid="textarea-goals"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="groupSize" className="block text-sm font-medium mb-2">
                      Group Size *
                    </Label>
                    <Input
                      id="groupSize"
                      type="number"
                      placeholder="20"
                      value={formData.groupSize || ""}
                      onChange={(e) => handleInputChange("groupSize", parseInt(e.target.value) || 0)}
                      className="w-full"
                      data-testid="input-group-size"
                      min="1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="language" className="block text-sm font-medium mb-2">
                      Preferred Language
                    </Label>
                    <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
                      <SelectTrigger className="w-full" data-testid="select-language">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Deutsch">Deutsch</SelectItem>
                        <SelectItem value="Both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitInquiry.isPending}
                  className="w-full bg-gradient-to-r from-primary via-primary to-urban text-white py-5 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-luxury hover:-translate-y-1 disabled:opacity-50 disabled:transform-none"
                  data-testid="button-submit-inquiry"
                >
                  {submitInquiry.isPending ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Creating Your Experience...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center group">
                      Begin Your Journey
                      <Send className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </button>
              </form>

              <div className="mt-10 grid lg:grid-cols-2 gap-8 pt-8 border-t border-border/50">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Vienna, Austria</div>
                    <div className="text-muted-foreground font-light">Heart of Central European Excellence</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-urban/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-urban" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">hello@inthefootstepsofgreatness.com</div>
                    <div className="text-muted-foreground font-light">Bespoke response within 24 hours</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
