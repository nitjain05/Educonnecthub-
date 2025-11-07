import { Link } from "wouter";
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-heading">EduConnect</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Connecting volunteers with students to promote free education programs and equal learning opportunities for all.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="button-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-heading">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/" data-testid="link-footer-home">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Home</span>
              </Link>
              <Link href="/resources" data-testid="link-footer-resources">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Resources</span>
              </Link>
              <Link href="/events" data-testid="link-footer-events">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Events</span>
              </Link>
              <Link href="/testimonials" data-testid="link-footer-testimonials">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Testimonials</span>
              </Link>
              <Link href="/contact" data-testid="link-footer-contact">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Contact</span>
              </Link>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-heading">Stay Updated</h3>
            <p className="text-muted-foreground text-sm">
              Subscribe to our newsletter for updates on new resources and events.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button variant="default" data-testid="button-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EduConnect. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
