import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, TrendingUp, Heart, Award, Globe } from "lucide-react";
import heroImage from "@assets/generated_images/Diverse_learning_community_collaboration_56e46aa5.png";

export default function Home() {
  const stats = [
    { number: "5,000+", label: "Students Helped", icon: Users },
    { number: "1,200+", label: "Active Volunteers", icon: Heart },
    { number: "3,500+", label: "Learning Resources", icon: BookOpen },
    { number: "150+", label: "Success Stories", icon: Award },
  ];

  const steps = [
    {
      number: "01",
      icon: Users,
      title: "Register & Share Your Profile",
      description: "Sign up as a volunteer or student and tell us about your skills, goals, and availability.",
    },
    {
      number: "02",
      icon: Globe,
      title: "Get Matched with Partners",
      description: "Our platform connects volunteers with students based on subjects, location, and learning needs.",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Start Learning & Growing",
      description: "Access free resources, attend events, and build meaningful educational connections.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex items-center justify-center overflow-hidden">
        {/* Hero Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Diverse students and volunteers learning together"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight" data-testid="text-hero-title">
            Empowering Education,<br />One Connection at a Time
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed text-white/90" data-testid="text-hero-subtitle">
            Join our community to connect volunteers with students, access free learning resources, and promote educational equality for all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register/volunteer" data-testid="button-hero-volunteer">
              <Button size="lg" variant="default" className="rounded-full px-10 py-6 text-lg font-semibold">
                Join as Volunteer
              </Button>
            </Link>
            <Link href="/register/student" data-testid="button-hero-student">
              <Button size="lg" variant="outline" className="rounded-full px-10 py-6 text-lg font-semibold bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20">
                Find Learning Support
              </Button>
            </Link>
          </div>

          {/* Floating Impact Stats */}
          <div className="mt-12 grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-4 text-center">
                <p className="text-3xl md:text-4xl font-bold font-heading text-white" data-testid="text-stat-students">5,000+</p>
                <p className="text-sm md:text-base text-white/80">Students Helped</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-4 text-center">
                <p className="text-3xl md:text-4xl font-bold font-heading text-white" data-testid="text-stat-volunteers">1,200+</p>
                <p className="text-sm md:text-base text-white/80">Active Volunteers</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6" data-testid="text-mission-title">
            Our Mission
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            At EduConnect, we believe education is a fundamental right. We're dedicated to breaking down barriers by connecting passionate volunteers with students who need support, providing access to quality learning resources, and creating a community where everyone can thrive.
          </p>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-12" data-testid="text-impact-title">
            Making Real Impact
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 md:p-8 text-center space-y-3">
                  <stat.icon className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto" />
                  <p className="text-4xl md:text-5xl font-bold font-heading text-primary" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    {stat.number}
                  </p>
                  <p className="text-base md:text-lg font-medium text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-how-it-works-title">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Getting started with EduConnect is simple and takes just a few minutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full hover-elevate">
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="text-6xl font-bold font-heading text-primary/20">{step.number}</div>
                      <step.icon className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading" data-testid={`text-step-${index + 1}-title`}>
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {/* Connector Arrow (Desktop Only) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-primary/30">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6" data-testid="text-cta-title">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Whether you want to share your knowledge or find learning support, EduConnect is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register/volunteer" data-testid="button-cta-volunteer">
              <Button size="lg" variant="outline" className="rounded-full px-10 py-6 text-lg font-semibold bg-white text-primary border-white hover:bg-white/90">
                Become a Volunteer
              </Button>
            </Link>
            <Link href="/resources" data-testid="button-cta-resources">
              <Button size="lg" variant="outline" className="rounded-full px-10 py-6 text-lg font-semibold border-white text-white hover:bg-white/10">
                Explore Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
