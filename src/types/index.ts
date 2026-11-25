export type MembershipStatus = 'ACTIVE' | 'PAST_DUE' | 'CANCELLED' | 'EXPIRED' | 'PENDING';
export type PaymentStatus = 'PAID' | 'FAILED' | 'PENDING';
export type BookingStatus = 'UPCOMING' | 'COMPLETED' | 'CANCELLED';
export type UserRole = 'PUBLIC' | 'MEMBER' | 'PROVIDER' | 'ADMIN';
export type ProviderCategory = 
  | 'Massage & Bodywork' 
  | 'Yoga & Movement' 
  | 'Holistic Wellness' 
  | 'Mindfulness' 
  | 'Beauty & Self-Care';

export interface Service {
  id: string;
  providerId: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number; // in GBP
  category: ProviderCategory;
}

export interface Provider {
  id: string;
  name: string;
  title: string;
  category: ProviderCategory;
  avatar: string;
  coverImage: string;
  location: string;
  bio: string;
  quote?: string;
  rating: number;
  reviewCount: number;
  status: 'ACTIVE' | 'INACTIVE';
  workingDays: string[];
  // Map of YYYY-MM-DD to array of time strings e.g. ["10:00", "11:30", "14:00"]
  availableSlots: Record<string, string[]>;
  bookedSlots: Record<string, string[]>;
  services: Service[];
}

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  membershipStatus: MembershipStatus;
  joinDate: string;
  nextBillingDate: string;
  paymentStatus: PaymentStatus;
  planName: string;
  monthlyPrice: number;
  address?: string;
  notes?: string;
}

export interface Booking {
  id: string;
  memberId: string;
  memberName: string;
  memberEmail: string;
  providerId: string;
  providerName: string;
  providerTitle: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  duration: number;
  price: number;
  location: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  cancellationReason?: string;
}

export interface PaymentTransaction {
  id: string;
  memberId: string;
  memberName: string;
  date: string;
  amount: number;
  status: PaymentStatus;
  type: 'Monthly Membership' | 'Appointment Fee' | 'Payment Recovery' | 'Manual Adjustment';
  reference: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 
    | 'MEMBERSHIP_ACTIVATED' 
    | 'MEMBERSHIP_CANCELLED'
    | 'MEMBERSHIP_REACTIVATED'
    | 'MEMBERSHIP_SUSPENDED'
    | 'PAYMENT_SUCCESS' 
    | 'PAYMENT_FAILED' 
    | 'PAYMENT_RECOVERED' 
    | 'APPOINTMENT_BOOKED' 
    | 'APPOINTMENT_CANCELLED' 
    | 'APPOINTMENT_COMPLETED' 
    | 'AVAILABILITY_UPDATED' 
    | 'PROVIDER_UPDATED'
    | 'ADMIN_STATUS_CHANGE';
  title: string;
  description: string;
  user: string;
  role: 'MEMBER' | 'PROVIDER' | 'ADMIN' | 'SYSTEM';
}

export interface NotificationItem {
  id: string;
  memberId?: string;
  providerId?: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'membership' | 'payment' | 'booking' | 'reminder' | 'system';
}

export interface DemoConfig {
  membershipMonthlyPrice: number;
  currency: string;
  primaryMemberId: string;
  primaryProviderId: string;
}
