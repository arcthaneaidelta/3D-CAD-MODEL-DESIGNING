import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SEEDED_ACTIVITY,
  SEEDED_COMPANIES,
  SEEDED_IMPORTS,
  SEEDED_SAVED_REPORTS,
  SEEDED_USERS,
} from '../data/mockData';
import type {
  ActivityItem,
  AICommentary,
  Company,
  ImportRecord,
  SavedReport,
  ToastMessage,
  User,
} from '../types/finsario';

interface AppContextType {
  currentUser: User | null;
  pendingMfaUser: User | null;
  selectedCompanyId: string;
  selectedCompany: Company;
  companies: Company[];
  savedReports: SavedReport[];
  users: User[];
  imports: ImportRecord[];
  activity: ActivityItem[];
  toasts: ToastMessage[];
  notifications: {
    reportGenerated: boolean;
    newDataUploaded: boolean;
    monthlyReminders: boolean;
  };
  login: (email: string, password: string) => { ok: boolean; requiresMfa?: boolean; error?: string };
  completeMfa: () => void;
  cancelMfa: () => void;
  logout: () => void;
  setSelectedCompanyId: (id: string) => void;
  addToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;
  addCompany: (company: Omit<Company, 'id' | 'history' | 'pnl' | 'balanceSheet' | 'cashFlow' | 'debtors' | 'creditors' | 'aiAllowance' | 'aiUsed' | 'aiCommentary' | 'monthlyRevenue' | 'monthlyExpenses' | 'operatingProfit' | 'cashBalance' | 'accountsReceivable' | 'accountsPayable' | 'reportingPeriod' | 'figuresAsAt' | 'latestReportDate' | 'status'>) => void;
  deleteCompany: (id: string) => void;
  saveReport: (companyId: string, title?: string) => void;
  renameSavedReport: (id: string, newTitle: string) => void;
  deleteSavedReport: (id: string) => void;
  importMonthlyFigures: (params: {
    companyId: string;
    reportingPeriod: string;
    figuresAsAt: string;
    fileName: string;
    recordsCount: number;
    revenueDelta?: number;
    cashOverride?: number;
  }) => void;
  generateAiCommentary: (companyId: string) => { ok: boolean; error?: string };
  toggleAddCommentaryToReport: (companyId: string) => void;
  updateAiAllowance: (companyId: string, allowance: number) => void;
  resetAiUsage: (companyId: string) => void;
  addUser: (user: Omit<User, 'id' | 'lastActive'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  removeUser: (id: string) => void;
  updateCurrentUser: (updates: Partial<User>) => void;
  updateNotifications: (updates: Partial<AppContextType['notifications']>) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'finsario_demo_state_v1';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadInitialState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // ignore storage errors
    }
    return null;
  };

  const saved = loadInitialState();

  const [currentUser, setCurrentUser] = useState<User | null>(saved?.currentUser ?? null);
  const [pendingMfaUser, setPendingMfaUser] = useState<User | null>(null);
  const [companies, setCompanies] = useState<Company[]>(saved?.companies ?? SEEDED_COMPANIES);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(
    saved?.selectedCompanyId ?? SEEDED_COMPANIES[0].id
  );
  const [savedReports, setSavedReports] = useState<SavedReport[]>(
    saved?.savedReports ?? SEEDED_SAVED_REPORTS
  );
  const [users, setUsers] = useState<User[]>(saved?.users ?? SEEDED_USERS);
  const [imports, setImports] = useState<ImportRecord[]>(saved?.imports ?? SEEDED_IMPORTS);
  const [activity, setActivity] = useState<ActivityItem[]>(saved?.activity ?? SEEDED_ACTIVITY);
  const [notifications, setNotifications] = useState(
    saved?.notifications ?? {
      reportGenerated: true,
      newDataUploaded: true,
      monthlyReminders: true,
    }
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentUser,
          companies,
          selectedCompanyId,
          savedReports,
          users,
          imports,
          activity,
          notifications,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [currentUser, companies, selectedCompanyId, savedReports, users, imports, activity, notifications]);

  const addToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushActivity = (message: string, type: ActivityItem['type']) => {
    const item: ActivityItem = {
      id: `act-${Date.now()}`,
      message,
      timestamp: 'Just now',
      type,
    };
    setActivity((prev) => [item, ...prev].slice(0, 15));
  };

  const login = (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    if (password !== 'Finsario2026!') {
      return { ok: false, error: 'Invalid email address or password. Please check your demo credentials.' };
    }
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found) {
      return { ok: false, error: 'No account found for that email address.' };
    }
    if (found.mfaEnabled) {
      setPendingMfaUser(found);
      return { ok: true, requiresMfa: true };
    }
    setCurrentUser(found);
    if (found.role === 'client' && found.assignedCompanyId) {
      setSelectedCompanyId(found.assignedCompanyId);
    }
    return { ok: true, requiresMfa: false };
  };

  const completeMfa = () => {
    if (!pendingMfaUser) return;
    setCurrentUser(pendingMfaUser);
    if (pendingMfaUser.role === 'client' && pendingMfaUser.assignedCompanyId) {
      setSelectedCompanyId(pendingMfaUser.assignedCompanyId);
    }
    setPendingMfaUser(null);
  };

  const cancelMfa = () => {
    setPendingMfaUser(null);
  };

  const logout = () => {
    setCurrentUser(null);
    setPendingMfaUser(null);
  };

  const selectedCompany =
    companies.find((c) => c.id === selectedCompanyId) ?? companies[0];

  const addCompany: AppContextType['addCompany'] = (input) => {
    const id = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const template = SEEDED_COMPANIES[0];
    const newCompany: Company = {
      ...template,
      id,
      name: input.name,
      industry: input.industry,
      currency: input.currency,
      financialYearEnd: input.financialYearEnd,
      contactEmail: input.contactEmail,
      reportingFrequency: input.reportingFrequency,
      reportingPeriod: 'November 2026',
      figuresAsAt: '30 November 2026',
      latestReportDate: '10 December 2026',
      status: 'Awaiting figures',
    };
    setCompanies((prev) => [...prev, newCompany]);
    pushActivity(`Added new client company: ${input.name}`, 'user');
    addToast('Company added', `${input.name} is now available in your workspace.`);
  };

  const deleteCompany = (id: string) => {
    const target = companies.find((c) => c.id === id);
    if (!target || companies.length <= 1) return;
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    if (selectedCompanyId === id) {
      const remaining = companies.filter((c) => c.id !== id);
      if (remaining[0]) setSelectedCompanyId(remaining[0].id);
    }
    addToast('Company removed', `${target.name} has been removed from this demo workspace.`, 'info');
  };

  const saveReport = (companyId: string, title?: string) => {
    const comp = companies.find((c) => c.id === companyId);
    if (!comp) return;
    const reportTitle = title || `Management Report — ${comp.reportingPeriod}`;
    const newReport: SavedReport = {
      id: `rep-${Date.now()}`,
      companyId: comp.id,
      companyName: comp.name,
      title: reportTitle,
      reportingPeriod: comp.reportingPeriod,
      figuresAsAt: comp.figuresAsAt,
      createdDate: '10 December 2026',
      status: 'Final',
      includesAiCommentary: comp.aiCommentary.addedToReport,
    };
    setSavedReports((prev) => [newReport, ...prev]);
    pushActivity(`${reportTitle} saved for ${comp.name}`, 'report');
    addToast('Report saved', `${reportTitle} added to Saved Reports.`);
  };

  const renameSavedReport = (id: string, newTitle: string) => {
    setSavedReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, title: newTitle } : r))
    );
    addToast('Report renamed', `Updated title to "${newTitle}".`);
  };

  const deleteSavedReport = (id: string) => {
    setSavedReports((prev) => prev.filter((r) => r.id !== id));
    addToast('Report deleted', 'Removed from your local report library.', 'info');
  };

  const importMonthlyFigures: AppContextType['importMonthlyFigures'] = ({
    companyId,
    reportingPeriod,
    figuresAsAt,
    fileName,
    recordsCount,
    revenueDelta = 12400,
    cashOverride,
  }) => {
    const comp = companies.find((c) => c.id === companyId);
    if (!comp) return;

    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== companyId) return c;
        const newRevenue = c.monthlyRevenue + revenueDelta;
        const newExpenses = c.monthlyExpenses + Math.round(revenueDelta * 0.45);
        const newOpProfit = newRevenue - newExpenses;
        const newCash = cashOverride ?? c.cashBalance + Math.round(newOpProfit * 0.6);

        return {
          ...c,
          reportingPeriod,
          figuresAsAt,
          latestReportDate: '10 December 2026',
          status: 'Report ready',
          monthlyRevenue: newRevenue,
          monthlyExpenses: newExpenses,
          operatingProfit: newOpProfit,
          cashBalance: newCash,
          history: [
            ...c.history.slice(1),
            {
              month: reportingPeriod.slice(0, 3) + ' ' + reportingPeriod.slice(-2),
              revenue: newRevenue,
              expenses: newExpenses,
              operatingProfit: newOpProfit,
              cashBalance: newCash,
            },
          ],
          balanceSheet: {
            ...c.balanceSheet,
            assets: {
              ...c.balanceSheet.assets,
              cashAndEquivalents: newCash,
            },
          },
          cashFlow: {
            ...c.cashFlow,
            openingCash: c.cashBalance,
            closingCash: newCash,
            operatingActivities: newCash - c.cashBalance + 8000,
          },
        };
      })
    );

    const newImport: ImportRecord = {
      id: `imp-${Date.now()}`,
      fileName,
      companyId: comp.id,
      companyName: comp.name,
      reportingPeriod,
      figuresAsAt,
      uploadDate: 'Just now',
      recordsImported: recordsCount,
      status: 'Completed',
      uploadedBy: currentUser?.name ?? 'Alex Mercer',
    };
    setImports((prev) => [newImport, ...prev]);
    pushActivity(`Monthly figures uploaded for ${comp.name} (${reportingPeriod})`, 'import');
    addToast(
      'Figures imported',
      `${reportingPeriod} figures loaded for ${comp.name} (as at ${figuresAsAt}).`
    );
  };

  const generateAiCommentary = (companyId: string) => {
    const comp = companies.find((c) => c.id === companyId);
    if (!comp) return { ok: false, error: 'Company not found.' };
    if (comp.aiUsed >= comp.aiAllowance) {
      return {
        ok: false,
        error: `Monthly AI allowance (${comp.aiAllowance} analyses) reached for ${comp.name}.`,
      };
    }

    const revChange = ((comp.monthlyRevenue - comp.pnl.previous.revenueTotal) / comp.pnl.previous.revenueTotal) * 100;
    const commentary: AICommentary = {
      generatedAt: 'Just now',
      performanceOverview: `Revenue for ${comp.reportingPeriod} reached £${comp.monthlyRevenue.toLocaleString('en-GB')} (${revChange >= 0 ? '+' : ''}${revChange.toFixed(1)}% vs prior period), with operating profit at £${comp.operatingProfit.toLocaleString('en-GB')}.`,
      whatNeedsAttention: `Total operating costs stand at £${comp.monthlyExpenses.toLocaleString('en-GB')}. Monitor direct delivery and staffing ratios to preserve operating margin.`,
      cashPosition: `Closing cash balance is £${comp.cashBalance.toLocaleString('en-GB')} as at ${comp.figuresAsAt}, with £${comp.accountsReceivable.toLocaleString('en-GB')} in accounts receivable.`,
      suggestedActions: [
        `Review top 3 overdue debtor balances totalling £${Math.round(comp.accountsReceivable * 0.35).toLocaleString('en-GB')}.`,
        `Compare ${comp.reportingPeriod} actuals against Q4 budget targets.`,
        'Share finalised management pack with client stakeholders.',
      ],
      addedToReport: comp.aiCommentary.addedToReport,
    };

    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? { ...c, aiUsed: c.aiUsed + 1, aiCommentary: commentary }
          : c
      )
    );
    pushActivity(`AI commentary generated for ${comp.name}`, 'ai');
    addToast('Commentary generated', `Simulated analysis updated for ${comp.name}.`);
    return { ok: true };
  };

  const toggleAddCommentaryToReport = (companyId: string) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? {
              ...c,
              aiCommentary: {
                ...c.aiCommentary,
                addedToReport: !c.aiCommentary.addedToReport,
              },
            }
          : c
      )
    );
    addToast('Report updated', 'AI commentary inclusion toggled for this management report.');
  };

  const updateAiAllowance = (companyId: string, allowance: number) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === companyId ? { ...c, aiAllowance: allowance } : c))
    );
    addToast('Allowance updated', `Monthly AI allowance set to ${allowance} analyses.`);
  };

  const resetAiUsage = (companyId: string) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === companyId ? { ...c, aiUsed: 0 } : c))
    );
    addToast('Usage reset', 'Demo AI usage counter reset to 0.');
  };

  const addUser: AppContextType['addUser'] = (input) => {
    const newUser: User = {
      ...input,
      id: `usr-${Date.now()}`,
      lastActive: 'Just invited',
    };
    setUsers((prev) => [...prev, newUser]);
    const compName = companies.find((c) => c.id === input.assignedCompanyId)?.name ?? 'All companies';
    pushActivity(`User ${input.name} invited (${compName})`, 'user');
    addToast('User invited', `${input.name} added to the user directory.`);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
    addToast('User updated', 'Account details saved.');
  };

  const removeUser = (id: string) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (target) {
      addToast('User removed', `${target.name} no longer has access.`, 'info');
    }
  };

  const updateCurrentUser = (updates: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    addToast('Profile updated', 'Your account settings have been saved.');
  };

  const updateNotifications = (updates: Partial<AppContextType['notifications']>) => {
    setNotifications((prev: AppContextType['notifications']) => ({ ...prev, ...updates }));
    addToast('Preferences saved', 'Notification settings updated.');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCompanies(SEEDED_COMPANIES);
    setSelectedCompanyId(SEEDED_COMPANIES[0].id);
    setSavedReports(SEEDED_SAVED_REPORTS);
    setUsers(SEEDED_USERS);
    setImports(SEEDED_IMPORTS);
    setActivity(SEEDED_ACTIVITY);
    addToast('Demo reset', 'All seeded financial figures and records have been restored.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        pendingMfaUser,
        selectedCompanyId,
        selectedCompany,
        companies,
        savedReports,
        users,
        imports,
        activity,
        toasts,
        notifications,
        login,
        completeMfa,
        cancelMfa,
        logout,
        setSelectedCompanyId,
        addToast,
        dismissToast,
        addCompany,
        deleteCompany,
        saveReport,
        renameSavedReport,
        deleteSavedReport,
        importMonthlyFigures,
        generateAiCommentary,
        toggleAddCommentaryToReport,
        updateAiAllowance,
        resetAiUsage,
        addUser,
        updateUser,
        removeUser,
        updateCurrentUser,
        updateNotifications,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
