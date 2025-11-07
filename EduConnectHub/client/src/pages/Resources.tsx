import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Search, Filter, ExternalLink, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Resource } from "@shared/schema";

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");

  const { data: resources, isLoading, error } = useQuery<Resource[]>({
    queryKey: ["/api/resources"],
  });

  const filteredResources = (resources || []).filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || resource.category === selectedCategory;
    const matchesLevel = selectedLevel === "All Levels" || resource.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const categories = ["All", "Math", "Science", "English", "History", "Art", "Programming", "Languages"];
  const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

  if (error) {
    return (
      <div className="min-h-screen py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Card className="border-destructive">
            <CardContent className="p-12 text-center">
              <p className="text-destructive font-semibold mb-2">Failed to load resources</p>
              <p className="text-muted-foreground">Please try again later</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const mockResources = [
  {
    id: "1",
    title: "Khan Academy - Complete Math Course",
    description: "Free comprehensive math courses from elementary to advanced calculus and statistics",
    category: "Math",
    level: "All Levels",
    type: "Video Course",
    url: "https://www.khanacademy.org/math",
  },
  {
    id: "2",
    title: "Coursera - Introduction to Python",
    description: "Learn programming basics with Python through interactive exercises and projects",
    category: "Programming",
    level: "Beginner",
    type: "Interactive",
    url: "https://www.coursera.org",
  },
  {
    id: "3",
    title: "MIT OpenCourseWare - Physics",
    description: "Free physics lectures and materials from MIT professors",
    category: "Science",
    level: "Advanced",
    type: "Video Course",
    url: "https://ocw.mit.edu",
  },
  {
    id: "4",
    title: "Duolingo - Language Learning",
    description: "Interactive language courses in Spanish, French, German, and more",
    category: "Languages",
    level: "All Levels",
    type: "Interactive",
    url: "https://www.duolingo.com",
  },
  {
    id: "5",
    title: "Crash Course - World History",
    description: "Engaging video series covering major events and themes in world history",
    category: "History",
    level: "Intermediate",
    type: "Video Course",
    url: "https://www.youtube.com/crashcourse",
  },
  {
    id: "6",
    title: "FreeCodeCamp - Web Development",
    description: "Complete web development curriculum with hands-on projects",
    category: "Programming",
    level: "All Levels",
    type: "Interactive",
    url: "https://www.freecodecamp.org",
  },
  {
    id: "7",
    title: "Oxford English Dictionary Resources",
    description: "Comprehensive English language learning materials and vocabulary building",
    category: "English",
    level: "Intermediate",
    type: "PDF",
    url: "https://www.oed.com",
  },
  {
    id: "8",
    title: "Art History 101 - Visual Guide",
    description: "Explore art movements, famous artists, and iconic works throughout history",
    category: "Art",
    level: "Beginner",
    type: "PDF",
    url: "#",
  },
];

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-4">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4" data-testid="text-page-title">
            Learning Resources
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Access our curated library of free educational materials and courses
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search resources by title or description..."
                className="pl-12 h-12 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="mb-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Category</h3>
            </div>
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
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Level</h3>
            <div className="flex flex-wrap gap-2">
              {levels.map((level) => (
                <Badge
                  key={level}
                  variant={selectedLevel === level ? "secondary" : "outline"}
                  className="cursor-pointer hover-elevate px-4 py-2"
                  onClick={() => setSelectedLevel(level)}
                  data-testid={`badge-level-${level.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {level}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-muted-foreground mb-6" data-testid="text-results-count">
          Showing {filteredResources.length} {filteredResources.length === 1 ? "resource" : "resources"}
        </p>

        {/* Resource Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-20 mb-2" />
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-16 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredResources.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No resources found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="hover-elevate flex flex-col" data-testid={`card-resource-${resource.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="outline">{resource.category}</Badge>
                    <Badge variant="secondary" className="text-xs">{resource.level}</Badge>
                  </div>
                  <CardTitle className="text-lg font-heading line-clamp-2" data-testid={`text-resource-title-${resource.id}`}>
                    {resource.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">{resource.type}</Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-2"
                      onClick={() => window.open(resource.url, "_blank")}
                      data-testid={`button-access-${resource.id}`}
                    >
                      Access
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
