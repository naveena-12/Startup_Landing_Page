import type { ReactNode } from 'react';

// Navigation types
export interface NavLink {
  name: string;
  href: string;
}

// Service types
export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
}

// Testimonial types
export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

// Stat types
export interface Stat {
  number: string;
  label: string;
}

// Feature types
export interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

// Footer link types
export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: ReactNode;
  href: string;
  label: string;
}