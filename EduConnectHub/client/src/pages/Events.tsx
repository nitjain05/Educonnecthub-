import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, MapPin, Monitor, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Event } from "@shared/schema";

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");

  const { data: events, isLoading, error } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const filteredEvents = (events || []).filter((event) => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesFormat = selectedFormat === "All" || event.format === selectedFormat;
    return matchesCategory && matchesFormat;
  });

  const categories = ["All", "Workshop", "Webinar", "Awareness Event"];
  const formats = ["All", "Online", "In-Person"];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  if (error) {
    return (
      <div className="min-h-screen py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Card className="border-destructive">
            <CardContent className="p-12 text-center">
              <p className="text-destructive font-semibold mb-2">Failed to load events</p>
              <p className="text-muted-foreground">Please try again later</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const mockEvents = [
  {
    id: "1",
    title: "Math Workshop: Algebra Fundamentals",
    description: "Join us for an interactive workshop covering key algebra concepts with hands-on practice.",
    date: "2024-12-15",
    time: "2:00 PM - 4:00 PM",
    location: "Community Center, Room 204",
    category: "Workshop",
    format: "In-Person",
  },
  {
    id: "2",
    title: "Online Coding Bootcamp for Beginners",
    description: "Learn the basics of web development with HTML, CSS, and JavaScript in this free online session.",
    date: "2024-12-18",
    time: "6:00 PM - 8:00 PM",
    location: "Zoom Meeting",
    category: "Webinar",
    format: "Online",
  },
  {
    id: "3",
    title: "Science Fair Preparation Session",
    description: "Get guidance from experienced mentors on planning and presenting your science fair project.",
    date: "2024-12-20",
    time: "3:00 PM - 5:00 PM",
    location: "Public Library, Main Hall",
    category: "Workshop",
    format: "In-Person",
  },
  {
    id: "4",
    title: "College Application Essay Writing",
    description: "Expert volunteers will help you craft compelling college application essays.",
    date: "2024-12-22",
    time: "1:00 PM - 3:00 PM",
    location: "Google Meet",
    category: "Webinar",
    format: "Online",
  },
  {
    id: "5",
    title: "Education Awareness Community Event",
    description: "Join our community gathering to learn about free education programs and meet volunteers.",
    date: "2025-01-10",
    time: "10:00 AM - 2:00 PM",
    location: "City Park Pavilion",
    category: "Awareness Event",
    format: "In-Person",
  },
  {
    id: "6",
    title: "Language Learning Meet & Greet",
    description: "Practice conversational skills in Spanish, French, or Mandarin with native speakers.",
    date: "2025-01-15",
    time: "4:00 PM - 6:00 PM",
    location: "Zoom Meeting",
    category: "Workshop",
    format: "Online",
  },
];

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-secondary/10 p-4">
              <Calendar className="h-12 w-12 text-secondary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-page-title">
            Upcoming Events
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our workshops, webinars, and community events to connect and learn
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Event Type</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer hover-elevate px-4 py-2"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Format</h3>
            <div className="flex flex-wrap gap-2">
              {formats.map((format) => (
                <Badge
                  key={format}
                  variant={selectedFormat === format ? "secondary" : "outline"}
                  className="cursor-pointer hover-elevate px-4 py-2"
                  onClick={() => setSelectedFormat(format)}
                  data-testid={`badge-format-${format.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {format}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-muted-foreground mb-6" data-testid="text-results-count">
          Showing {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
        </p>

        {/* Events List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-20 w-full mb-4" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-16 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover-elevate flex flex-col" data-testid={`card-event-${event.id}`}>
                <CardHeader>
                  {/* Date Badge */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="rounded-lg bg-primary/10 p-3 text-center min-w-[70px]">
                      <p className="text-2xl font-bold font-heading text-primary">
                        {new Date(event.date).getDate()}
                      </p>
                      <p className="text-sm font-medium text-primary">
                        {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                      </p>
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-2 mb-2">
                        <Badge variant="outline">{event.category}</Badge>
                        <Badge variant={event.format === "Online" ? "secondary" : "default"} className="gap-1">
                          {event.format === "Online" ? <Monitor className="h-3 w-3" /> : <Users className="h-3 w-3" />}
                          {event.format}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-heading" data-testid={`text-event-title-${event.id}`}>
                    {event.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  <Button
                    className="w-full rounded-full mt-4"
                    data-testid={`button-register-${event.id}`}
                  >
                    Register for Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
