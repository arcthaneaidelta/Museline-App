export type UserRole = 'guest' | 'customer' | 'admin';

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  defaultPropertyId: string;
  createdAt: string;
  status: 'active' | 'inactive';
  notes?: string;
}

export interface Property {
  id: string;
  customerId: string;
  nickname: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  propertyType: 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family' | 'Commercial';
  accessInstructions?: string;
  isDefault: boolean;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  startingPrice: number;
  estimatedDuration: string;
  image: string;
  featured: boolean;
  isActive: boolean;
  includes: string[];
  expectations: string[];
  faqs: ServiceFAQ[];
}

export interface Technician {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  phone: string;
  email: string;
  skills: string[];
  availability: 'Available' | 'Busy' | 'Off Duty';
  activeJobCount: number;
  rating: number;
  completedJobs: number;
}

export type BookingStatus = 
  | 'Submitted' 
  | 'Under Review' 
  | 'Confirmed' 
  | 'Technician Assigned' 
  | 'In Progress' 
  | 'Completed' 
  | 'Cancelled';

export interface Booking {
  id: string;
  customerId: string;
  serviceId: string;
  propertyId: string;
  description: string;
  additionalNotes?: string;
  photos: string[];
  scheduledDate: string;
  timeSlot: string;
  startingPrice: number;
  status: BookingStatus;
  assignedTechnicianId?: string;
  paymentPreference: 'pay_after' | 'online_demo';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  workOrderId?: string;
  createdAt: string;
}

export type WorkOrderPriority = 'Low' | 'Normal' | 'High' | 'Urgent';
export type WorkOrderStatus = 'New' | 'Assigned' | 'Scheduled' | 'In Progress' | 'Completed' | 'On Hold';

export interface WorkOrder {
  id: string;
  bookingId?: string;
  customerId: string;
  propertyId: string;
  serviceId: string;
  workDescription: string;
  assignedTechnicianId?: string;
  scheduledDate: string;
  scheduledTimeSlot: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  internalNotes: string;
  createdAt: string;
}

export type EstimateStatus = 'New' | 'Under Review' | 'Estimate Prepared' | 'Sent' | 'Accepted' | 'Declined';

export interface PreparedEstimate {
  labor: number;
  materials: number;
  additionalCosts: number;
  discount: number;
  total: number;
  estimatedCompletionTime: string;
  notes: string;
  preparedAt: string;
}

export interface EstimateRequest {
  id: string;
  customerId: string;
  propertyId: string;
  projectTitle: string;
  projectCategory: string;
  projectDescription: string;
  preferredDate: string;
  budgetRange?: string;
  photos: string[];
  additionalNotes?: string;
  status: EstimateStatus;
  preparedEstimate?: PreparedEstimate;
  createdAt: string;
}

export type PlanTier = 'essential' | 'plus' | 'complete';

export interface MaintenancePlan {
  id: PlanTier;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  description: string;
}

export interface Subscription {
  id: string;
  customerId: string;
  propertyId: string;
  planId: PlanTier;
  planName: string;
  billingCycle: 'monthly' | 'annual';
  amount: number;
  startDate: string;
  nextBillingDate: string;
  status: 'Active' | 'Pending' | 'Past Due' | 'Cancelled';
  autoRenew: boolean;
}

export interface PaymentRecord {
  id: string;
  customerId: string;
  bookingId?: string;
  subscriptionId?: string;
  invoiceNumber: string;
  amount: number;
  date: string;
  paymentMethod: string;
  status: 'Paid' | 'Pending' | 'Refunded';
  description: string;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'booking' | 'estimate' | 'work_order' | 'payment' | 'subscription' | 'service';
  customerName: string;
  link?: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  serviceAreas: string[];
  businessHours: string;
  autoConfirmBookings: boolean;
  taxRate: number;
}
