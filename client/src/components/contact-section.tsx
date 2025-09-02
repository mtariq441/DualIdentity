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
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl font-bold mb-4" data-testid="contact-title">
            Plan Your Experience
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="contact-subtitle">
            Let's create a transformative Vienna journey tailored to your goals
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="border border-border shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="organizationName" className="block text-sm font-medium mb-2">
                      Organization Name *
                    </Label>
                    <Input
                      id="organizationName"
                      type="text"
                      placeholder="Your organization"
                      value={formData.organizationName}
                      onChange={(e) => handleInputChange("organizationName", e.target.value)}
                      className="w-full"
                      data-testid="input-organization"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactPerson" className="block text-sm font-medium mb-2">
                      Contact Person *
                    </Label>
                    <Input
                      id="contactPerson"
                      type="text"
                      placeholder="Your name"
                      value={formData.contactPerson}
                      onChange={(e) => handleInputChange("contactPerson", e.target.value)}
                      className="w-full"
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

                <Button
                  type="submit"
                  disabled={submitInquiry.isPending}
                  className="w-full bg-gradient-to-r from-primary to-urban text-white py-4 h-auto text-lg font-semibold hover:scale-105 transition-all duration-300"
                  data-testid="button-submit-inquiry"
                >
                  {submitInquiry.isPending ? "Submitting..." : "Submit Inquiry"}
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>

              <div className="mt-8 grid md:grid-cols-2 gap-6 pt-6 border-t border-border">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <div className="font-medium">Vienna, Austria</div>
                    <div className="text-sm text-muted-foreground">Central European Excellence</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-urban flex-shrink-0" />
                  <div>
                    <div className="font-medium">hello@viennagreatness.com</div>
                    <div className="text-sm text-muted-foreground">Response within 24 hours</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
