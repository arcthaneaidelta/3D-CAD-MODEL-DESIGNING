export type UserRole = 'admin' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  assignedCompanyId: string | null; // null for admin (all companies)
  status: 'Active' | 'Invited' | 'Suspended';
  mfaEnabled: boolean;
  lastActive: string;
}

export interface MonthlyTrendPoint {
  month: string;
  revenue: number;
  expenses: number;
  operatingProfit: number;
  cashBalance: number;
}

export interface PnLData {
  revenue: {
    consultingOrSales: number;
    recurringServices: number;
    otherIncome: number;
  };
  directCosts: {
    contractorOrMaterials: number;
    projectDelivery: number;
    otherDirect: number;
  };
  operatingExpenses: {
    salaries: number;
    rent: number;
    software: number;
    marketing: number;
    professionalFees: number;
    administrative: number;
  };
  interestAndFinance: number;
  tax: number;
  previous: {
    revenueTotal: number;
    directCostsTotal: number;
    grossProfit: number;
    operatingExpensesTotal: number;
    operatingProfit: number;
    netProfit: number;
  };
}

export interface BalanceSheetData {
  assets: {
    cashAndEquivalents: number;
    accountsReceivable: number;
    inventory: number;
    fixedAssets: number;
  };
  liabilities: {
    accountsPayable: number;
    shortTermLoans: number;
    longTermDebt: number;
  };
  equity: {
    shareCapital: number;
    retainedEarnings: number;
  };
}

export interface CashFlowData {
  operatingActivities: number;
  investingActivities: number;
  financingActivities: number;
  openingCash: number;
  closingCash: number;
  explanation: string;
}

export interface DebtorRecord {
  id: string;
  customer: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  daysOverdue: number;
  status: 'Current' | '1-30 days' | '31-60 days' | '61-90 days' | 'Over 90 days';
}

export interface CreditorRecord {
  id: string;
  supplier: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  daysOverdue: number;
  status: 'Scheduled' | 'Due soon' | 'Overdue' | 'Paid';
}

export interface AICommentary {
  generatedAt: string;
  performanceOverview: string;
  whatNeedsAttention: string;
  cashPosition: string;
  suggestedActions: string[];
  addedToReport: boolean;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  currency: string;
  financialYearEnd: string;
  contactEmail: string;
  reportingFrequency: 'Monthly' | 'Quarterly';
  reportingPeriod: string;
  figuresAsAt: string;
  latestReportDate: string;
  status: 'Up to date' | 'Report ready' | 'Awaiting figures';
  monthlyRevenue: number;
  monthlyExpenses: number;
  operatingProfit: number;
  cashBalance: number;
  accountsReceivable: number;
  accountsPayable: number;
  history: MonthlyTrendPoint[];
  pnl: PnLData;
  balanceSheet: BalanceSheetData;
  cashFlow: CashFlowData;
  debtors: DebtorRecord[];
  creditors: CreditorRecord[];
  aiAllowance: number;
  aiUsed: number;
  aiCommentary: AICommentary;
}

export interface SavedReport {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  reportingPeriod: string;
  figuresAsAt: string;
  createdDate: string;
  status: 'Final' | 'Draft' | 'Shared';
  includesAiCommentary: boolean;
}

export interface ImportRecord {
  id: string;
  fileName: string;
  companyId: string;
  companyName: string;
  reportingPeriod: string;
  figuresAsAt: string;
  uploadDate: string;
  recordsImported: number;
  status: 'Completed' | 'Completed with warnings';
  uploadedBy: string;
}

export interface ActivityItem {
  id: string;
  message: string;
  timestamp: string;
  type: 'report' | 'import' | 'user' | 'ai';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info';
}
