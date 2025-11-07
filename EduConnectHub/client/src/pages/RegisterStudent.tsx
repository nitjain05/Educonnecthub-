import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertStudentSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, CheckCircle2, X, Loader2 } from "lucide-react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const subjectOptions = ["Math", "Science", "English", "History", "Art", "Music", "Programming", "Languages"];
const scheduleOptions = ["Weekday Mornings", "Weekday Afternoons", "Weekday Evenings", "Weekend Mornings", "Weekend Afternoons"];

export default function RegisterStudent() {
  const [step, setStep] = useState(1);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedSchedule, setSelectedSchedule] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof insertStudentSchema>>({
    resolver: zodResolver(insertStudentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      grade: "",
      subjects: [],
      learningGoals: "",
      preferredSchedule: [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertStudentSchema>) => {
      return await apiRequest("POST", "/api/students", data);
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

  const onSubmit = async (data: z.infer<typeof insertStudentSchema>) => {
    mutation.mutate(data);
  };

  const handleSubjectToggle = (subject: string) => {
    const updated = selectedSubjects.includes(subject)
      ? selectedSubjects.filter((s) => s !== subject)
      : [...selectedSubjects, subject];
    setSelectedSubjects(updated);
    form.setValue("subjects", updated);
  };

  const handleScheduleToggle = (slot: string) => {
    const updated = selectedSchedule.includes(slot)
      ? selectedSchedule.filter((s) => s !== slot)
      : [...selectedSchedule, slot];
    setSelectedSchedule(updated);
    form.setValue("preferredSchedule", updated);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-6">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-primary/20 p-6">
                <CheckCircle2 className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading" data-testid="text-success-title">
              Welcome to EduConnect!
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your registration has been received. We're excited to match you with volunteers who can help you achieve your learning goals. Check your email for next steps!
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
              <GraduationCap className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-page-title">
            Find Learning Support
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with volunteers and access resources to achieve your educational goals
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
                          <Input {...field} placeholder="Jane Smith" data-testid="input-name" />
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
                            <Input {...field} type="email" placeholder="jane@example.com" data-testid="input-email" />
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
                            <Input {...field} placeholder="+1 (555) 987-6543" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <FormField
                      control={form.control}
                      name="grade"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Grade Level</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., 9th Grade, College Freshman" data-testid="input-grade" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Learning Preferences */}
            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Learning Preferences</CardTitle>
                  <CardDescription>What subjects do you need help with and when are you available?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="subjects"
                    render={() => (
                      <FormItem>
                        <FormLabel>Subjects You Need Help With</FormLabel>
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
                    name="preferredSchedule"
                    render={() => (
                      <FormItem>
                        <FormLabel>Preferred Schedule</FormLabel>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {scheduleOptions.map((slot) => (
                            <Badge
                              key={slot}
                              variant={selectedSchedule.includes(slot) ? "secondary" : "outline"}
                              className="cursor-pointer hover-elevate px-4 py-2"
                              onClick={() => handleScheduleToggle(slot)}
                              data-testid={`badge-schedule-${slot.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {slot}
                              {selectedSchedule.includes(slot) && <X className="h-3 w-3 ml-2" />}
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

            {/* Step 3: Learning Goals */}
            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Your Learning Goals</CardTitle>
                  <CardDescription>Share what you hope to achieve</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="learningGoals"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What Are Your Learning Goals?</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Describe what you want to learn, any specific challenges you're facing, or goals you want to achieve..."
                            className="min-h-40 resize-none"
                            data-testid="input-learning-goals"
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
