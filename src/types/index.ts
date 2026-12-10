export type Language = 'en' | 'de' | 'hu';

export type Country = 'Germany' | 'Austria' | 'Switzerland' | 'Netherlands';

export type JobCategory =
  | 'Manufacturing'
  | 'Logistics'
  | 'Construction'
  | 'Hospitality'
  | 'Healthcare'
  | 'Cleaning'
  | 'Transportation'
  | 'Agriculture';

export type ContractType =
  | 'Full-time'
  | 'Part-time'
  | 'Temporary'
  | 'Permanent'
  | 'Seasonal';

export type JobStatus =
  | 'Draft'
  | 'Pending Payment'
  | 'Pending Review'
  | 'Published'
  | 'Rejected'
  | 'Expired';

export type VerificationStatus = 'Pending Review' | 'Verified' | 'Rejected';

export type ApplicationStatus = 'New' | 'Reviewed' | 'Shortlisted' | 'Rejected';

export interface Job {
  id: string;
  slug: string;
  title: string;
  employerId: string;
  companyName: string;
  companyInitials: string;
  verified: boolean;
  country: Country;
  city: string;
  workLocation: string;
  category: JobCategory;
  contractType: ContractType;
  salaryMin: number;
  salaryMax: number;
  currency: 'EUR' | 'CHF';
  salaryFrequency: 'month' | 'hour';
  workSchedule: string;
  shifts: string;
  accommodationAvailable: boolean;
  accommodationDetails: string;
  languageRequirements: string;
  postedDate: string;
  applicationDeadline: string;
  status: JobStatus;
  packageId?: string;
  rejectionReason?: string;
  shortDescription: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  workingConditions: string;
  applicationInfo: string;
  featured?: boolean;
}

export interface EmployerDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  category: 'registration' | 'vat' | 'business' | 'other';
  uploadedAt: string;
}

export interface Employer {
  id: string;
  legalName: string;
  initials: string;
  registrationNumber: string;
  vatNumber: string;
  country: Country;
  address: string;
  postalCode: string;
  city: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  businessType: string;
  verificationStatus: VerificationStatus;
  submittedDate: string;
  rejectionReason?: string;
  documents: EmployerDocument[];
}

export interface CandidateAnswers {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  nationality: string;
  birthYear: string;
  startAvailability: 'immediately' | 'two_weeks' | 'one_month' | 'flexible';
  preferredSchedule: 'day_shift' | 'night_shift' | 'rotating_shifts' | 'flexible';
  employmentType: 'full_time' | 'part_time' | 'both';
  preferredCountry: Country | 'any';
  ownTransport: 'yes_car' | 'yes_license' | 'no';
  hasExperience: 'yes' | 'no';
  yearsExperience: '0' | '1_2' | '3_5' | '5_plus';
  previousRole: string;
  relevantQualification: 'yes' | 'no' | 'in_progress';
  germanLevel: 'none' | 'basic' | 'intermediate' | 'fluent';
  englishLevel: 'none' | 'basic' | 'intermediate' | 'fluent';
  willingShiftWork: 'yes' | 'no';
  needsAccommodation: 'yes' | 'no';
  longTermAbroad: 'yes' | 'no' | 'unsure';
}

export interface Application {
  id: string;
  referenceNumber: string;
  jobId: string;
  jobTitle: string;
  employerId: string;
  companyName: string;
  country: Country;
  submittedDate: string;
  status: ApplicationStatus;
  answers: CandidateAnswers;
}

export interface Package {
  id: string;
  name: string;
  priceEur: number;
  listingsCount: number;
  durationDays: number;
  placement: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface Transaction {
  id: string;
  reference: string;
  employerId: string;
  companyName: string;
  packageId: string;
  packageName: string;
  jobId?: string;
  jobTitle?: string;
  subtotalEur: number;
  vatRate: number;
  vatAmountEur: number;
  totalEur: number;
  vatTreatment: string;
  date: string;
  status: 'Completed';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'employer' | 'job' | 'payment' | 'application';
  targetRoute: string;
  createdAt: string;
  read: boolean;
}

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  consented: boolean;
}
