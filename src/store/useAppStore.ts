import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Application,
  ApplicationStatus,
  AppNotification,
  CookiePreferences,
  Employer,
  Job,
  Language,
  Package,
  Transaction,
} from '../types';
import {
  SEED_APPLICATIONS,
  SEED_EMPLOYERS,
  SEED_JOBS,
  SEED_NOTIFICATIONS,
  SEED_PACKAGES,
  SEED_TRANSACTIONS,
} from '../data/seed';

export type WalkthroughId = 'candidate' | 'employer' | 'admin' | null;

interface AppState {
  language: Language;
  jobs: Job[];
  employers: Employer[];
  applications: Application[];
  packages: Package[];
  transactions: Transaction[];
  notifications: AppNotification[];
  savedJobIds: string[];
  activeEmployerId: string;
  selectedPackageId: string;
  pendingJobIdForBilling: string | null;
  cookiePreferences: CookiePreferences;
  cookieModalOpen: boolean;
  activeWalkthrough: WalkthroughId;

  setLanguage: (lang: Language) => void;
  toggleSavedJob: (jobId: string) => boolean;
  submitApplication: (app: Omit<Application, 'id' | 'referenceNumber' | 'submittedDate' | 'status'>) => Application;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;

  registerEmployer: (employer: Omit<Employer, 'id' | 'initials' | 'submittedDate' | 'verificationStatus'>) => Employer;
  updateEmployerProfile: (employerId: string, updates: Partial<Employer>) => void;
  approveEmployer: (employerId: string) => void;
  rejectEmployer: (employerId: string, reason: string) => void;

  createJob: (job: Omit<Job, 'id' | 'slug' | 'postedDate' | 'status' | 'verified'>) => Job;
  setSelectedPackageId: (pkgId: string) => void;
  setPendingJobIdForBilling: (jobId: string | null) => void;
  completeJobPayment: (params: {
    employerId: string;
    packageId: string;
    jobId?: string;
    subtotalEur: number;
    vatRate: number;
    vatAmountEur: number;
    totalEur: number;
    vatTreatment: string;
  }) => Transaction;
  approveJob: (jobId: string) => void;
  rejectJob: (jobId: string, reason: string) => void;

  markNotificationRead: (id: string) => void;
  setCookiePreferences: (prefs: CookiePreferences) => void;
  setCookieModalOpen: (open: boolean) => void;
  setActiveWalkthrough: (id: WalkthroughId) => void;
  resetDemoData: () => void;
}

const DEFAULT_COOKIE_PREFS: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  consented: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: 'en',
      jobs: SEED_JOBS,
      employers: SEED_EMPLOYERS,
      applications: SEED_APPLICATIONS,
      packages: SEED_PACKAGES,
      transactions: SEED_TRANSACTIONS,
      notifications: SEED_NOTIFICATIONS,
      savedJobIds: ['job-1', 'job-3'],
      activeEmployerId: 'emp-1',
      selectedPackageId: 'pkg-professional',
      pendingJobIdForBilling: null,
      cookiePreferences: DEFAULT_COOKIE_PREFS,
      cookieModalOpen: false,
      activeWalkthrough: null,

      setLanguage: (language) => set({ language }),

      toggleSavedJob: (jobId) => {
        const current = get().savedJobIds;
        const exists = current.includes(jobId);
        const updated = exists
          ? current.filter((id) => id !== jobId)
          : [...current, jobId];
        set({ savedJobIds: updated });
        return !exists;
      },

      submitApplication: (appData) => {
        const newApp: Application = {
          ...appData,
          id: `app-${Date.now()}`,
          referenceNumber: `EB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          submittedDate: new Date().toISOString().split('T')[0],
          status: 'New',
        };
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'New candidate application',
          message: `${newApp.answers.fullName} applied for ${newApp.jobTitle}.`,
          type: 'application',
          targetRoute: '/admin/applications',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          applications: [newApp, ...state.applications],
          notifications: [notif, ...state.notifications],
        }));
        return newApp;
      },

      updateApplicationStatus: (appId, status) =>
        set((state) => ({
          applications: state.applications.map((a) =>
            a.id === appId ? { ...a, status } : a
          ),
        })),

      registerEmployer: (empData) => {
        const initials = empData.legalName
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() || '')
          .join('');
        const newEmp: Employer = {
          ...empData,
          id: `emp-${Date.now()}`,
          initials: initials || 'EB',
          submittedDate: new Date().toISOString().split('T')[0],
          verificationStatus: 'Pending Review',
        };
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'New employer verification submitted',
          message: `${newEmp.legalName} (${newEmp.country}) submitted KYB documents.`,
          type: 'employer',
          targetRoute: '/admin/employers',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          employers: [newEmp, ...state.employers],
          activeEmployerId: newEmp.id,
          notifications: [notif, ...state.notifications],
        }));
        return newEmp;
      },

      updateEmployerProfile: (employerId, updates) =>
        set((state) => ({
          employers: state.employers.map((e) =>
            e.id === employerId ? { ...e, ...updates } : e
          ),
        })),

      approveEmployer: (employerId) => {
        const emp = get().employers.find((e) => e.id === employerId);
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'Employer verified',
          message: `${emp?.legalName || 'Employer'} has been approved by administration.`,
          type: 'employer',
          targetRoute: '/employer/dashboard',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          employers: state.employers.map((e) =>
            e.id === employerId
              ? { ...e, verificationStatus: 'Verified', rejectionReason: undefined }
              : e
          ),
          jobs: state.jobs.map((j) =>
            j.employerId === employerId ? { ...j, verified: true } : j
          ),
          notifications: [notif, ...state.notifications],
        }));
      },

      rejectEmployer: (employerId, reason) => {
        const emp = get().employers.find((e) => e.id === employerId);
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'Employer verification rejected',
          message: `${emp?.legalName || 'Employer'} verification was rejected: ${reason}`,
          type: 'employer',
          targetRoute: '/employer/verification',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          employers: state.employers.map((e) =>
            e.id === employerId
              ? { ...e, verificationStatus: 'Rejected', rejectionReason: reason }
              : e
          ),
          notifications: [notif, ...state.notifications],
        }));
      },

      createJob: (jobData) => {
        const slugBase = jobData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const emp = get().employers.find((e) => e.id === jobData.employerId);
        const newJob: Job = {
          ...jobData,
          id: `job-${Date.now()}`,
          slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
          postedDate: new Date().toISOString().split('T')[0],
          status: 'Pending Payment',
          verified: emp?.verificationStatus === 'Verified',
        };
        set((state) => ({
          jobs: [newJob, ...state.jobs],
          pendingJobIdForBilling: newJob.id,
        }));
        return newJob;
      },

      setSelectedPackageId: (selectedPackageId) => set({ selectedPackageId }),
      setPendingJobIdForBilling: (pendingJobIdForBilling) =>
        set({ pendingJobIdForBilling }),

      completeJobPayment: ({
        employerId,
        packageId,
        jobId,
        subtotalEur,
        vatRate,
        vatAmountEur,
        totalEur,
        vatTreatment,
      }) => {
        const emp = get().employers.find((e) => e.id === employerId);
        const pkg = get().packages.find((p) => p.id === packageId);
        const job = jobId ? get().jobs.find((j) => j.id === jobId) : undefined;

        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          reference: `EB-PAY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          employerId,
          companyName: emp?.legalName || 'Demo Company',
          packageId,
          packageName: pkg?.name || 'Professional',
          jobId,
          jobTitle: job?.title,
          subtotalEur,
          vatRate,
          vatAmountEur,
          totalEur,
          vatTreatment,
          date: new Date().toISOString().split('T')[0],
          status: 'Completed',
        };

        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'Payment simulation completed',
          message: `${tx.companyName} completed €${tx.totalEur} demo payment. Listing entered Pending Review.`,
          type: 'payment',
          targetRoute: '/admin/jobs',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };

        set((state) => ({
          transactions: [tx, ...state.transactions],
          jobs: jobId
            ? state.jobs.map((j) =>
                j.id === jobId
                  ? { ...j, status: 'Pending Review', packageId }
                  : j
              )
            : state.jobs,
          pendingJobIdForBilling: null,
          notifications: [notif, ...state.notifications],
        }));

        return tx;
      },

      approveJob: (jobId) => {
        const job = get().jobs.find((j) => j.id === jobId);
        const emp = get().employers.find((e) => e.id === job?.employerId);
        if (!job || emp?.verificationStatus !== 'Verified') {
          return;
        }
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'Listing approved & published',
          message: `${job.title} (${job.companyName}) is now live in public job search.`,
          type: 'job',
          targetRoute: `/jobs/${job.slug}`,
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          jobs: state.jobs.map((j) =>
            j.id === jobId
              ? { ...j, status: 'Published', verified: true, rejectionReason: undefined }
              : j
          ),
          notifications: [notif, ...state.notifications],
        }));
      },

      rejectJob: (jobId, reason) => {
        const job = get().jobs.find((j) => j.id === jobId);
        const notif: AppNotification = {
          id: `notif-${Date.now()}`,
          title: 'Listing rejected',
          message: `${job?.title || 'Listing'} was rejected: ${reason}`,
          type: 'job',
          targetRoute: '/employer/dashboard',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          read: false,
        };
        set((state) => ({
          jobs: state.jobs.map((j) =>
            j.id === jobId
              ? { ...j, status: 'Rejected', rejectionReason: reason }
              : j
          ),
          notifications: [notif, ...state.notifications],
        }));
      },

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      setCookiePreferences: (cookiePreferences) => set({ cookiePreferences }),
      setCookieModalOpen: (cookieModalOpen) => set({ cookieModalOpen }),
      setActiveWalkthrough: (activeWalkthrough) => set({ activeWalkthrough }),

      resetDemoData: () =>
        set({
          jobs: SEED_JOBS,
          employers: SEED_EMPLOYERS,
          applications: SEED_APPLICATIONS,
          packages: SEED_PACKAGES,
          transactions: SEED_TRANSACTIONS,
          notifications: SEED_NOTIFICATIONS,
          savedJobIds: ['job-1', 'job-3'],
          activeEmployerId: 'emp-1',
          selectedPackageId: 'pkg-professional',
          pendingJobIdForBilling: null,
        }),
    }),
    {
      name: 'eurobridge-demo-store-v1',
      partialize: (state) => ({
        language: state.language,
        jobs: state.jobs,
        employers: state.employers,
        applications: state.applications,
        transactions: state.transactions,
        notifications: state.notifications,
        savedJobIds: state.savedJobIds,
        activeEmployerId: state.activeEmployerId,
        selectedPackageId: state.selectedPackageId,
        cookiePreferences: state.cookiePreferences,
      }),
    }
  )
);
