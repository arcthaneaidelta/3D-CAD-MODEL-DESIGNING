export type MembershipStatus = 'approved' | 'pending' | 'suspended' | 'rejected';
export type TradeDiscountLevel = 30 | 35 | 40;
export type UserRole = 'member' | 'admin';

export interface DemoUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  company: string;
  website: string;
  businessAddress: string;
  businessPhone: string;
  classification: string;
  specializations: string[];
  credentials: string;
  primaryMarket: string;
  status: MembershipStatus;
  tradeDiscount: TradeDiscountLevel;
  role: UserRole;
  createdAt: string;
  notificationPrefs: {
    newCollections: boolean;
    resources: boolean;
    education: boolean;
    quotations: boolean;
  };
  mfaEnabled: boolean;
}

export interface Collection {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  editorialNote: string;
  heroImage: string;
  artworkCount: number;
  featured: boolean;
}

export interface Artwork {
  id: string;
  title: string;
  collectionSlug: string;
  collectionName: string;
  artistAttribution: string;
  category: 'Abstract' | 'Contemporary' | 'Nature-inspired' | 'Figurative' | 'Decorative';
  style: string;
  image: string;
  detailImage?: string;
  dimensions: string;
  medium: string;
  framingOptions: string[];
  installationNotes: string;
  description: string;
  illustrativeListPrice: number;
  introducedDate: string;
  featured?: boolean;
  exclusive?: boolean;
}

export interface EnvironmentShowcase {
  id: string;
  title: string;
  category: 'Residential' | 'Hospitality' | 'Commercial';
  location: string;
  artworkId: string;
  artworkTitle: string;
  description: string;
  image: string;
}

export interface ProjectReferenceFile {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
}

export interface ProjectCommunication {
  id: string;
  sender: string;
  role: 'Member' | 'Sheffield Advisory';
  message: string;
  timestamp: string;
}

export interface ProjectActivity {
  id: string;
  description: string;
  timestamp: string;
  type: 'artwork' | 'note' | 'quotation' | 'status' | 'file' | 'created';
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  referenceNumber: string;
  classification: 'Residential' | 'Commercial' | 'Hospitality';
  clientName: string;
  location: string;
  description: string;
  expectedCompletion: string;
  status: 'In Curation' | 'Specification Review' | 'Quotation Requested' | 'Approved';
  artworkIds: string[];
  notes: string;
  referenceFiles: ProjectReferenceFile[];
  communications: ProjectCommunication[];
  activity: ProjectActivity[];
  updatedAt: string;
}

export interface QuotationRequest {
  id: string;
  ownerId: string;
  projectId: string;
  projectName: string;
  artworkIds: string[];
  estimatedQuantity: number;
  classification: 'Residential' | 'Commercial' | 'Hospitality';
  requirements: string;
  status: 'Submitted' | 'Under Review';
  createdAt: string;
}

export type ResourceCategory =
  | 'Collection Catalogs'
  | 'Artwork Tear Sheets'
  | 'Product Specifications'
  | 'High-Resolution Artwork'
  | 'Professional Presentations'
  | 'Educational Publications'
  | 'Designers Scribe'
  | 'Installation Guides'
  | 'Commercial Resources';

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  documentType: 'PDF' | 'ZIP' | 'DECK' | 'GUIDE';
  fileSize: string;
  updatedAt: string;
  accessLevel: 'Approved Members' | 'All Trade Tiers' | 'Senior Trade';
  description: string;
  thumbnail: string;
  featured: boolean;
  sampleSummary: string;
}

export interface EducationalEvent {
  slug: string;
  title: string;
  category: 'Live Lunch & Learn' | 'Webinar' | 'Discover the World of Sheffield' | 'Fine Art Education';
  date: string;
  time: string;
  duration: string;
  format: string;
  presenter: string;
  description: string;
  objectives: string[];
  image: string;
  featured?: boolean;
}

export interface RecordedPresentation {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  thumbnail: string;
  recordedDate: string;
}

export interface ScribeArticle {
  slug: string;
  issue: string;
  title: string;
  subtitle: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  excerpt: string;
  body: string[];
  featured?: boolean;
}

export interface MembershipApplication {
  id: string;
  referenceId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  region: string;
  city: string;
  companyName: string;
  website: string;
  businessAddress: string;
  businessPhone: string;
  businessType: string;
  yearsInOperation: string;
  classification: string;
  qualifications: string;
  credentials: string;
  specializations: string[];
  primaryMarket: string;
  documentName?: string;
  status: MembershipStatus;
  submittedAt: string;
  internalNotes: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Collection' | 'Resource' | 'Membership' | 'Education' | 'Quotation';
  createdAt: string;
  read: boolean;
  link: string;
}

export interface DemoOrder {
  id: string;
  reference: string;
  date: string;
  projectName: string;
  items: { artworkTitle: string; dimensions: string; framing: string; quantity: number; tradePrice: number }[];
  total: number;
  status: 'Processing' | 'Completed' | 'Shipped';
  note: string;
}

export interface SupportTicket {
  id: string;
  category: string;
  subject: string;
  description: string;
  projectId?: string;
  contactPreference: string;
  createdAt: string;
  status: 'Received';
}
