import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Member,
  Provider,
  Booking,
  PaymentTransaction,
  ActivityLog,
  NotificationItem,
  DemoConfig,
  MembershipStatus,
  UserRole,
} from '../types';
import {
  initialDemoConfig,
  initialMembers,
  initialProviders,
  initialBookings,
  initialPayments,
  initialActivityLogs,
  initialNotifications,
} from '../data/mockData';

interface DemoContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  config: DemoConfig;
  updateConfig: (updates: Partial<DemoConfig>) => void;
  
  // Current logged in demo personas
  currentMember: Member;
  currentProvider: Provider;
  
  // Collections
  members: Member[];
  providers: Provider[];
  bookings: Booking[];
  payments: PaymentTransaction[];
  activityLogs: ActivityLog[];
  notifications: NotificationItem[];
  
  // Scenarios and operations
  setMembershipStatus: (status: MembershipStatus) => void;
  simulateFailedPayment: () => void;
  simulateSuccessfulPayment: (amount?: number) => void;
  retryFailedPayment: () => void;
  cancelMembership: () => void;
  reactivateMembership: () => void;
  
  // Booking operations
  createBooking: (details: {
    providerId: string;
    serviceId: string;
    date: string;
    time: string;
    notes?: string;
  }) => { success: boolean; bookingId?: string; error?: string };
  cancelBooking: (bookingId: string, reason?: string) => void;
  completeBooking: (bookingId: string) => void;
  
  // Provider operations
  addProviderSlot: (providerId: string, date: string, time: string) => void;
  removeProviderSlot: (providerId: string, date: string, time: string) => void;
  toggleProviderWorkingDay: (providerId: string, day: string) => void;
  updateProviderProfile: (providerId: string, updates: Partial<Provider>) => void;
  
  // Admin operations
  updateMemberStatus: (memberId: string, status: MembershipStatus) => void;
  toggleProviderStatus: (providerId: string) => void;
  
  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  simulateAppointmentReminder: () => void;
  createSampleAppointment: () => void;
  cancelSampleAppointment: () => void;
  resetBookingSlots: () => void;
  
  // Reset
  resetEntireDemo: () => void;
  
  // Registration
  registerNewMember: (details: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }) => Member;
  
  // Toast helper
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

const STORAGE_KEY = 'nec_wellness_demo_state_v1';

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load saved state or use initial seed
  const [role, setRoleState] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_role');
      return saved ? (saved as UserRole) : 'PUBLIC';
    } catch {
      return 'PUBLIC';
    }
  });

  const [config, setConfig] = useState<DemoConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_config');
      return saved ? JSON.parse(saved) : initialDemoConfig;
    } catch {
      return initialDemoConfig;
    }
  });

  const [members, setMembers] = useState<Member[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_members');
      return saved ? JSON.parse(saved) : initialMembers;
    } catch {
      return initialMembers;
    }
  });

  const [providers, setProviders] = useState<Provider[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_providers');
      return saved ? JSON.parse(saved) : initialProviders;
    } catch {
      return initialProviders;
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_bookings');
      return saved ? JSON.parse(saved) : initialBookings;
    } catch {
      return initialBookings;
    }
  });

  const [payments, setPayments] = useState<PaymentTransaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_payments');
      return saved ? JSON.parse(saved) : initialPayments;
    } catch {
      return initialPayments;
    }
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_activity');
      return saved ? JSON.parse(saved) : initialActivityLogs;
    } catch {
      return initialActivityLogs;
    }
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_notifications');
      return saved ? JSON.parse(saved) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  const clearToast = () => setToastMessage(null);

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + '_role', role);
      localStorage.setItem(STORAGE_KEY + '_config', JSON.stringify(config));
      localStorage.setItem(STORAGE_KEY + '_members', JSON.stringify(members));
      localStorage.setItem(STORAGE_KEY + '_providers', JSON.stringify(providers));
      localStorage.setItem(STORAGE_KEY + '_bookings', JSON.stringify(bookings));
      localStorage.setItem(STORAGE_KEY + '_payments', JSON.stringify(payments));
      localStorage.setItem(STORAGE_KEY + '_activity', JSON.stringify(activityLogs));
      localStorage.setItem(STORAGE_KEY + '_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [role, config, members, providers, bookings, payments, activityLogs, notifications]);

  // Sarah Mitchell is primary demo member
  const currentMember = members.find((m) => m.id === config.primaryMemberId) || members[0];
  // Olivia Hart is primary demo provider
  const currentProvider = providers.find((p) => p.id === config.primaryProviderId) || providers[0];

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    showToast(`Switched view to ${newRole} mode`);
  };

  const updateConfig = (updates: Partial<DemoConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  // Helper to log activities
  const logActivity = (
    type: ActivityLog['type'],
    title: string,
    description: string,
    user: string,
    activityRole: ActivityLog['role'] = 'MEMBER'
  ) => {
    const newLog: ActivityLog = {
      id: `ACT-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      type,
      title,
      description,
      user,
      role: activityRole,
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  // Helper to send notifications
  const addNotification = (
    title: string,
    message: string,
    type: NotificationItem['type'] = 'system',
    memberId: string = config.primaryMemberId
  ) => {
    const newNotif: NotificationItem = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      memberId,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
      type,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // 1. Membership Scenarios
  const setMembershipStatus = (status: MembershipStatus) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? {
              ...m,
              membershipStatus: status,
              paymentStatus: status === 'ACTIVE' ? 'PAID' : status === 'PAST_DUE' ? 'FAILED' : m.paymentStatus,
            }
          : m
      )
    );

    logActivity(
      status === 'ACTIVE'
        ? 'MEMBERSHIP_ACTIVATED'
        : status === 'CANCELLED'
        ? 'MEMBERSHIP_CANCELLED'
        : 'ADMIN_STATUS_CHANGE',
      `Membership status changed to ${status}`,
      `Sarah Mitchell's membership status transitioned to ${status}. Booking access has been dynamically adjusted.`,
      'System Admin',
      'ADMIN'
    );

    addNotification(
      `Membership Status Updated: ${status}`,
      status === 'ACTIVE'
        ? 'Your membership is Active. Appointment bookings are enabled.'
        : `Your membership is now marked as ${status}. Appointment booking access is restricted.`,
      'membership',
      currentMember.id
    );

    showToast(`Sarah Mitchell's status set to ${status}`);
  };

  // 2. Failed Payment Simulation
  const simulateFailedPayment = () => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? { ...m, membershipStatus: 'PAST_DUE', paymentStatus: 'FAILED' }
          : m
      )
    );

    const newTxn: PaymentTransaction = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      memberId: currentMember.id,
      memberName: `${currentMember.firstName} ${currentMember.lastName}`,
      date: new Date().toISOString().split('T')[0],
      amount: config.membershipMonthlyPrice,
      status: 'FAILED',
      type: 'Monthly Membership',
      reference: `ch_fail_${Date.now().toString().slice(-6)}`,
    };
    setPayments((prev) => [newTxn, ...prev]);

    logActivity(
      'PAYMENT_FAILED',
      'Monthly Subscription Payment Failed',
      `Renewal payment of £${config.membershipMonthlyPrice} failed for Sarah Mitchell. Booking privileges blocked.`,
      'System Billing',
      'SYSTEM'
    );

    addNotification(
      'Payment Issue — Booking Access Suspended',
      'Your latest monthly renewal payment could not be processed. Please resolve your payment to resume booking.',
      'payment',
      currentMember.id
    );

    showToast('Simulated payment failure: Membership is now PAST_DUE');
  };

  // 3. Successful Payment Simulation
  const simulateSuccessfulPayment = (amount: number = config.membershipMonthlyPrice) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? {
              ...m,
              membershipStatus: 'ACTIVE',
              paymentStatus: 'PAID',
              nextBillingDate: '2027-02-14',
            }
          : m
      )
    );

    const newTxn: PaymentTransaction = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      memberId: currentMember.id,
      memberName: `${currentMember.firstName} ${currentMember.lastName}`,
      date: new Date().toISOString().split('T')[0],
      amount,
      status: 'PAID',
      type: 'Monthly Membership',
      reference: `ch_succ_${Date.now().toString().slice(-6)}`,
    };
    setPayments((prev) => [newTxn, ...prev]);

    logActivity(
      'PAYMENT_SUCCESS',
      'Payment Processed Successfully',
      `Collected £${amount} for Sarah Mitchell. Membership confirmed ACTIVE through Feb 2027.`,
      'Payment Gateway',
      'SYSTEM'
    );

    addNotification(
      'Payment Received — Thank You',
      `Your subscription payment of £${amount} was successful. Your appointment booking privileges are fully active.`,
      'payment',
      currentMember.id
    );

    showToast('Payment successful! Membership ACTIVE');
  };

  // 4. Retry Failed Payment
  const retryFailedPayment = () => {
    simulateSuccessfulPayment();
    logActivity(
      'PAYMENT_RECOVERED',
      'Payment Resolved & Access Restored',
      'Sarah Mitchell successfully updated payment details and resolved past-due invoice.',
      'Sarah Mitchell',
      'MEMBER'
    );
    showToast('Payment issue resolved. Booking privileges restored!');
  };

  // 5. Cancel Membership
  const cancelMembership = () => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? { ...m, membershipStatus: 'CANCELLED' }
          : m
      )
    );

    logActivity(
      'MEMBERSHIP_CANCELLED',
      'Membership Cancelled by Member',
      'Sarah Mitchell cancelled monthly subscription renewal. Booking access is now disabled.',
      'Sarah Mitchell',
      'MEMBER'
    );

    addNotification(
      'Membership Cancelled',
      'Your membership renewal has been discontinued. Existing scheduled appointments remain unaffected.',
      'membership',
      currentMember.id
    );

    showToast('Membership cancelled. Future renewals halted.');
  };

  // 6. Reactivate Membership
  const reactivateMembership = () => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? {
              ...m,
              membershipStatus: 'ACTIVE',
              paymentStatus: 'PAID',
              nextBillingDate: '2027-02-01',
            }
          : m
      )
    );

    logActivity(
      'MEMBERSHIP_REACTIVATED',
      'Membership Reactivated',
      'Sarah Mitchell reactivated her No Empty Cup membership. Full booking privileges restored.',
      'Sarah Mitchell',
      'MEMBER'
    );

    addNotification(
      'Welcome Back to No Empty Cup',
      'Your membership has been reactivated. You have immediate access to book with any independent provider.',
      'membership',
      currentMember.id
    );

    showToast('Welcome back! Membership reactivated successfully.');
  };

  // 7. Booking Engine with Membership Eligibility Gating
  const createBooking = (details: {
    providerId: string;
    serviceId: string;
    date: string;
    time: string;
    notes?: string;
  }): { success: boolean; bookingId?: string; error?: string } => {
    // 7.1 Mandatory Eligibility Gate
    if (currentMember.membershipStatus !== 'ACTIVE') {
      const errorMsg =
        currentMember.membershipStatus === 'PAST_DUE'
          ? 'Booking blocked: Your latest payment is past due. Please resolve payment in Membership settings.'
          : currentMember.membershipStatus === 'CANCELLED'
          ? 'Booking blocked: Your membership is currently cancelled. Please reactivate to book.'
          : currentMember.membershipStatus === 'EXPIRED'
          ? 'Booking blocked: Your membership has expired. Please renew to book.'
          : 'Booking blocked: Your membership is pending activation.';
      return { success: false, error: errorMsg };
    }

    const provider = providers.find((p) => p.id === details.providerId);
    if (!provider) return { success: false, error: 'Provider not found' };

    const service = provider.services.find((s) => s.id === details.serviceId);
    if (!service) return { success: false, error: 'Service not found' };

    // Check if slot is already booked for that provider
    const existingBooked = provider.bookedSlots[details.date] || [];
    if (existingBooked.includes(details.time)) {
      return { success: false, error: 'This appointment slot is no longer available.' };
    }

    // Generate unique booking reference
    const bookingId = `NEC-BK-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      id: bookingId,
      memberId: currentMember.id,
      memberName: `${currentMember.firstName} ${currentMember.lastName}`,
      memberEmail: currentMember.email,
      providerId: provider.id,
      providerName: provider.name,
      providerTitle: provider.title,
      serviceId: service.id,
      serviceName: service.name,
      date: details.date,
      time: details.time,
      duration: service.duration,
      price: service.price,
      location: provider.location,
      status: 'UPCOMING',
      notes: details.notes,
      createdAt: new Date().toISOString(),
    };

    // Update Bookings list
    setBookings((prev) => [newBooking, ...prev]);

    // Mark slot as booked on this specific provider (independent schedule!)
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === provider.id) {
          const currentBookedForDate = p.bookedSlots[details.date] || [];
          return {
            ...p,
            bookedSlots: {
              ...p.bookedSlots,
              [details.date]: [...currentBookedForDate, details.time],
            },
          };
        }
        return p;
      })
    );

    logActivity(
      'APPOINTMENT_BOOKED',
      'Appointment Confirmed',
      `${currentMember.firstName} ${currentMember.lastName} booked ${service.name} with ${provider.name} for ${details.date} at ${details.time}.`,
      `${currentMember.firstName} ${currentMember.lastName}`,
      'MEMBER'
    );

    addNotification(
      'Appointment Confirmed',
      `Your booking for ${service.name} with ${provider.name} on ${details.date} at ${details.time} is confirmed. Ref: ${bookingId}.`,
      'booking',
      currentMember.id
    );

    showToast(`Appointment confirmed! Reference: ${bookingId}`);
    return { success: true, bookingId };
  };

  // 8. Cancellation Flow
  const cancelBooking = (bookingId: string, reason?: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: 'CANCELLED',
              cancellationReason: reason || 'Cancelled by member via portal',
            }
          : b
      )
    );

    // Release the booked slot for that specific provider
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === booking.providerId && p.bookedSlots[booking.date]) {
          return {
            ...p,
            bookedSlots: {
              ...p.bookedSlots,
              [booking.date]: p.bookedSlots[booking.date].filter((t) => t !== booking.time),
            },
          };
        }
        return p;
      })
    );

    logActivity(
      'APPOINTMENT_CANCELLED',
      'Appointment Cancelled',
      `Appointment ${booking.id} (${booking.serviceName} with ${booking.providerName}) was cancelled. The slot has been released back into availability.`,
      currentMember.firstName,
      'MEMBER'
    );

    addNotification(
      'Appointment Cancelled',
      `Your appointment for ${booking.serviceName} on ${booking.date} at ${booking.time} has been cancelled.`,
      'booking',
      booking.memberId
    );

    showToast(`Appointment ${booking.id} has been cancelled`);
  };

  const completeBooking = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'COMPLETED' } : b))
    );

    logActivity(
      'APPOINTMENT_COMPLETED',
      'Appointment Marked Completed',
      `${booking.serviceName} with ${booking.providerName} for ${booking.memberName} completed.`,
      booking.providerName,
      'PROVIDER'
    );

    showToast(`Appointment ${bookingId} marked as completed`);
  };

  // 9. Provider Availability Management
  const addProviderSlot = (providerId: string, date: string, time: string) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === providerId) {
          const currentSlots = p.availableSlots[date] || [];
          if (currentSlots.includes(time)) return p;
          const updatedSlots = [...currentSlots, time].sort();
          return {
            ...p,
            availableSlots: {
              ...p.availableSlots,
              [date]: updatedSlots,
            },
          };
        }
        return p;
      })
    );

    const prov = providers.find((p) => p.id === providerId);
    logActivity(
      'AVAILABILITY_UPDATED',
      'Slot Added to Provider Schedule',
      `${prov?.name || 'Provider'} added available appointment slot at ${time} on ${date}.`,
      prov?.name || 'Provider',
      'PROVIDER'
    );

    showToast(`Added slot ${time} on ${date}`);
  };

  const removeProviderSlot = (providerId: string, date: string, time: string) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === providerId) {
          const currentSlots = p.availableSlots[date] || [];
          return {
            ...p,
            availableSlots: {
              ...p.availableSlots,
              [date]: currentSlots.filter((t) => t !== time),
            },
          };
        }
        return p;
      })
    );
    showToast(`Removed slot ${time} on ${date}`);
  };

  const toggleProviderWorkingDay = (providerId: string, day: string) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === providerId) {
          const hasDay = p.workingDays.includes(day);
          const newDays = hasDay ? p.workingDays.filter((d) => d !== day) : [...p.workingDays, day];
          return { ...p, workingDays: newDays };
        }
        return p;
      })
    );
    showToast(`Updated working days schedule`);
  };

  const updateProviderProfile = (providerId: string, updates: Partial<Provider>) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, ...updates } : p))
    );
    logActivity(
      'PROVIDER_UPDATED',
      'Provider Profile Modified',
      `Updated demonstration profile information for provider ${providerId}. Changes are live on public profile.`,
      'Olivia Hart',
      'PROVIDER'
    );
    showToast('Provider profile updated successfully!');
  };

  // 10. Admin Operations
  const updateMemberStatus = (memberId: string, status: MembershipStatus) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? {
              ...m,
              membershipStatus: status,
              paymentStatus: status === 'ACTIVE' ? 'PAID' : status === 'PAST_DUE' ? 'FAILED' : m.paymentStatus,
            }
          : m
      )
    );
    const member = members.find((m) => m.id === memberId);
    logActivity(
      'ADMIN_STATUS_CHANGE',
      'Admin Overrode Member Status',
      `Admin adjusted membership status of ${member?.firstName} ${member?.lastName} (${memberId}) to ${status}.`,
      'Admin User',
      'ADMIN'
    );
    showToast(`Member ${memberId} status updated to ${status}`);
  };

  const toggleProviderStatus = (providerId: string) => {
    setProviders((prev) =>
      prev.map((p) =>
        p.id === providerId
          ? { ...p, status: p.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }
          : p
      )
    );
    showToast('Toggled provider platform status');
  };

  // 11. Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read');
  };

  const simulateAppointmentReminder = () => {
    addNotification(
      'Upcoming Appointment Tomorrow',
      `Reminder: Your appointment with Olivia Hart (Holistic Somatic Restoration) is tomorrow at 11:30 AM at Marylebone Studio.`,
      'reminder',
      currentMember.id
    );
    showToast('Simulated appointment reminder notification dispatched');
  };

  const createSampleAppointment = () => {
    createBooking({
      providerId: 'PROV-01',
      serviceId: 'SRV-01',
      date: '2027-01-14',
      time: '13:30',
      notes: 'Sample appointment generated via Demo Controls panel.',
    });
  };

  const cancelSampleAppointment = () => {
    const upcoming = bookings.find(
      (b) => b.memberId === currentMember.id && b.status === 'UPCOMING'
    );
    if (upcoming) {
      cancelBooking(upcoming.id, 'Cancelled via Demo Controls panel');
    } else {
      showToast('No upcoming appointments to cancel');
    }
  };

  const resetBookingSlots = () => {
    setProviders((prev) =>
      prev.map((p) => ({
        ...p,
        bookedSlots: {},
      }))
    );
    showToast('All provider booked slots have been released');
  };

  // 12. Registration of New Member
  const registerNewMember = (details: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }): Member => {
    const newId = `MEM-${Math.floor(8060 + Math.random() * 500)}`;
    const newMember: Member = {
      id: newId,
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
      phone: details.phone,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      membershipStatus: 'ACTIVE',
      joinDate: new Date().toISOString().split('T')[0],
      nextBillingDate: '2027-02-01',
      paymentStatus: 'PAID',
      planName: 'NEC Core Membership',
      monthlyPrice: config.membershipMonthlyPrice,
    };

    setMembers((prev) => [newMember, ...prev]);
    // Set this newly registered member as primary member persona
    setConfig((prev) => ({ ...prev, primaryMemberId: newId }));

    logActivity(
      'MEMBERSHIP_ACTIVATED',
      'New Member Registered & Activated',
      `${details.firstName} ${details.lastName} completed registration and initial payment. ID: ${newId}.`,
      `${details.firstName} ${details.lastName}`,
      'MEMBER'
    );

    addNotification(
      'Welcome to No Empty Cup',
      `Welcome ${details.firstName}! Your membership is active. You can now discover independent practitioners and book sessions.`,
      'membership',
      newId
    );

    return newMember;
  };

  // 13. Complete Reset
  const resetEntireDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY + '_role');
      localStorage.removeItem(STORAGE_KEY + '_config');
      localStorage.removeItem(STORAGE_KEY + '_members');
      localStorage.removeItem(STORAGE_KEY + '_providers');
      localStorage.removeItem(STORAGE_KEY + '_bookings');
      localStorage.removeItem(STORAGE_KEY + '_payments');
      localStorage.removeItem(STORAGE_KEY + '_activity');
      localStorage.removeItem(STORAGE_KEY + '_notifications');
    } catch (e) {
      console.warn('LocalStorage clear error', e);
    }

    setRoleState('PUBLIC');
    setConfig(initialDemoConfig);
    setMembers(initialMembers);
    setProviders(initialProviders);
    setBookings(initialBookings);
    setPayments(initialPayments);
    setActivityLogs(initialActivityLogs);
    setNotifications(initialNotifications);

    showToast('Demo state successfully reset to default seeds!');
  };

  return (
    <DemoContext.Provider
      value={{
        role,
        setRole,
        config,
        updateConfig,
        currentMember,
        currentProvider,
        members,
        providers,
        bookings,
        payments,
        activityLogs,
        notifications,
        setMembershipStatus,
        simulateFailedPayment,
        simulateSuccessfulPayment,
        retryFailedPayment,
        cancelMembership,
        reactivateMembership,
        createBooking,
        cancelBooking,
        completeBooking,
        addProviderSlot,
        removeProviderSlot,
        toggleProviderWorkingDay,
        updateProviderProfile,
        updateMemberStatus,
        toggleProviderStatus,
        markNotificationRead,
        markAllNotificationsRead,
        simulateAppointmentReminder,
        createSampleAppointment,
        cancelSampleAppointment,
        resetBookingSlots,
        resetEntireDemo,
        registerNewMember,
        toastMessage,
        showToast,
        clearToast,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
};
