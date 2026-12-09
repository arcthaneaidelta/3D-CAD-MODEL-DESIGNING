import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SEED_APPLICATIONS,
  SEED_ARTICLES,
  SEED_ARTWORKS,
  SEED_COLLECTIONS,
  SEED_ENVIRONMENTS,
  SEED_EVENTS,
  SEED_NOTIFICATIONS,
  SEED_ORDERS,
  SEED_PROJECTS,
  SEED_RECORDINGS,
  SEED_RESOURCES,
  SEED_USERS
} from '../data/seedData';
import {
  Artwork,
  Collection,
  DemoOrder,
  DemoUser,
  EducationalEvent,
  EnvironmentShowcase,
  MembershipApplication,
  MembershipStatus,
  NotificationItem,
  Project,
  QuotationRequest,
  RecordedPresentation,
  ResourceItem,
  ScribeArticle,
  SupportTicket,
  TradeDiscountLevel
} from '../types';

const STORAGE_KEY = 'world_of_sheffield_demo_v1';

interface PersistedState {
  currentUserId: string | null;
  isAdminMode: boolean;
  users: DemoUser[];
  applications: MembershipApplication[];
  savedArtworkByUser: Record<string, string[]>;
  projects: Project[];
  quotations: QuotationRequest[];
  resources: ResourceItem[];
  registeredEventsByUser: Record<string, string[]>;
  notifications: NotificationItem[];
  orders: DemoOrder[];
  supportTickets: SupportTicket[];
}

const DEFAULT_PERSISTED: PersistedState = {
  currentUserId: null,
  isAdminMode: false,
  users: SEED_USERS,
  applications: SEED_APPLICATIONS,
  savedArtworkByUser: {
    'user-alexandra': ['art-01', 'art-05', 'art-09', 'art-12']
  },
  projects: SEED_PROJECTS,
  quotations: [],
  resources: SEED_RESOURCES,
  registeredEventsByUser: {
    'user-alexandra': ['discover-world-of-sheffield']
  },
  notifications: SEED_NOTIFICATIONS,
  orders: SEED_ORDERS,
  supportTickets: []
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export interface DemoContextValue {
  // Static curated catalog
  collections: Collection[];
  artworks: Artwork[];
  environments: EnvironmentShowcase[];
  events: EducationalEvent[];
  recordings: RecordedPresentation[];
  articles: ScribeArticle[];

  // Stateful demo data
  currentUser: DemoUser | null;
  isAdminMode: boolean;
  users: DemoUser[];
  applications: MembershipApplication[];
  savedArtworkIds: string[];
  projects: Project[];
  userProjects: Project[];
  quotations: QuotationRequest[];
  resources: ResourceItem[];
  registeredEventSlugs: string[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  orders: DemoOrder[];
  supportTickets: SupportTicket[];
  toast: string | null;
  showToast: (msg: string) => void;

  // Auth actions
  loginAsApproved: () => void;
  loginAsPending: () => void;
  loginAsAdmin: () => void;
  loginWithEmail: (email: string) => { ok: boolean; error?: string; user?: DemoUser };
  logout: () => void;
  updateCurrentUserProfile: (patch: Partial<DemoUser>) => void;

  // Artwork & Projects
  toggleSaveArtwork: (artworkId: string) => void;
  createProject: (input: Omit<Project, 'id' | 'ownerId' | 'artworkIds' | 'referenceFiles' | 'communications' | 'activity' | 'updatedAt' | 'notes'>) => Project;
  updateProject: (projectId: string, patch: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  addArtworkToProject: (projectId: string, artworkId: string) => void;
  removeArtworkFromProject: (projectId: string, artworkId: string) => void;
  addProjectFile: (projectId: string, name: string, type: string, size: string) => void;
  addProjectMessage: (projectId: string, message: string) => void;

  // Quotations & Support & Education
  submitQuotation: (input: Omit<QuotationRequest, 'id' | 'ownerId' | 'status' | 'createdAt'>) => void;
  toggleEventRegistration: (slug: string) => void;
  submitSupportTicket: (input: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Applications & Admin
  submitApplication: (input: Omit<MembershipApplication, 'id' | 'referenceId' | 'status' | 'submittedAt' | 'internalNotes'>) => MembershipApplication;
  reviewApplication: (appId: string, status: MembershipStatus, internalNotes?: string) => void;
  updateMemberStatus: (userId: string, status: MembershipStatus) => void;
  updateMemberDiscount: (userId: string, discount: TradeDiscountLevel) => void;
  updateMemberDetails: (userId: string, patch: Partial<DemoUser>) => void;
  addResource: (input: Omit<ResourceItem, 'id' | 'updatedAt'>) => void;
  updateResource: (id: string, patch: Partial<ResourceItem>) => void;
  deleteResource: (id: string) => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const currentUser = state.currentUserId
    ? state.users.find((u) => u.id === state.currentUserId) ?? null
    : null;

  const activeUserId = currentUser?.id ?? 'user-alexandra';
  const savedArtworkIds = state.savedArtworkByUser[activeUserId] ?? [];
  const registeredEventSlugs = state.registeredEventsByUser[activeUserId] ?? [];
  const userProjects = state.projects.filter((p) => p.ownerId === activeUserId);
  const unreadNotificationCount = state.notifications.filter((n) => !n.read).length;

  const loginAsApproved = () => {
    setState((prev) => ({
      ...prev,
      currentUserId: 'user-alexandra',
      isAdminMode: false
    }));
    showToast('Signed in as Alexandra Morgan (Approved Professional Member)');
  };

  const loginAsPending = () => {
    setState((prev) => ({
      ...prev,
      currentUserId: 'user-jordan',
      isAdminMode: false
    }));
    showToast('Signed in as Jordan Ellis (Pending Applicant)');
  };

  const loginAsAdmin = () => {
    setState((prev) => ({
      ...prev,
      isAdminMode: true
    }));
    showToast('Entered Demonstration Administration');
  };

  const loginWithEmail = (email: string) => {
    const normalized = email.trim().toLowerCase();
    const matched = state.users.find((u) => u.email.toLowerCase() === normalized);
    if (!matched) {
      return {
        ok: false,
        error:
          'No demonstration account matches that email. Use one of the clearly labeled demo accounts below.'
      };
    }
    setState((prev) => ({
      ...prev,
      currentUserId: matched.id,
      isAdminMode: false
    }));
    showToast(`Signed in as ${matched.firstName} ${matched.lastName}`);
    return { ok: true, user: matched };
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      currentUserId: null,
      isAdminMode: false
    }));
    showToast('Signed out of demonstration session');
  };

  const updateCurrentUserProfile = (patch: Partial<DemoUser>) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u))
    }));
    showToast('Professional profile updated');
  };

  const toggleSaveArtwork = (artworkId: string) => {
    const art = SEED_ARTWORKS.find((a) => a.id === artworkId);
    setState((prev) => {
      const current = prev.savedArtworkByUser[activeUserId] ?? [];
      const exists = current.includes(artworkId);
      const next = exists ? current.filter((id) => id !== artworkId) : [artworkId, ...current];
      showToast(
        exists
          ? `Removed "${art?.title ?? 'Artwork'}" from Saved Artwork`
          : `Saved "${art?.title ?? 'Artwork'}" to your collection`
      );
      return {
        ...prev,
        savedArtworkByUser: {
          ...prev.savedArtworkByUser,
          [activeUserId]: next
        }
      };
    });
  };

  const createProject: DemoContextValue['createProject'] = (input) => {
    const now = new Date().toISOString().slice(0, 10);
    const newProject: Project = {
      ...input,
      id: `proj-${Date.now()}`,
      ownerId: activeUserId,
      artworkIds: [],
      notes: '',
      referenceFiles: [],
      communications: [],
      activity: [
        {
          id: `act-${Date.now()}`,
          description: `Project "${input.name}" created in Sheffield workspace.`,
          timestamp: `${now} ${new Date().toTimeString().slice(0, 5)}`,
          type: 'created'
        }
      ],
      updatedAt: now
    };
    setState((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects]
    }));
    showToast(`Project "${input.name}" created`);
    return newProject;
  };

  const updateProject = (projectId: string, patch: Partial<Project>) => {
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const extraActivity =
          patch.status && patch.status !== p.status
            ? [
                {
                  id: `act-${Date.now()}`,
                  description: `Project status updated to ${patch.status}.`,
                  timestamp: `${now} ${time}`,
                  type: 'status' as const
                },
                ...p.activity
              ]
            : p.activity;
        return { ...p, ...patch, updatedAt: now, activity: extraActivity };
      })
    }));
    showToast('Project details updated');
  };

  const deleteProject = (projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId)
    }));
    showToast('Demonstration project removed');
  };

  const addArtworkToProject = (projectId: string, artworkId: string) => {
    const art = SEED_ARTWORKS.find((a) => a.id === artworkId);
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        if (p.artworkIds.includes(artworkId)) return p;
        return {
          ...p,
          artworkIds: [...p.artworkIds, artworkId],
          updatedAt: now,
          activity: [
            {
              id: `act-${Date.now()}`,
              description: `Added "${art?.title ?? 'Artwork'}" to project selection.`,
              timestamp: `${now} ${time}`,
              type: 'artwork'
            },
            ...p.activity
          ]
        };
      })
    }));
    showToast(`Added "${art?.title ?? 'Artwork'}" to project`);
  };

  const removeArtworkFromProject = (projectId: string, artworkId: string) => {
    const art = SEED_ARTWORKS.find((a) => a.id === artworkId);
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          artworkIds: p.artworkIds.filter((id) => id !== artworkId),
          updatedAt: now,
          activity: [
            {
              id: `act-${Date.now()}`,
              description: `Removed "${art?.title ?? 'Artwork'}" from project selection.`,
              timestamp: `${now} ${time}`,
              type: 'artwork'
            },
            ...p.activity
          ]
        };
      })
    }));
    showToast('Artwork removed from project');
  };

  const addProjectFile = (projectId: string, name: string, type: string, size: string) => {
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          updatedAt: now,
          referenceFiles: [
            { id: `rf-${Date.now()}`, name, type, size, uploadedAt: now },
            ...p.referenceFiles
          ],
          activity: [
            {
              id: `act-${Date.now()}`,
              description: `Attached sample reference file: ${name}.`,
              timestamp: `${now} ${time}`,
              type: 'file'
            },
            ...p.activity
          ]
        };
      })
    }));
    showToast(`Attached ${name} (demonstration)`);
  };

  const addProjectMessage = (projectId: string, message: string) => {
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    const senderName = currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Alexandra Morgan';
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          updatedAt: now,
          communications: [
            ...p.communications,
            {
              id: `comm-${Date.now()}`,
              sender: senderName,
              role: 'Member',
              message,
              timestamp: `${now} ${time}`
            }
          ],
          activity: [
            {
              id: `act-${Date.now()}`,
              description: 'Posted a note to Sheffield Advisory thread.',
              timestamp: `${now} ${time}`,
              type: 'note'
            },
            ...p.activity
          ]
        };
      })
    }));
    showToast('Message added to project communications');
  };

  const submitQuotation: DemoContextValue['submitQuotation'] = (input) => {
    const now = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    const q: QuotationRequest = {
      ...input,
      id: `quo-${Date.now()}`,
      ownerId: activeUserId,
      status: 'Submitted',
      createdAt: now
    };
    setState((prev) => ({
      ...prev,
      quotations: [q, ...prev.quotations],
      projects: prev.projects.map((p) =>
        p.id === input.projectId
          ? {
              ...p,
              status: 'Quotation Requested',
              updatedAt: now,
              activity: [
                {
                  id: `act-${Date.now()}`,
                  description: `Submitted quotation request for ${input.estimatedQuantity} unit(s).`,
                  timestamp: `${now} ${time}`,
                  type: 'quotation'
                },
                ...p.activity
              ]
            }
          : p
      ),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `Quotation Request Received: ${input.projectName}`,
          message: 'Your demonstration quotation request has been logged for Sheffield Advisory review.',
          category: 'Quotation',
          createdAt: now,
          read: false,
          link: `/portal/projects/${input.projectId}`
        },
        ...prev.notifications
      ]
    }));
    showToast('Quotation request submitted and logged to project activity');
  };

  const toggleEventRegistration = (slug: string) => {
    const ev = SEED_EVENTS.find((e) => e.slug === slug);
    setState((prev) => {
      const current = prev.registeredEventsByUser[activeUserId] ?? [];
      const exists = current.includes(slug);
      const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
      showToast(
        exists
          ? `Cancelled registration for "${ev?.title ?? 'Session'}"`
          : `Registered for "${ev?.title ?? 'Session'}"`
      );
      return {
        ...prev,
        registeredEventsByUser: {
          ...prev.registeredEventsByUser,
          [activeUserId]: next
        }
      };
    });
  };

  const submitSupportTicket: DemoContextValue['submitSupportTicket'] = (input) => {
    const now = new Date().toISOString().slice(0, 10);
    const ticket: SupportTicket = {
      ...input,
      id: `sup-${Date.now()}`,
      createdAt: now,
      status: 'Received'
    };
    setState((prev) => ({
      ...prev,
      supportTickets: [ticket, ...prev.supportTickets],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `Support Inquiry Logged: ${input.subject}`,
          message: `Category: ${input.category}. Our demonstration advisory desk has recorded your inquiry.`,
          category: 'Membership',
          createdAt: now,
          read: false,
          link: '/portal/support'
        },
        ...prev.notifications
      ]
    }));
    showToast('Professional support request submitted');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true }))
    }));
    showToast('All notifications marked as read');
  };

  const submitApplication: DemoContextValue['submitApplication'] = (input) => {
    const now = new Date().toISOString().slice(0, 10);
    const refNum = `SDA-APP-2026-${Math.floor(1100 + Math.random() * 8800)}`;
    const app: MembershipApplication = {
      ...input,
      id: `app-${Date.now()}`,
      referenceId: refNum,
      status: 'pending',
      submittedAt: now,
      internalNotes: 'Submitted via public membership application.'
    };
    setState((prev) => ({
      ...prev,
      applications: [app, ...prev.applications]
    }));
    return app;
  };

  const reviewApplication = (appId: string, status: MembershipStatus, internalNotes?: string) => {
    const now = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const targetApp = prev.applications.find((a) => a.id === appId);
      const updatedApps = prev.applications.map((a) =>
        a.id === appId
          ? { ...a, status, internalNotes: internalNotes !== undefined ? internalNotes : a.internalNotes }
          : a
      );

      let updatedUsers = prev.users;
      if (targetApp) {
        const existingUser = prev.users.find(
          (u) => u.email.toLowerCase() === targetApp.email.toLowerCase()
        );
        if (existingUser) {
          updatedUsers = prev.users.map((u) =>
            u.id === existingUser.id ? { ...u, status } : u
          );
        } else if (status === 'approved') {
          const newUser: DemoUser = {
            id: `user-${Date.now()}`,
            firstName: targetApp.firstName,
            lastName: targetApp.lastName,
            email: targetApp.email,
            phone: targetApp.phone,
            location: `${targetApp.city}, ${targetApp.region}`,
            company: targetApp.companyName,
            website: targetApp.website,
            businessAddress: targetApp.businessAddress,
            businessPhone: targetApp.businessPhone,
            classification: targetApp.classification,
            specializations: targetApp.specializations,
            credentials: targetApp.credentials,
            primaryMarket: targetApp.primaryMarket,
            status: 'approved',
            tradeDiscount: 30,
            role: 'member',
            createdAt: now,
            notificationPrefs: {
              newCollections: true,
              resources: true,
              education: true,
              quotations: true
            },
            mfaEnabled: false
          };
          updatedUsers = [newUser, ...prev.users];
        }
      }

      const newNotif: NotificationItem | null =
        targetApp && status === 'approved'
          ? {
              id: `notif-${Date.now()}`,
              title: `Membership Approved: ${targetApp.firstName} ${targetApp.lastName}`,
              message: `${targetApp.companyName} has been approved and activated in the demonstration portal.`,
              category: 'Membership',
              createdAt: now,
              read: false,
              link: '/portal'
            }
          : null;

      return {
        ...prev,
        applications: updatedApps,
        users: updatedUsers,
        notifications: newNotif ? [newNotif, ...prev.notifications] : prev.notifications
      };
    });
    showToast(`Application status updated to ${status}`);
  };

  const updateMemberStatus = (userId: string, status: MembershipStatus) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, status } : u))
    }));
    showToast(`Member status updated to ${status}`);
  };

  const updateMemberDiscount = (userId: string, tradeDiscount: TradeDiscountLevel) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, tradeDiscount } : u))
    }));
    showToast(`Trade privilege updated to ${tradeDiscount}%`);
  };

  const updateMemberDetails = (userId: string, patch: Partial<DemoUser>) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, ...patch } : u))
    }));
    showToast('Member record updated');
  };

  const addResource: DemoContextValue['addResource'] = (input) => {
    const now = new Date().toISOString().slice(0, 10);
    const item: ResourceItem = {
      ...input,
      id: `res-${Date.now()}`,
      updatedAt: now
    };
    setState((prev) => ({
      ...prev,
      resources: [item, ...prev.resources]
    }));
    showToast(`Added resource "${input.title}"`);
  };

  const updateResource = (id: string, patch: Partial<ResourceItem>) => {
    const now = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) => (r.id === id ? { ...r, ...patch, updatedAt: now } : r))
    }));
    showToast('Resource metadata updated');
  };

  const deleteResource = (id: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id)
    }));
    showToast('Demonstration resource removed');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_PERSISTED);
    showToast('All demonstration data has been reset to defaults');
  };

  return (
    <DemoContext.Provider
      value={{
        collections: SEED_COLLECTIONS,
        artworks: SEED_ARTWORKS,
        environments: SEED_ENVIRONMENTS,
        events: SEED_EVENTS,
        recordings: SEED_RECORDINGS,
        articles: SEED_ARTICLES,
        currentUser,
        isAdminMode: state.isAdminMode,
        users: state.users,
        applications: state.applications,
        savedArtworkIds,
        projects: state.projects,
        userProjects,
        quotations: state.quotations,
        resources: state.resources,
        registeredEventSlugs,
        notifications: state.notifications,
        unreadNotificationCount,
        orders: state.orders,
        supportTickets: state.supportTickets,
        toast,
        showToast,
        loginAsApproved,
        loginAsPending,
        loginAsAdmin,
        loginWithEmail,
        logout,
        updateCurrentUserProfile,
        toggleSaveArtwork,
        createProject,
        updateProject,
        deleteProject,
        addArtworkToProject,
        removeArtworkFromProject,
        addProjectFile,
        addProjectMessage,
        submitQuotation,
        toggleEventRegistration,
        submitSupportTicket,
        markNotificationRead,
        markAllNotificationsRead,
        submitApplication,
        reviewApplication,
        updateMemberStatus,
        updateMemberDiscount,
        updateMemberDetails,
        addResource,
        updateResource,
        deleteResource,
        resetDemoData
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider');
  return ctx;
}
