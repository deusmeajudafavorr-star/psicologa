export interface Specialty {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  details: string[];
  recommendedFor: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  modality: 'Atendimento Online' | 'Atendimento Presencial';
  timeInTherapy: string;
  quote: string;
  tags: string[];
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Step {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  modality: 'online' | 'presencial';
  preferredTime: 'manha' | 'tarde' | 'noite';
  specialtyOfInterest: string;
  message: string;
}
