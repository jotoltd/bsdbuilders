export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  features: string[];
  estDuration: string;
}

export interface Project {
  id: string;
  title: string;
  category: "extension" | "loft" | "refurbishment" | "brickwork" | "landscaping";
  categoryLabel: string;
  description: string;
  location: string;
  completionYear: string;
  image: string;
  details: {
    duration: string;
    materials: string[];
    scope: string[];
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  stars: number;
  text: string;
  date: string;
  projectType: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "planning" | "cost" | "process" | "warranty";
}

export interface QuoteRequest {
  serviceId: string;
  name: string;
  email: string;
  phone: string;
  postcode: string;
  dimensions?: string;
  budget?: string;
  description: string;
  preferredSurveyDate: string;
  preferredSurveyTime: "morning" | "afternoon";
}
