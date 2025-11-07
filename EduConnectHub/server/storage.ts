import {
  type Volunteer,
  type InsertVolunteer,
  type Student,
  type InsertStudent,
  type Resource,
  type InsertResource,
  type Event,
  type InsertEvent,
  type Testimonial,
  type InsertTestimonial,
  type ContactSubmission,
  type InsertContactSubmission,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Volunteers
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getAllVolunteers(): Promise<Volunteer[]>;

  // Students
  createStudent(student: InsertStudent): Promise<Student>;
  getAllStudents(): Promise<Student[]>;

  // Resources
  createResource(resource: InsertResource): Promise<Resource>;
  getAllResources(): Promise<Resource[]>;

  // Events
  createEvent(event: InsertEvent): Promise<Event>;
  getAllEvents(): Promise<Event[]>;

  // Testimonials
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  getAllTestimonials(): Promise<Testimonial[]>;

  // Contact Submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private volunteers: Map<string, Volunteer>;
  private students: Map<string, Student>;
  private resources: Map<string, Resource>;
  private events: Map<string, Event>;
  private testimonials: Map<string, Testimonial>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.volunteers = new Map();
    this.students = new Map();
    this.resources = new Map();
    this.events = new Map();
    this.testimonials = new Map();
    this.contactSubmissions = new Map();

    // Seed initial data
    this.seedData();
  }

  private seedData() {
    // Seed Resources
    const sampleResources: InsertResource[] = [
      {
        title: "Khan Academy - Complete Math Course",
        description: "Free comprehensive math courses from elementary to advanced calculus and statistics",
        category: "Math",
        level: "All Levels",
        type: "Video Course",
        url: "https://www.khanacademy.org/math",
      },
      {
        title: "Coursera - Introduction to Python",
        description: "Learn programming basics with Python through interactive exercises and projects",
        category: "Programming",
        level: "Beginner",
        type: "Interactive",
        url: "https://www.coursera.org",
      },
      {
        title: "MIT OpenCourseWare - Physics",
        description: "Free physics lectures and materials from MIT professors",
        category: "Science",
        level: "Advanced",
        type: "Video Course",
        url: "https://ocw.mit.edu",
      },
      {
        title: "Duolingo - Language Learning",
        description: "Interactive language courses in Spanish, French, German, and more",
        category: "Languages",
        level: "All Levels",
        type: "Interactive",
        url: "https://www.duolingo.com",
      },
      {
        title: "Crash Course - World History",
        description: "Engaging video series covering major events and themes in world history",
        category: "History",
        level: "Intermediate",
        type: "Video Course",
        url: "https://www.youtube.com/crashcourse",
      },
      {
        title: "FreeCodeCamp - Web Development",
        description: "Complete web development curriculum with hands-on projects",
        category: "Programming",
        level: "All Levels",
        type: "Interactive",
        url: "https://www.freecodecamp.org",
      },
      {
        title: "Oxford English Dictionary Resources",
        description: "Comprehensive English language learning materials and vocabulary building",
        category: "English",
        level: "Intermediate",
        type: "PDF",
        url: "https://www.oed.com",
      },
      {
        title: "Art History 101 - Visual Guide",
        description: "Explore art movements, famous artists, and iconic works throughout history",
        category: "Art",
        level: "Beginner",
        type: "PDF",
        url: "#",
      },
    ];

    sampleResources.forEach((resource) => {
      const id = randomUUID();
      this.resources.set(id, { ...resource, id, createdAt: new Date() });
    });

    // Seed Events
    const sampleEvents: InsertEvent[] = [
      {
        title: "Math Workshop: Algebra Fundamentals",
        description: "Join us for an interactive workshop covering key algebra concepts with hands-on practice.",
        date: "2024-12-15",
        time: "2:00 PM - 4:00 PM",
        location: "Community Center, Room 204",
        category: "Workshop",
        format: "In-Person",
      },
      {
        title: "Online Coding Bootcamp for Beginners",
        description: "Learn the basics of web development with HTML, CSS, and JavaScript in this free online session.",
        date: "2024-12-18",
        time: "6:00 PM - 8:00 PM",
        location: "Zoom Meeting",
        category: "Webinar",
        format: "Online",
      },
      {
        title: "Science Fair Preparation Session",
        description: "Get guidance from experienced mentors on planning and presenting your science fair project.",
        date: "2024-12-20",
        time: "3:00 PM - 5:00 PM",
        location: "Public Library, Main Hall",
        category: "Workshop",
        format: "In-Person",
      },
      {
        title: "College Application Essay Writing",
        description: "Expert volunteers will help you craft compelling college application essays.",
        date: "2024-12-22",
        time: "1:00 PM - 3:00 PM",
        location: "Google Meet",
        category: "Webinar",
        format: "Online",
      },
      {
        title: "Education Awareness Community Event",
        description: "Join our community gathering to learn about free education programs and meet volunteers.",
        date: "2025-01-10",
        time: "10:00 AM - 2:00 PM",
        location: "City Park Pavilion",
        category: "Awareness Event",
        format: "In-Person",
      },
      {
        title: "Language Learning Meet & Greet",
        description: "Practice conversational skills in Spanish, French, or Mandarin with native speakers.",
        date: "2025-01-15",
        time: "4:00 PM - 6:00 PM",
        location: "Zoom Meeting",
        category: "Workshop",
        format: "Online",
      },
    ];

    sampleEvents.forEach((event) => {
      const id = randomUUID();
      this.events.set(id, { ...event, id, createdAt: new Date() });
    });

    // Seed Testimonials
    const sampleTestimonials: InsertTestimonial[] = [
      {
        name: "Sarah Martinez",
        role: "Student",
        photo: "",
        story: "EduConnect connected me with an amazing math tutor who helped me improve my grades from a C to an A. The support I received was life-changing, and now I'm confident tackling advanced algebra. I'm so grateful for this platform!",
        impact: "Improved grade from C to A in Math",
      },
      {
        name: "Michael Chen",
        role: "Volunteer",
        photo: "",
        story: "Volunteering with EduConnect has been incredibly rewarding. I've mentored 8 students in computer science, and seeing their excitement when they complete their first coding project makes every session worthwhile. This platform makes it easy to give back.",
        impact: "Mentored 8 students in programming",
      },
      {
        name: "Emily Johnson",
        role: "Student",
        photo: "",
        story: "As a first-generation college student, I didn't know where to start with applications. My EduConnect mentor guided me through essays, applications, and even scholarship opportunities. I got accepted to my dream school!",
        impact: "Accepted to dream university with scholarship",
      },
      {
        name: "David Rodriguez",
        role: "Volunteer",
        photo: "",
        story: "I'm a retired teacher and EduConnect gave me the perfect opportunity to continue making a difference. The platform's matching system connected me with students who genuinely wanted to learn Spanish, and we've built wonderful relationships.",
        impact: "Teaching Spanish to 12+ students",
      },
      {
        name: "Aisha Patel",
        role: "Student",
        photo: "",
        story: "The science resources available through EduConnect helped me prepare for my science fair project. With my volunteer mentor's guidance, I won first place at the regional competition! This platform opened doors I didn't know existed.",
        impact: "Won 1st place at regional science fair",
      },
      {
        name: "James Wilson",
        role: "Volunteer",
        photo: "",
        story: "Being part of EduConnect reminds me why I became an educator. The joy of helping a struggling student finally understand a difficult concept is priceless. This platform makes it so easy to connect with students who truly need help.",
        impact: "Helped 15+ students improve in History",
      },
    ];

    sampleTestimonials.forEach((testimonial) => {
      const id = randomUUID();
      this.testimonials.set(id, { ...testimonial, id, createdAt: new Date() });
    });
  }

  // Volunteers
  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const id = randomUUID();
    const volunteer: Volunteer = { ...insertVolunteer, id, createdAt: new Date() };
    this.volunteers.set(id, volunteer);
    return volunteer;
  }

  async getAllVolunteers(): Promise<Volunteer[]> {
    return Array.from(this.volunteers.values());
  }

  // Students
  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = { ...insertStudent, id, createdAt: new Date() };
    this.students.set(id, student);
    return student;
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  // Resources
  async createResource(insertResource: InsertResource): Promise<Resource> {
    const id = randomUUID();
    const resource: Resource = { ...insertResource, id, createdAt: new Date() };
    this.resources.set(id, resource);
    return resource;
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  // Events
  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = { ...insertEvent, id, createdAt: new Date() };
    this.events.set(id, event);
    return event;
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  // Testimonials
  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id, createdAt: new Date() };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async getAllTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  // Contact Submissions
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = { ...insertSubmission, id, createdAt: new Date() };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
