import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  UserRole, 
  Customer, 
  Property, 
  ServiceItem, 
  Technician, 
  Booking, 
  BookingStatus,
  WorkOrder, 
  EstimateRequest, 
  PreparedEstimate,
  Subscription, 
  PaymentRecord, 
  ActivityItem, 
  CompanySettings,
  PlanTier
} from '../types';
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_PROPERTIES, 
  INITIAL_SERVICES, 
  INITIAL_TECHNICIANS, 
  INITIAL_BOOKINGS, 
  INITIAL_WORK_ORDERS, 
  INITIAL_ESTIMATES, 
  INITIAL_SUBSCRIPTIONS, 
  INITIAL_PAYMENTS, 
  INITIAL_ACTIVITIES, 
  INITIAL_COMPANY_SETTINGS,
  MAINTENANCE_PLANS 
} from '../data/initialData';

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
}

interface AppState {
  // Navigation / Role Context
  role: UserRole;
  activeCustomerId: string;
  initialLoadingShown: boolean;
  toasts: ToastNotification[];

  // Entities
  customers: Customer[];
  properties: Property[];
  services: ServiceItem[];
  technicians: Technician[];
  bookings: Booking[];
  workOrders: WorkOrder[];
  estimates: EstimateRequest[];
  subscriptions: Subscription[];
  payments: PaymentRecord[];
  activities: ActivityItem[];
  companySettings: CompanySettings;

  // Actions
  setRole: (role: UserRole) => void;
  setActiveCustomerId: (id: string) => void;
  dismissInitialLoading: () => void;
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;

  // Bookings
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => string;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  rescheduleBooking: (id: string, newDate: string, newTimeSlot: string) => void;
  cancelBooking: (id: string) => void;
  assignTechnicianToBooking: (bookingId: string, technicianId: string) => void;

  // Services
  updateServicePrice: (id: string, newPrice: number) => void;
  createService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, updates: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;
  toggleServiceStatus: (id: string) => void;

  // Work Orders
  createWorkOrder: (workOrder: Omit<WorkOrder, 'id' | 'createdAt'>) => string;
  updateWorkOrder: (id: string, updates: Partial<WorkOrder>) => void;
  assignTechnicianToWorkOrder: (workOrderId: string, technicianId: string) => void;

  // Technicians
  addTechnician: (technician: Omit<Technician, 'id'>) => void;
  updateTechnician: (id: string, updates: Partial<Technician>) => void;
  updateTechnicianAvailability: (id: string, availability: Technician['availability']) => void;

  // Estimates
  createEstimateRequest: (estimate: Omit<EstimateRequest, 'id' | 'createdAt'>) => string;
  prepareEstimate: (estimateId: string, prepared: PreparedEstimate) => void;
  respondToEstimate: (estimateId: string, response: 'Accepted' | 'Declined') => void;

  // Subscriptions
  activateSubscription: (customerId: string, propertyId: string, planId: PlanTier, billingCycle: 'monthly' | 'annual') => void;
  cancelSubscription: (subscriptionId: string) => void;

  // Properties
  addProperty: (property: Omit<Property, 'id'>) => string;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  removeProperty: (id: string) => void;
  setDefaultProperty: (customerId: string, propertyId: string) => void;

  // Payments
  updatePaymentStatus: (id: string, status: 'Paid' | 'Pending' | 'Refunded') => void;

  // Settings
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;

  // Reset demo
  resetDemoData: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      role: 'guest',
      activeCustomerId: 'CUST-001', // Alex Mercer
      initialLoadingShown: false,
      toasts: [],

      customers: INITIAL_CUSTOMERS,
      properties: INITIAL_PROPERTIES,
      services: INITIAL_SERVICES,
      technicians: INITIAL_TECHNICIANS,
      bookings: INITIAL_BOOKINGS,
      workOrders: INITIAL_WORK_ORDERS,
      estimates: INITIAL_ESTIMATES,
      subscriptions: INITIAL_SUBSCRIPTIONS,
      payments: INITIAL_PAYMENTS,
      activities: INITIAL_ACTIVITIES,
      companySettings: INITIAL_COMPANY_SETTINGS,

      setRole: (role) => set({ role }),
      setActiveCustomerId: (id) => set({ activeCustomerId: id }),
      dismissInitialLoading: () => set({ initialLoadingShown: true }),

      addToast: (toast) => {
        const id = 'TOAST-' + Math.random().toString(36).substring(2, 9);
        const newToast: ToastNotification = { ...toast, id };
        set((state) => ({ toasts: [...state.toasts, newToast] }));
        setTimeout(() => {
          get().removeToast(id);
        }, toast.duration || 4500);
      },

      removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      })),

      // Bookings
      createBooking: (bookingData) => {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const bookingId = `HV-2026-${randomNum}`;
        const newBooking: Booking = {
          ...bookingData,
          id: bookingId,
          createdAt: new Date().toISOString().split('T')[0]
        };

        const customer = get().customers.find((c) => c.id === bookingData.customerId);
        const customerName = customer ? `${customer.firstName} ${customer.lastName}` : 'Customer';
        const service = get().services.find((s) => s.id === bookingData.serviceId);

        // Also create a linked work order for admin operations
        const woNum = Math.floor(4000 + Math.random() * 999);
        const workOrderId = `WO-${woNum}`;
        const newWorkOrder: WorkOrder = {
          id: workOrderId,
          bookingId,
          customerId: bookingData.customerId,
          propertyId: bookingData.propertyId,
          serviceId: bookingData.serviceId,
          workDescription: bookingData.description,
          assignedTechnicianId: bookingData.assignedTechnicianId,
          scheduledDate: bookingData.scheduledDate,
          scheduledTimeSlot: bookingData.timeSlot,
          priority: 'Normal',
          status: bookingData.status === 'Confirmed' ? 'Assigned' : 'New',
          internalNotes: `Auto-generated from Booking ${bookingId}. Customer requested: ${bookingData.timeSlot}.`,
          createdAt: new Date().toISOString().split('T')[0]
        };

        newBooking.workOrderId = workOrderId;

        const activity: ActivityItem = {
          id: 'ACT-' + Math.random().toString(36).substring(2, 7),
          timestamp: 'Just now',
          title: 'New Service Booking',
          description: `${customerName} booked ${service?.name || 'Service'} for ${bookingData.scheduledDate}`,
          type: 'booking',
          customerName,
          link: '/admin/bookings'
        };

        // If paid online demo, record payment
        let newPayments = get().payments;
        if (bookingData.paymentPreference === 'online_demo') {
          const paymentId = 'TXN-' + Math.floor(9000 + Math.random() * 999);
          const newPayment: PaymentRecord = {
            id: paymentId,
            customerId: bookingData.customerId,
            bookingId,
            invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 8999)}`,
            amount: bookingData.startingPrice,
            date: new Date().toISOString().split('T')[0],
            paymentMethod: 'Credit Card (Demo)',
            status: 'Paid',
            description: `${service?.name || 'Service'} - ${bookingData.description.substring(0, 45)}...`
          };
          newPayments = [newPayment, ...newPayments];
        }

        set((state) => ({
          bookings: [newBooking, ...state.bookings],
          workOrders: [newWorkOrder, ...state.workOrders],
          activities: [activity, ...state.activities],
          payments: newPayments
        }));

        get().addToast({
          type: 'success',
          title: 'Booking Confirmed!',
          message: `Your appointment ${bookingId} has been submitted.`
        });

        return bookingId;
      },

      updateBookingStatus: (id, status) => {
        set((state) => {
          const updatedBookings = state.bookings.map((b) => 
            b.id === id ? { ...b, status } : b
          );
          
          // Also sync linked work order if applicable
          const targetBooking = state.bookings.find((b) => b.id === id);
          let updatedWorkOrders = state.workOrders;
          if (targetBooking?.workOrderId) {
            let woStatus: WorkOrder['status'] = 'New';
            if (status === 'Technician Assigned' || status === 'Confirmed') woStatus = 'Scheduled';
            if (status === 'In Progress') woStatus = 'In Progress';
            if (status === 'Completed') woStatus = 'Completed';
            if (status === 'Cancelled') woStatus = 'On Hold';

            updatedWorkOrders = state.workOrders.map((wo) =>
              wo.id === targetBooking.workOrderId ? { ...wo, status: woStatus } : wo
            );
          }

          return {
            bookings: updatedBookings,
            workOrders: updatedWorkOrders
          };
        });

        get().addToast({
          type: 'info',
          title: 'Booking Status Updated',
          message: `Booking ${id} is now ${status}.`
        });
      },

      rescheduleBooking: (id, newDate, newTimeSlot) => {
        set((state) => {
          const targetBooking = state.bookings.find((b) => b.id === id);
          const updatedBookings = state.bookings.map((b) =>
            b.id === id ? { ...b, scheduledDate: newDate, timeSlot: newTimeSlot, status: 'Confirmed' as BookingStatus } : b
          );

          let updatedWorkOrders = state.workOrders;
          if (targetBooking?.workOrderId) {
            updatedWorkOrders = state.workOrders.map((wo) =>
              wo.id === targetBooking.workOrderId ? { ...wo, scheduledDate: newDate, scheduledTimeSlot: newTimeSlot } : wo
            );
          }

          return {
            bookings: updatedBookings,
            workOrders: updatedWorkOrders
          };
        });

        get().addToast({
          type: 'success',
          title: 'Appointment Rescheduled',
          message: `Updated to ${newDate} (${newTimeSlot}).`
        });
      },

      cancelBooking: (id) => {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === id ? { ...b, status: 'Cancelled' as BookingStatus } : b
          ),
          workOrders: state.workOrders.map((wo) =>
            wo.bookingId === id ? { ...wo, status: 'On Hold' } : wo
          )
        }));

        get().addToast({
          type: 'warning',
          title: 'Booking Cancelled',
          message: `Appointment ${id} has been cancelled.`
        });
      },

      assignTechnicianToBooking: (bookingId, technicianId) => {
        const tech = get().technicians.find((t) => t.id === technicianId);
        set((state) => {
          const targetBooking = state.bookings.find((b) => b.id === bookingId);
          const updatedBookings = state.bookings.map((b) =>
            b.id === bookingId 
              ? { ...b, assignedTechnicianId: technicianId, status: 'Technician Assigned' as BookingStatus } 
              : b
          );

          let updatedWorkOrders = state.workOrders;
          if (targetBooking?.workOrderId) {
            updatedWorkOrders = state.workOrders.map((wo) =>
              wo.id === targetBooking.workOrderId 
                ? { ...wo, assignedTechnicianId: technicianId, status: 'Assigned' } 
                : wo
            );
          }

          // Update tech active job count
          const updatedTechs = state.technicians.map((t) =>
            t.id === technicianId ? { ...t, activeJobCount: t.activeJobCount + 1 } : t
          );

          return {
            bookings: updatedBookings,
            workOrders: updatedWorkOrders,
            technicians: updatedTechs
          };
        });

        get().addToast({
          type: 'success',
          title: 'Technician Assigned',
          message: `${tech?.name || 'Technician'} assigned to ${bookingId}.`
        });
      },

      // Services & Pricing Management (SCENARIO 2)
      updateServicePrice: (id, newPrice) => {
        const service = get().services.find((s) => s.id === id);
        set((state) => ({
          services: state.services.map((s) =>
            s.id === id ? { ...s, startingPrice: newPrice } : s
          )
        }));

        get().addToast({
          type: 'success',
          title: 'Pricing Updated',
          message: `${service?.name} updated to $${newPrice}. Reflected across catalog and booking flow.`
        });
      },

      createService: (serviceData) => {
        const id = 'SERV-' + Math.floor(100 + Math.random() * 900);
        const newService: ServiceItem = {
          ...serviceData,
          id
        };
        set((state) => ({ services: [...state.services, newService] }));

        get().addToast({
          type: 'success',
          title: 'Service Created',
          message: `${newService.name} is now available in the catalog.`
        });
      },

      updateService: (id, updates) => {
        set((state) => ({
          services: state.services.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          )
        }));

        get().addToast({
          type: 'success',
          title: 'Service Updated',
          message: 'Changes saved successfully.'
        });
      },

      deleteService: (id) => {
        const service = get().services.find((s) => s.id === id);
        set((state) => ({
          services: state.services.filter((s) => s.id !== id)
        }));

        get().addToast({
          type: 'warning',
          title: 'Service Removed',
          message: `${service?.name || 'Service'} was removed.`
        });
      },

      toggleServiceStatus: (id) => {
        set((state) => ({
          services: state.services.map((s) =>
            s.id === id ? { ...s, isActive: !s.isActive } : s
          )
        }));
      },

      // Work Orders (SCENARIO 3)
      createWorkOrder: (workOrderData) => {
        const id = 'WO-' + Math.floor(4000 + Math.random() * 999);
        const newWorkOrder: WorkOrder = {
          ...workOrderData,
          id,
          createdAt: new Date().toISOString().split('T')[0]
        };
        set((state) => ({ workOrders: [newWorkOrder, ...state.workOrders] }));

        get().addToast({
          type: 'success',
          title: 'Work Order Created',
          message: `Work Order ${id} has been opened.`
        });
        return id;
      },

      updateWorkOrder: (id, updates) => {
        set((state) => {
          const updatedWorkOrders = state.workOrders.map((wo) =>
            wo.id === id ? { ...wo, ...updates } : wo
          );

          // Sync to booking if work order changes status or tech
          const currentWO = state.workOrders.find((w) => w.id === id);
          let updatedBookings = state.bookings;
          if (currentWO?.bookingId) {
            let bookingStatusUpdate: Partial<Booking> = {};
            if (updates.assignedTechnicianId) {
              bookingStatusUpdate.assignedTechnicianId = updates.assignedTechnicianId;
              bookingStatusUpdate.status = 'Technician Assigned';
            }
            if (updates.status === 'Completed') {
              bookingStatusUpdate.status = 'Completed';
            } else if (updates.status === 'In Progress') {
              bookingStatusUpdate.status = 'In Progress';
            }

            if (Object.keys(bookingStatusUpdate).length > 0) {
              updatedBookings = state.bookings.map((b) =>
                b.id === currentWO.bookingId ? { ...b, ...bookingStatusUpdate } : b
              );
            }
          }

          return {
            workOrders: updatedWorkOrders,
            bookings: updatedBookings
          };
        });

        get().addToast({
          type: 'info',
          title: 'Work Order Updated',
          message: `Work order ${id} changes applied.`
        });
      },

      assignTechnicianToWorkOrder: (workOrderId, technicianId) => {
        const tech = get().technicians.find((t) => t.id === technicianId);
        get().updateWorkOrder(workOrderId, {
          assignedTechnicianId: technicianId,
          status: 'Assigned'
        });

        get().addToast({
          type: 'success',
          title: 'Technician Assigned',
          message: `${tech?.name} assigned to work order.`
        });
      },

      // Technicians
      addTechnician: (techData) => {
        const id = 'TECH-' + Math.floor(100 + Math.random() * 900);
        const initials = techData.name.split(' ').map((n) => n[0]).join('').toUpperCase();
        const newTech: Technician = {
          ...techData,
          id,
          initials
        };
        set((state) => ({ technicians: [...state.technicians, newTech] }));

        get().addToast({
          type: 'success',
          title: 'Technician Added',
          message: `${newTech.name} added to roster.`
        });
      },

      updateTechnician: (id, updates) => {
        set((state) => ({
          technicians: state.technicians.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          )
        }));

        get().addToast({
          type: 'info',
          title: 'Technician Profile Updated',
          message: 'Technician record saved.'
        });
      },

      updateTechnicianAvailability: (id, availability) => {
        set((state) => ({
          technicians: state.technicians.map((t) =>
            t.id === id ? { ...t, availability } : t
          )
        }));
      },

      // Estimates (SCENARIO 4)
      createEstimateRequest: (estimateData) => {
        const id = 'EST-' + Math.floor(3000 + Math.random() * 999);
        const newEstimate: EstimateRequest = {
          ...estimateData,
          id,
          createdAt: new Date().toISOString().split('T')[0]
        };

        const customer = get().customers.find((c) => c.id === estimateData.customerId);
        const customerName = customer ? `${customer.firstName} ${customer.lastName}` : 'Customer';

        const activity: ActivityItem = {
          id: 'ACT-' + Math.random().toString(36).substring(2, 7),
          timestamp: 'Just now',
          title: 'Custom Estimate Requested',
          description: `${customerName} requested an estimate for "${estimateData.projectTitle}"`,
          type: 'estimate',
          customerName,
          link: '/admin/estimates'
        };

        set((state) => ({
          estimates: [newEstimate, ...state.estimates],
          activities: [activity, ...state.activities]
        }));

        get().addToast({
          type: 'success',
          title: 'Estimate Request Sent',
          message: `Reference ${id}. Our team will prepare your proposal promptly.`
        });

        return id;
      },

      prepareEstimate: (estimateId, prepared) => {
        set((state) => ({
          estimates: state.estimates.map((est) =>
            est.id === estimateId 
              ? { ...est, status: 'Estimate Prepared', preparedEstimate: prepared } 
              : est
          )
        }));

        get().addToast({
          type: 'success',
          title: 'Estimate Prepared',
          message: `Proposal prepared for $${prepared.total.toLocaleString()}. Now visible in customer portal.`
        });
      },

      respondToEstimate: (estimateId, response) => {
        set((state) => ({
          estimates: state.estimates.map((est) =>
            est.id === estimateId ? { ...est, status: response } : est
          )
        }));

        get().addToast({
          type: response === 'Accepted' ? 'success' : 'info',
          title: `Estimate ${response}`,
          message: response === 'Accepted' 
            ? 'Thank you! Honest Victor will reach out to schedule execution.' 
            : 'Estimate marked as declined.'
        });
      },

      // Subscriptions (SCENARIO 5)
      activateSubscription: (customerId, propertyId, planId, billingCycle) => {
        const plan = MAINTENANCE_PLANS.find((p) => p.id === planId);
        const subId = 'SUB-' + Math.floor(1000 + Math.random() * 9000);
        const amount = billingCycle === 'annual' ? (plan?.annualPrice || 299) : (plan?.monthlyPrice || 29);
        
        const nextBillingDate = new Date();
        if (billingCycle === 'annual') {
          nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
        } else {
          nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
        }

        const newSub: Subscription = {
          id: subId,
          customerId,
          propertyId,
          planId,
          planName: plan?.name || 'Maintenance Plan',
          billingCycle,
          amount,
          startDate: new Date().toISOString().split('T')[0],
          nextBillingDate: nextBillingDate.toISOString().split('T')[0],
          status: 'Active',
          autoRenew: true
        };

        // Create transaction record
        const paymentId = 'TXN-' + Math.floor(9000 + Math.random() * 999);
        const newPayment: PaymentRecord = {
          id: paymentId,
          customerId,
          subscriptionId: subId,
          invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 8999)}`,
          amount,
          date: new Date().toISOString().split('T')[0],
          paymentMethod: 'Credit Card (Demo)',
          status: 'Paid',
          description: `${billingCycle === 'annual' ? 'Annual' : 'Monthly'} Subscription - ${plan?.name}`
        };

        const customer = get().customers.find((c) => c.id === customerId);
        const customerName = customer ? `${customer.firstName} ${customer.lastName}` : 'Customer';

        const activity: ActivityItem = {
          id: 'ACT-' + Math.random().toString(36).substring(2, 7),
          timestamp: 'Just now',
          title: 'Subscription Activated',
          description: `${customerName} subscribed to ${plan?.name} (${billingCycle}).`,
          type: 'subscription',
          customerName,
          link: '/admin/subscriptions'
        };

        set((state) => ({
          subscriptions: [newSub, ...state.subscriptions.filter(s => s.customerId !== customerId)],
          payments: [newPayment, ...state.payments],
          activities: [activity, ...state.activities]
        }));

        get().addToast({
          type: 'success',
          title: 'Subscription Active!',
          message: `Welcome to ${plan?.name}. Your ongoing property care is underway.`
        });
      },

      cancelSubscription: (subscriptionId) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === subscriptionId ? { ...s, status: 'Cancelled', autoRenew: false } : s
          )
        }));

        get().addToast({
          type: 'warning',
          title: 'Subscription Cancelled',
          message: 'Your plan will not renew at the end of the current term.'
        });
      },

      // Properties
      addProperty: (propData) => {
        const id = 'PROP-' + Math.floor(100 + Math.random() * 900);
        const newProp: Property = {
          ...propData,
          id
        };

        set((state) => {
          let updatedProps = [...state.properties, newProp];
          if (newProp.isDefault) {
            updatedProps = updatedProps.map((p) =>
              p.customerId === propData.customerId && p.id !== id ? { ...p, isDefault: false } : p
            );
          }
          return { properties: updatedProps };
        });

        get().addToast({
          type: 'success',
          title: 'Property Added',
          message: `${newProp.nickname} has been saved.`
        });
        return id;
      },

      updateProperty: (id, updates) => {
        set((state) => ({
          properties: state.properties.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          )
        }));

        get().addToast({
          type: 'info',
          title: 'Property Updated',
          message: 'Property details saved.'
        });
      },

      removeProperty: (id) => {
        set((state) => ({
          properties: state.properties.filter((p) => p.id !== id)
        }));

        get().addToast({
          type: 'warning',
          title: 'Property Removed',
          message: 'Property removed from your account.'
        });
      },

      setDefaultProperty: (customerId, propertyId) => {
        set((state) => ({
          properties: state.properties.map((p) => {
            if (p.customerId === customerId) {
              return { ...p, isDefault: p.id === propertyId };
            }
            return p;
          })
        }));
      },

      // Payments
      updatePaymentStatus: (id, status) => {
        set((state) => ({
          payments: state.payments.map((p) =>
            p.id === id ? { ...p, status } : p
          )
        }));

        get().addToast({
          type: 'info',
          title: 'Payment Status Updated',
          message: `Transaction ${id} marked as ${status}.`
        });
      },

      // Settings
      updateCompanySettings: (settings) => {
        set((state) => ({
          companySettings: { ...state.companySettings, ...settings }
        }));

        get().addToast({
          type: 'success',
          title: 'Settings Saved',
          message: 'Company configuration updated.'
        });
      },

      // Demo reset
      resetDemoData: () => {
        set({
          customers: INITIAL_CUSTOMERS,
          properties: INITIAL_PROPERTIES,
          services: INITIAL_SERVICES,
          technicians: INITIAL_TECHNICIANS,
          bookings: INITIAL_BOOKINGS,
          workOrders: INITIAL_WORK_ORDERS,
          estimates: INITIAL_ESTIMATES,
          subscriptions: INITIAL_SUBSCRIPTIONS,
          payments: INITIAL_PAYMENTS,
          activities: INITIAL_ACTIVITIES,
          companySettings: INITIAL_COMPANY_SETTINGS
        });

        get().addToast({
          type: 'info',
          title: 'Demo Data Reset',
          message: 'All mock state has been restored to fresh baseline.'
        });
      }
    }),
    {
      name: 'honest-victor-storage',
      partialize: (state) => ({
        role: state.role,
        activeCustomerId: state.activeCustomerId,
        customers: state.customers,
        properties: state.properties,
        services: state.services,
        technicians: state.technicians,
        bookings: state.bookings,
        workOrders: state.workOrders,
        estimates: state.estimates,
        subscriptions: state.subscriptions,
        payments: state.payments,
        companySettings: state.companySettings
      })
    }
  )
);
