import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Mountain } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const NavLinks = () => (
    <>
      <button
        onClick={() => scrollToSection("experiences")}
        className="text-muted-foreground hover:text-foreground transition-colors"
        data-testid="nav-experiences"
      >
        Experiences
      </button>
      <button
        onClick={() => scrollToSection("companies")}
        className="text-muted-foreground hover:text-foreground transition-colors"
        data-testid="nav-companies"
      >
        For Companies
      </button>
      <button
        onClick={() => scrollToSection("schools")}
        className="text-muted-foreground hover:text-foreground transition-colors"
        data-testid="nav-schools"
      >
        For Schools
      </button>
      <button
        onClick={() => scrollToSection("about")}
        className="text-muted-foreground hover:text-foreground transition-colors"
        data-testid="nav-about"
      >
        About
      </button>
    </>
  );

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <Mountain className="text-primary h-8 w-8" data-testid="logo-icon" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg gradient-text leading-tight" data-testid="logo-text">
                In the Footsteps
              </span>
              <span className="font-serif font-bold text-lg gradient-text leading-tight -mt-1">
                of Greatness
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-plan-experience"
            >
              Plan Experience
            </Button>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col space-y-4 mt-8">
                <NavLinks />
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                  data-testid="button-mobile-plan-experience"
                >
                  Plan Experience
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
