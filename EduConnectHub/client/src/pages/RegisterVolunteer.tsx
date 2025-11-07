import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertVolunteerSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Heart, CheckCircle2, X, Loader2 } from "lucide-react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const subjectOptions = ["Math", "Science", "English", "History", "Art", "Music", "Programming", "Languages"];
const availabilityOptions = ["Weekday Mornings", "Weekday Afternoons", "Weekday Evenings", "Weekend Mornings", "Weekend Afternoons"];

export default function RegisterVolunteer() {
  const [step, setStep] = useState(1);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof insertVolunteerSchema>>({
    resolver: zodResolver(insertVolunteerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      subjects: [],
      availability: [],
      experience: "",
      motivation: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertVolunteerSchema>) => {
      return await apiRequest("POST", "/api/volunteers", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: z.infer<typeof insertVolunteerSchema>) => {
    mutation.mutate(data);
  };

  const handleSubjectToggle = (subject: string) => {
    const updated = selectedSubjects.includes(subject)
      ? selectedSubjects.filter((s) => s !== subject)
      : [...selectedSubjects, subject];
    setSelectedSubjects(updated);
    form.setValue("subjects", updated);
  };

  const handleAvailabilityToggle = (slot: string) => {
    const updated = selectedAvailability.includes(slot)
      ? selectedAvailability.filter((s) => s !== slot)
      : [...selectedAvailability, slot];
    setSelectedAvailability(updated);
    form.setValue("availability", updated);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-6">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-secondary/20 p-6">
                <CheckCircle2 className="h-16 w-16 text-secondary" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading" data-testid="text-success-title">
              Thank You for Joining!
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your volunteer registration has been received. We'll review your profile and connect you with students who can benefit from your expertise. Check your email for next steps!
            </p>
            <Button
              onClick={() => (window.location.href = "/")}
              size="lg"
              className="rounded-full"
              data-testid="button-return-home"
            >
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 md:py-16 bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-4">
              <Heart className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-page-title">
            Become a Volunteer
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Share your knowledge and make a lasting impact on students' lives
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= num ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {num}
                </div>
                {num < 3 && <div className={`w-12 h-0.5 ${step > num ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Personal Information</CardTitle>
                  <CardDescription>Tell us about yourself</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="John Doe" data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="john@example.com" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="+1 (555) 123-4567" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location (City, State)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="San Francisco, CA" data-testid="input-location" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            {/* Step 2: Teaching Preferences */}
            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Teaching Preferences</CardTitle>
                  <CardDescription>What subjects can you teach and when are you available?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="subjects"
                    render={() => (
                      <FormItem>
                        <FormLabel>Subjects You Can Teach</FormLabel>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {subjectOptions.map((subject) => (
                            <Badge
                              key={subject}
                              variant={selectedSubjects.includes(subject) ? "default" : "outline"}
                              className="cursor-pointer hover-elevate px-4 py-2"
                              onClick={() => handleSubjectToggle(subject)}
                              data-testid={`badge-subject-${subject.toLowerCase()}`}
                            >
                              {subject}
                              {selectedSubjects.includes(subject) && <X className="h-3 w-3 ml-2" />}
                            </Badge>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="availability"
                    render={() => (
                      <FormItem>
                        <FormLabel>Availability</FormLabel>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {availabilityOptions.map((slot) => (
                            <Badge
                              key={slot}
                              variant={selectedAvailability.includes(slot) ? "secondary" : "outline"}
                              className="cursor-pointer hover-elevate px-4 py-2"
                              onClick={() => handleAvailabilityToggle(slot)}
                              data-testid={`badge-availability-${slot.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {slot}
                              {selectedAvailability.includes(slot) && <X className="h-3 w-3 ml-2" />}
                            </Badge>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            {/* Step 3: Experience & Motivation */}
            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Tell Us More</CardTitle>
                  <CardDescription>Share your experience and motivation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Teaching or Related Experience</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Describe your teaching background, professional experience, or relevant skills..."
                            className="min-h-32 resize-none"
                            data-testid="input-experience"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="motivation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Why Do You Want to Volunteer?</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Share what motivates you to help students learn..."
                            className="min-h-32 resize-none"
                            data-testid="input-motivation"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  data-testid="button-back"
                >
                  Back
                </Button>
              )}
              <div className={step === 1 ? "ml-auto" : ""}>
                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    data-testid="button-next"
                  >
                    Next Step
                  </Button>
                ) : (
                  <Button type="submit" disabled={mutation.isPending} data-testid="button-submit">
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Registration"
                    )}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
