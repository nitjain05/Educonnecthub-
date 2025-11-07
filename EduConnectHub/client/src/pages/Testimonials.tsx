import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Quote, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Testimonial } from "@shared/schema";

export default function Testimonials() {
  const { data: testimonials, isLoading, error } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  if (error) {
    return (
      <div className="min-h-screen py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Card className="border-destructive">
            <CardContent className="p-12 text-center">
              <p className="text-destructive font-semibold mb-2">Failed to load testimonials</p>
              <p className="text-muted-foreground">Please try again later</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const mockTestimonials = [
  {
    id: "1",
    name: "Sarah Martinez",
    role: "Student",
    photo: "",
    story: "EduConnect connected me with an amazing math tutor who helped me improve my grades from a C to an A. The support I received was life-changing, and now I'm confident tackling advanced algebra. I'm so grateful for this platform!",
    impact: "Improved grade from C to A in Math",
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Volunteer",
    photo: "",
    story: "Volunteering with EduConnect has been incredibly rewarding. I've mentored 8 students in computer science, and seeing their excitement when they complete their first coding project makes every session worthwhile. This platform makes it easy to give back.",
    impact: "Mentored 8 students in programming",
  },
  {
    id: "3",
    name: "Emily Johnson",
    role: "Student",
    photo: "",
    story: "As a first-generation college student, I didn't know where to start with applications. My EduConnect mentor guided me through essays, applications, and even scholarship opportunities. I got accepted to my dream school!",
    impact: "Accepted to dream university with scholarship",
  },
  {
    id: "4",
    name: "David Rodriguez",
    role: "Volunteer",
    photo: "",
    story: "I'm a retired teacher and EduConnect gave me the perfect opportunity to continue making a difference. The platform's matching system connected me with students who genuinely wanted to learn Spanish, and we've built wonderful relationships.",
    impact: "Teaching Spanish to 12+ students",
  },
  {
    id: "5",
    name: "Aisha Patel",
    role: "Student",
    photo: "",
    story: "The science resources available through EduConnect helped me prepare for my science fair project. With my volunteer mentor's guidance, I won first place at the regional competition! This platform opened doors I didn't know existed.",
    impact: "Won 1st place at regional science fair",
  },
  {
    id: "6",
    name: "James Wilson",
    role: "Volunteer",
    photo: "",
    story: "Being part of EduConnect reminds me why I became an educator. The joy of helping a struggling student finally understand a difficult concept is priceless. This platform makes it so easy to connect with students who truly need help.",
    impact: "Helped 15+ students improve in History",
  },
];

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-accent/20 p-4">
              <Star className="h-12 w-12 text-accent" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-page-title">
            Success Stories
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from our community members about their experiences with EduConnect
          </p>
        </div>

        {/* Testimonials Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-8 space-y-6">
                  <Skeleton className="h-10 w-10" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-6 w-40" />
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-14 w-14 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(testimonials || mockTestimonials).map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="hover-elevate"
              data-testid={`card-testimonial-${testimonial.id}`}
            >
              <CardContent className="p-8 space-y-6">
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary/20" />

                {/* Story */}
                <p className="text-base md:text-lg leading-relaxed text-foreground" data-testid={`text-story-${testimonial.id}`}>
                  "{testimonial.story}"
                </p>

                {/* Impact Badge */}
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {testimonial.impact}
                </Badge>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={testimonial.photo} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {getInitials(testimonial.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold font-heading text-lg" data-testid={`text-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4">
                Want to Share Your Story?
              </h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                We'd love to hear about your EduConnect experience! Your story could inspire others to join our community.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold bg-primary text-primary-foreground hover-elevate active-elevate-2"
                data-testid="button-share-story"
              >
                Share Your Story
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
