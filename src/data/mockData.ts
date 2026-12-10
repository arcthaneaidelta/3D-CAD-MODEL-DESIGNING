import type {
  ActivityItem,
  Company,
  ImportRecord,
  SavedReport,
  User,
} from '../types/finsario';

export const SEEDED_COMPANIES: Company[] = [
  {
    id: 'alder-finch',
    name: 'Alder & Finch Group',
    industry: 'Professional services',
    currency: 'GBP',
    financialYearEnd: '31 March',
    contactEmail: 'finance@alderfinch.co.uk',
    reportingFrequency: 'Monthly',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    latestReportDate: '10 December 2026',
    status: 'Report ready',
    monthlyRevenue: 248500,
    monthlyExpenses: 192300,
    operatingProfit: 56200,
    cashBalance: 184750,
    accountsReceivable: 72400,
    accountsPayable: 48900,
    history: [
      { month: 'Dec 25', revenue: 198400, expenses: 162100, operatingProfit: 36300, cashBalance: 132000 },
      { month: 'Jan 26', revenue: 204200, expenses: 165800, operatingProfit: 38400, cashBalance: 138400 },
      { month: 'Feb 26', revenue: 211000, expenses: 169500, operatingProfit: 41500, cashBalance: 142900 },
      { month: 'Mar 26', revenue: 218600, expenses: 173200, operatingProfit: 45400, cashBalance: 148200 },
      { month: 'Apr 26', revenue: 214900, expenses: 171400, operatingProfit: 43500, cashBalance: 151600 },
      { month: 'May 26', revenue: 221500, expenses: 175900, operatingProfit: 45600, cashBalance: 155800 },
      { month: 'Jun 26', revenue: 226800, expenses: 178400, operatingProfit: 48400, cashBalance: 161200 },
      { month: 'Jul 26', revenue: 223400, expenses: 177100, operatingProfit: 46300, cashBalance: 163900 },
      { month: 'Aug 26', revenue: 219800, expenses: 176200, operatingProfit: 43600, cashBalance: 166400 },
      { month: 'Sep 26', revenue: 231200, expenses: 181500, operatingProfit: 49700, cashBalance: 171800 },
      { month: 'Oct 26', revenue: 229200, expenses: 182900, operatingProfit: 46300, cashBalance: 174200 },
      { month: 'Nov 26', revenue: 248500, expenses: 192300, operatingProfit: 56200, cashBalance: 184750 },
    ],
    pnl: {
      revenue: {
        consultingOrSales: 164200,
        recurringServices: 76800,
        otherIncome: 7500,
      },
      directCosts: {
        contractorOrMaterials: 42600,
        projectDelivery: 18400,
        otherDirect: 4200,
      },
      operatingExpenses: {
        salaries: 84500,
        rent: 12800,
        software: 8400,
        marketing: 6900,
        professionalFees: 8200,
        administrative: 6300,
      },
      interestAndFinance: 1400,
      tax: 10960,
      previous: {
        revenueTotal: 229200,
        directCostsTotal: 61400,
        grossProfit: 167800,
        operatingExpensesTotal: 121500,
        operatingProfit: 46300,
        netProfit: 36100,
      },
    },
    balanceSheet: {
      // Total Assets: 184750 + 72400 + 0 + 142850 = 400,000
      assets: {
        cashAndEquivalents: 184750,
        accountsReceivable: 72400,
        inventory: 0,
        fixedAssets: 142850,
      },
      // Total Liabilities: 48900 + 24000 + 65000 = 137,900
      liabilities: {
        accountsPayable: 48900,
        shortTermLoans: 24000,
        longTermDebt: 65000,
      },
      // Total Equity: 50000 + 212100 = 262,100 -> 137,900 + 262,100 = 400,000
      equity: {
        shareCapital: 50000,
        retainedEarnings: 212100,
      },
    },
    cashFlow: {
      // 174,200 + 24,550 - 8,000 - 6,000 = 184,750
      operatingActivities: 24550,
      investingActivities: -8000,
      financingActivities: -6000,
      openingCash: 174200,
      closingCash: 184750,
      explanation:
        'Operating cash inflow of £24,550 was driven by strong consulting collections, partially offset by £8,000 in office equipment upgrades and £6,000 in scheduled loan repayments.',
    },
    debtors: [
      { id: 'af-d1', customer: 'Harbourstone Capital', invoiceNumber: 'INV-2041', invoiceDate: '12 Nov 2026', dueDate: '12 Dec 2026', amount: 24800, daysOverdue: 0, status: 'Current' },
      { id: 'af-d2', customer: 'Bramwell & Partners', invoiceNumber: 'INV-2034', invoiceDate: '02 Nov 2026', dueDate: '02 Dec 2026', amount: 18400, daysOverdue: 0, status: 'Current' },
      { id: 'af-d3', customer: 'Kensington Estates', invoiceNumber: 'INV-2019', invoiceDate: '15 Oct 2026', dueDate: '14 Nov 2026', amount: 14200, daysOverdue: 16, status: '1-30 days' },
      { id: 'af-d4', customer: 'Meridian Logistics', invoiceNumber: 'INV-1998', invoiceDate: '20 Sep 2026', dueDate: '20 Oct 2026', amount: 9600, daysOverdue: 41, status: '31-60 days' },
      { id: 'af-d5', customer: 'Oakridge Holdings', invoiceNumber: 'INV-1972', invoiceDate: '12 Aug 2026', dueDate: '11 Sep 2026', amount: 5400, daysOverdue: 80, status: '61-90 days' },
    ],
    creditors: [
      { id: 'af-c1', supplier: 'Apex Cloud Infrastructure', invoiceNumber: 'SUP-8812', invoiceDate: '18 Nov 2026', dueDate: '18 Dec 2026', amount: 14200, daysOverdue: 0, status: 'Scheduled' },
      { id: 'af-c2', supplier: 'Thornton Legal LLP', invoiceNumber: 'SUP-8794', invoiceDate: '08 Nov 2026', dueDate: '08 Dec 2026', amount: 16800, daysOverdue: 0, status: 'Due soon' },
      { id: 'af-c3', supplier: 'City Office Properties', invoiceNumber: 'SUP-8761', invoiceDate: '01 Nov 2026', dueDate: '01 Dec 2026', amount: 12800, daysOverdue: 0, status: 'Scheduled' },
      { id: 'af-c4', supplier: 'Vanguard Recruitment', invoiceNumber: 'SUP-8720', invoiceDate: '14 Oct 2026', dueDate: '13 Nov 2026', amount: 5100, daysOverdue: 17, status: 'Overdue' },
    ],
    aiAllowance: 100,
    aiUsed: 36,
    aiCommentary: {
      generatedAt: '10 December 2026, 09:14',
      performanceOverview:
        'Revenue increased by 8.4% compared with October (£248,500 vs £229,200), supported by stronger consulting income and steady recurring retainer renewals.',
      whatNeedsAttention:
        'Operating expenses rose by 5.1% to £192,300, with additional staffing and contractor costs representing the largest movement.',
      cashPosition:
        'Closing cash remains healthy at £184,750, up £10,550 on the month. Accounts receivable stand at £72,400, with £15,000 aged beyond 30 days.',
      suggestedActions: [
        'Review contractor utilisation against Q4 consulting margins.',
        'Follow up on Meridian Logistics (£9,600) and Oakridge Holdings (£5,400) overdue balances.',
        'Maintain current cash reserve ahead of Q1 corporation tax instalment.',
      ],
      addedToReport: true,
    },
  },
  {
    id: 'northstar-mfg',
    name: 'Northstar Manufacturing',
    industry: 'Manufacturing',
    currency: 'GBP',
    financialYearEnd: '31 December',
    contactEmail: 'accounts@northstarmfg.co.uk',
    reportingFrequency: 'Monthly',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    latestReportDate: '09 December 2026',
    status: 'Up to date',
    monthlyRevenue: 412800,
    monthlyExpenses: 351400,
    operatingProfit: 61400,
    cashBalance: 226300,
    accountsReceivable: 119600,
    accountsPayable: 94200,
    history: [
      { month: 'Dec 25', revenue: 368000, expenses: 319000, operatingProfit: 49000, cashBalance: 178000 },
      { month: 'Jan 26', revenue: 374500, expenses: 322400, operatingProfit: 52100, cashBalance: 184200 },
      { month: 'Feb 26', revenue: 381200, expenses: 327800, operatingProfit: 53400, cashBalance: 189600 },
      { month: 'Mar 26', revenue: 389000, expenses: 332100, operatingProfit: 56900, cashBalance: 194500 },
      { month: 'Apr 26', revenue: 384600, expenses: 330200, operatingProfit: 54400, cashBalance: 198100 },
      { month: 'May 26', revenue: 392400, expenses: 335900, operatingProfit: 56500, cashBalance: 202400 },
      { month: 'Jun 26', revenue: 398100, expenses: 339400, operatingProfit: 58700, cashBalance: 207900 },
      { month: 'Jul 26', revenue: 395000, expenses: 338200, operatingProfit: 56800, cashBalance: 211200 },
      { month: 'Aug 26', revenue: 388400, expenses: 334100, operatingProfit: 54300, cashBalance: 213800 },
      { month: 'Sep 26', revenue: 401200, expenses: 342800, operatingProfit: 58400, cashBalance: 218400 },
      { month: 'Oct 26', revenue: 404600, expenses: 345200, operatingProfit: 59400, cashBalance: 221100 },
      { month: 'Nov 26', revenue: 412800, expenses: 351400, operatingProfit: 61400, cashBalance: 226300 },
    ],
    pnl: {
      revenue: {
        consultingOrSales: 358400,
        recurringServices: 46200,
        otherIncome: 8200,
      },
      directCosts: {
        contractorOrMaterials: 168400,
        projectDelivery: 44200,
        otherDirect: 16800,
      },
      operatingExpenses: {
        salaries: 68200,
        rent: 22400,
        software: 6100,
        marketing: 5400,
        professionalFees: 9800,
        administrative: 10100,
      },
      interestAndFinance: 3800,
      tax: 11520,
      previous: {
        revenueTotal: 404600,
        directCostsTotal: 224100,
        grossProfit: 180500,
        operatingExpensesTotal: 121100,
        operatingProfit: 59400,
        netProfit: 44200,
      },
    },
    balanceSheet: {
      // Total Assets: 226300 + 119600 + 148500 + 385600 = 880,000
      assets: {
        cashAndEquivalents: 226300,
        accountsReceivable: 119600,
        inventory: 148500,
        fixedAssets: 385600,
      },
      // Total Liabilities: 94200 + 52000 + 185000 = 331,200
      liabilities: {
        accountsPayable: 94200,
        shortTermLoans: 52000,
        longTermDebt: 185000,
      },
      // Total Equity: 150000 + 398800 = 548,800 -> 331,200 + 548,800 = 880,000
      equity: {
        shareCapital: 150000,
        retainedEarnings: 398800,
      },
    },
    cashFlow: {
      // 221,100 + 34,200 - 19,000 - 10,000 = 226,300
      operatingActivities: 34200,
      investingActivities: -19000,
      financingActivities: -10000,
      openingCash: 221100,
      closingCash: 226300,
      explanation:
        'Strong operating cash generation of £34,200 funded £19,000 in CNC tooling upgrades and £10,000 in scheduled debt reduction.',
    },
    debtors: [
      { id: 'nm-d1', customer: 'Midlands Engineering Ltd', invoiceNumber: 'NM-4410', invoiceDate: '14 Nov 2026', dueDate: '14 Dec 2026', amount: 46200, daysOverdue: 0, status: 'Current' },
      { id: 'nm-d2', customer: 'Severn Valley Aerospace', invoiceNumber: 'NM-4398', invoiceDate: '05 Nov 2026', dueDate: '05 Dec 2026', amount: 34800, daysOverdue: 0, status: 'Current' },
      { id: 'nm-d3', customer: 'Pennine Industrial', invoiceNumber: 'NM-4372', invoiceDate: '18 Oct 2026', dueDate: '17 Nov 2026', amount: 22400, daysOverdue: 13, status: '1-30 days' },
      { id: 'nm-d4', customer: 'Clyde Components', invoiceNumber: 'NM-4340', invoiceDate: '22 Sep 2026', dueDate: '22 Oct 2026', amount: 16200, daysOverdue: 39, status: '31-60 days' },
    ],
    creditors: [
      { id: 'nm-c1', supplier: 'British Steel Alloys', invoiceNumber: 'BSA-902', invoiceDate: '19 Nov 2026', dueDate: '19 Dec 2026', amount: 42800, daysOverdue: 0, status: 'Scheduled' },
      { id: 'nm-c2', supplier: 'Northern Power Grid', invoiceNumber: 'NPG-331', invoiceDate: '10 Nov 2026', dueDate: '10 Dec 2026', amount: 18400, daysOverdue: 0, status: 'Due soon' },
      { id: 'nm-c3', supplier: 'Precision Tooling UK', invoiceNumber: 'PTU-514', invoiceDate: '04 Nov 2026', dueDate: '04 Dec 2026', amount: 21600, daysOverdue: 0, status: 'Scheduled' },
      { id: 'nm-c4', supplier: 'Freightline Haulage', invoiceNumber: 'FH-209', invoiceDate: '12 Oct 2026', dueDate: '11 Nov 2026', amount: 11400, daysOverdue: 19, status: 'Overdue' },
    ],
    aiAllowance: 100,
    aiUsed: 24,
    aiCommentary: {
      generatedAt: '09 December 2026, 16:40',
      performanceOverview:
        'Revenue grew 2.0% month-on-month to £412,800, with production output steady across core industrial contracts.',
      whatNeedsAttention:
        'Raw material and energy costs edged up 1.8%, keeping gross margin at 44.4%.',
      cashPosition:
        'Cash balance improved to £226,300 after funding £19,000 of capital equipment from operating cash flow.',
      suggestedActions: [
        'Lock in Q1 alloy supplier pricing to protect gross margin.',
        'Collect £16,200 overdue balance from Clyde Components.',
      ],
      addedToReport: false,
    },
  },
  {
    id: 'willow-co',
    name: 'Willow & Co.',
    industry: 'Retail',
    currency: 'GBP',
    financialYearEnd: '31 January',
    contactEmail: 'hello@willowandco.co.uk',
    reportingFrequency: 'Monthly',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    latestReportDate: '08 December 2026',
    status: 'Awaiting figures',
    monthlyRevenue: 136900,
    monthlyExpenses: 119700,
    operatingProfit: 17200,
    cashBalance: 83450,
    accountsReceivable: 26800,
    accountsPayable: 31600,
    history: [
      { month: 'Dec 25', revenue: 148200, expenses: 124500, operatingProfit: 23700, cashBalance: 79200 },
      { month: 'Jan 26', revenue: 112400, expenses: 104200, operatingProfit: 8200, cashBalance: 74100 },
      { month: 'Feb 26', revenue: 116800, expenses: 106900, operatingProfit: 9900, cashBalance: 75300 },
      { month: 'Mar 26', revenue: 121500, expenses: 109400, operatingProfit: 12100, cashBalance: 76800 },
      { month: 'Apr 26', revenue: 124900, expenses: 111200, operatingProfit: 13700, cashBalance: 78100 },
      { month: 'May 26', revenue: 127200, expenses: 112800, operatingProfit: 14400, cashBalance: 79400 },
      { month: 'Jun 26', revenue: 129600, expenses: 114100, operatingProfit: 15500, cashBalance: 80600 },
      { month: 'Jul 26', revenue: 125400, expenses: 112000, operatingProfit: 13400, cashBalance: 80100 },
      { month: 'Aug 26', revenue: 123800, expenses: 111500, operatingProfit: 12300, cashBalance: 79800 },
      { month: 'Sep 26', revenue: 130200, expenses: 115400, operatingProfit: 14800, cashBalance: 81200 },
      { month: 'Oct 26', revenue: 132400, expenses: 116800, operatingProfit: 15600, cashBalance: 81900 },
      { month: 'Nov 26', revenue: 136900, expenses: 119700, operatingProfit: 17200, cashBalance: 83450 },
    ],
    pnl: {
      revenue: {
        consultingOrSales: 118400,
        recurringServices: 15200,
        otherIncome: 3300,
      },
      directCosts: {
        contractorOrMaterials: 58200,
        projectDelivery: 8400,
        otherDirect: 3100,
      },
      operatingExpenses: {
        salaries: 26400,
        rent: 11200,
        software: 2900,
        marketing: 4600,
        professionalFees: 2400,
        administrative: 2500,
      },
      interestAndFinance: 650,
      tax: 3310,
      previous: {
        revenueTotal: 132400,
        directCostsTotal: 67900,
        grossProfit: 64500,
        operatingExpensesTotal: 48900,
        operatingProfit: 15600,
        netProfit: 12100,
      },
    },
    balanceSheet: {
      // Total Assets: 83450 + 26800 + 64250 + 75500 = 250,000
      assets: {
        cashAndEquivalents: 83450,
        accountsReceivable: 26800,
        inventory: 64250,
        fixedAssets: 75500,
      },
      // Total Liabilities: 31600 + 12000 + 38000 = 81,600
      liabilities: {
        accountsPayable: 31600,
        shortTermLoans: 12000,
        longTermDebt: 38000,
      },
      // Total Equity: 25000 + 143400 = 168,400 -> 81,600 + 168,400 = 250,000
      equity: {
        shareCapital: 25000,
        retainedEarnings: 143400,
      },
    },
    cashFlow: {
      // 81,900 + 6,550 - 3,000 - 2,000 = 83,450
      operatingActivities: 6550,
      investingActivities: -3000,
      financingActivities: -2000,
      openingCash: 81900,
      closingCash: 83450,
      explanation:
        'Seasonal inventory build ahead of December trading moderated operating cash inflow to £6,550, leaving closing cash at £83,450.',
    },
    debtors: [
      { id: 'wc-d1', customer: 'Cotswold Boutique', invoiceNumber: 'WC-1082', invoiceDate: '16 Nov 2026', dueDate: '16 Dec 2026', amount: 12400, daysOverdue: 0, status: 'Current' },
      { id: 'wc-d2', customer: 'Bath Homeware Ltd', invoiceNumber: 'WC-1071', invoiceDate: '04 Nov 2026', dueDate: '04 Dec 2026', amount: 8900, daysOverdue: 0, status: 'Current' },
      { id: 'wc-d3', customer: 'Stratford Gift Co', invoiceNumber: 'WC-1055', invoiceDate: '19 Oct 2026', dueDate: '18 Nov 2026', amount: 5500, daysOverdue: 12, status: '1-30 days' },
    ],
    creditors: [
      { id: 'wc-c1', supplier: 'Artisan Textiles Ltd', invoiceNumber: 'AT-441', invoiceDate: '15 Nov 2026', dueDate: '15 Dec 2026', amount: 18400, daysOverdue: 0, status: 'Scheduled' },
      { id: 'wc-c2', supplier: 'High Street Properties', invoiceNumber: 'HSP-119', invoiceDate: '01 Nov 2026', dueDate: '01 Dec 2026', amount: 11200, daysOverdue: 0, status: 'Due soon' },
      { id: 'wc-c3', supplier: 'Swift Parcel Couriers', invoiceNumber: 'SPC-882', invoiceDate: '25 Oct 2026', dueDate: '24 Nov 2026', amount: 2000, daysOverdue: 6, status: 'Overdue' },
    ],
    aiAllowance: 50,
    aiUsed: 14,
    aiCommentary: {
      generatedAt: '08 December 2026, 11:20',
      performanceOverview:
        'Retail and wholesale revenue rose 3.4% to £136,900 as early festive demand picked up.',
      whatNeedsAttention:
        'Inventory rose to £64,250 ahead of December; monitor post-holiday sell-through.',
      cashPosition:
        'Cash remains solid at £83,450, comfortably covering short-term payables of £31,600.',
      suggestedActions: [
        'Track weekly December sell-through to avoid excess January stock.',
        'Settle Swift Parcel Couriers (£2,000) overdue invoice.',
      ],
      addedToReport: false,
    },
  },
];

export const SEEDED_SAVED_REPORTS: SavedReport[] = [
  {
    id: 'rep-1',
    companyId: 'alder-finch',
    companyName: 'Alder & Finch Group',
    title: 'Management Report — November 2026',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    createdDate: '10 December 2026',
    status: 'Final',
    includesAiCommentary: true,
  },
  {
    id: 'rep-2',
    companyId: 'northstar-mfg',
    companyName: 'Northstar Manufacturing',
    title: 'Management Report — November 2026',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    createdDate: '09 December 2026',
    status: 'Shared',
    includesAiCommentary: false,
  },
  {
    id: 'rep-3',
    companyId: 'willow-co',
    companyName: 'Willow & Co.',
    title: 'Management Report — October 2026',
    reportingPeriod: 'October 2026',
    figuresAsAt: '31 October 2026',
    createdDate: '08 November 2026',
    status: 'Final',
    includesAiCommentary: true,
  },
];

export const SEEDED_USERS: User[] = [
  {
    id: 'usr-admin',
    name: 'Alex Mercer',
    email: 'admin@finsario.demo',
    role: 'admin',
    assignedCompanyId: null,
    status: 'Active',
    mfaEnabled: true,
    lastActive: '10 Dec 2026, 09:42',
  },
  {
    id: 'usr-client-1',
    name: 'Claire Bennett',
    email: 'client@finsario.demo',
    role: 'client',
    assignedCompanyId: 'alder-finch',
    status: 'Active',
    mfaEnabled: false,
    lastActive: '10 Dec 2026, 08:15',
  },
  {
    id: 'usr-client-2',
    name: 'David Thornton',
    email: 'd.thornton@northstarmfg.co.uk',
    role: 'client',
    assignedCompanyId: 'northstar-mfg',
    status: 'Active',
    mfaEnabled: true,
    lastActive: '09 Dec 2026, 17:05',
  },
  {
    id: 'usr-client-3',
    name: 'Sophie Lin',
    email: 'sophie@willowandco.co.uk',
    role: 'client',
    assignedCompanyId: 'willow-co',
    status: 'Invited',
    mfaEnabled: false,
    lastActive: 'Pending acceptance',
  },
];

export const SEEDED_IMPORTS: ImportRecord[] = [
  {
    id: 'imp-1',
    fileName: 'alder_finch_nov_2026.csv',
    companyId: 'alder-finch',
    companyName: 'Alder & Finch Group',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    uploadDate: '10 Dec 2026, 09:05',
    recordsImported: 42,
    status: 'Completed',
    uploadedBy: 'Alex Mercer',
  },
  {
    id: 'imp-2',
    fileName: 'northstar_nov_2026.csv',
    companyId: 'northstar-mfg',
    companyName: 'Northstar Manufacturing',
    reportingPeriod: 'November 2026',
    figuresAsAt: '30 November 2026',
    uploadDate: '09 Dec 2026, 16:30',
    recordsImported: 58,
    status: 'Completed',
    uploadedBy: 'Alex Mercer',
  },
  {
    id: 'imp-3',
    fileName: 'willow_oct_2026.csv',
    companyId: 'willow-co',
    companyName: 'Willow & Co.',
    reportingPeriod: 'October 2026',
    figuresAsAt: '31 October 2026',
    uploadDate: '07 Nov 2026, 14:12',
    recordsImported: 31,
    status: 'Completed',
    uploadedBy: 'Alex Mercer',
  },
];

export const SEEDED_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    message: 'November report generated for Alder & Finch Group',
    timestamp: '10 Dec 2026, 09:15',
    type: 'report',
  },
  {
    id: 'act-2',
    message: 'AI commentary generated for Alder & Finch Group',
    timestamp: '10 Dec 2026, 09:14',
    type: 'ai',
  },
  {
    id: 'act-3',
    message: 'Monthly figures uploaded for Northstar Manufacturing',
    timestamp: '09 Dec 2026, 16:30',
    type: 'import',
  },
  {
    id: 'act-4',
    message: 'Client user invited to Willow & Co.',
    timestamp: '08 Dec 2026, 11:45',
    type: 'user',
  },
  {
    id: 'act-5',
    message: 'Management Report — November 2026 saved for Northstar Manufacturing',
    timestamp: '08 Dec 2026, 10:20',
    type: 'report',
  },
];

export const SAMPLE_CSV_CONTENT = `Account code,Account name,Category,Amount,Reporting period,Company
4000,Consulting revenue,Revenue,172500,December 2026,Northstar Manufacturing
4100,Recurring services,Revenue,48500,December 2026,Northstar Manufacturing
4200,Other income,Revenue,9200,December 2026,Northstar Manufacturing
5000,Materials and contractors,Direct costs,171200,December 2026,Northstar Manufacturing
6000,Salaries and wages,Operating expenses,70400,December 2026,Northstar Manufacturing
6100,Facility rent,Operating expenses,22400,December 2026,Northstar Manufacturing
6200,Software and systems,Operating expenses,6300,December 2026,Northstar Manufacturing
1000,Cash at bank,Balance sheet,239400,December 2026,Northstar Manufacturing`;
