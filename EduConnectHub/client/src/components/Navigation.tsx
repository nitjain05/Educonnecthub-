import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/resources", label: "Resources" },
    { path: "/events", label: "Events" },
    { path: "/testimonials", label: "Testimonials" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3 cursor-pointer">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl md:text-2xl font-bold font-heading">EduConnect</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} data-testid={`link-${link.label.toLowerCase()}`}>
                <span
                  className={`text-base font-medium transition-colors cursor-pointer ${
                    location === link.path
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Link href="/register/volunteer" data-testid="button-join-volunteer">
              <Button variant="default" className="rounded-full">
                Join as Volunteer
              </Button>
            </Link>
            <Link href="/register/student" data-testid="button-find-support">
              <Button variant="secondary" className="rounded-full">
                Find Learning Support
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                <div
                  className={`block py-2 text-base font-medium ${
                    location === link.path ? "text-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <Link href="/register/volunteer" data-testid="button-mobile-join-volunteer">
                <Button variant="default" className="w-full rounded-full" onClick={() => setMobileMenuOpen(false)}>
                  Join as Volunteer
                </Button>
              </Link>
              <Link href="/register/student" data-testid="button-mobile-find-support">
                <Button variant="secondary" className="w-full rounded-full" onClick={() => setMobileMenuOpen(false)}>
                  Find Learning Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
