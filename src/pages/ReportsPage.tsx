import React, { useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  Printer,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { calcVariance, formatCurrency, formatPercent, formatRatio } from '../utils/formatters';

type ReportTab =
  | 'summary'
  | 'pnl'
  | 'balance'
  | 'cashflow'
  | 'debtors'
  | 'creditors'
  | 'ratios'
  | 'ai';

export const ReportsPage: React.FC = () => {
  const { selectedCompany, saveReport, generateAiCommentary, toggleAddCommentaryToReport, addToast } =
    useApp();
  const [activeTab, setActiveTab] = useState<ReportTab>('summary');
  const [debtorFilter, setDebtorFilter] = useState<'All' | 'Current' | 'Overdue'>('All');
  const [creditorFilter, setCreditorFilter] = useState<'All' | 'Scheduled' | 'Overdue'>('All');
  const [selectedRatio, setSelectedRatio] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const c = selectedCompany;
  const pnl = c.pnl;

  const revTotal =
    pnl.revenue.consultingOrSales + pnl.revenue.recurringServices + pnl.revenue.otherIncome;
  const directTotal =
    pnl.directCosts.contractorOrMaterials +
    pnl.directCosts.projectDelivery +
    pnl.directCosts.otherDirect;
  const grossProfit = revTotal - directTotal;
  const opExTotal =
    pnl.operatingExpenses.salaries +
    pnl.operatingExpenses.rent +
    pnl.operatingExpenses.software +
    pnl.operatingExpenses.marketing +
    pnl.operatingExpenses.professionalFees +
    pnl.operatingExpenses.administrative;
  const opProfit = grossProfit - opExTotal;
  const netProfit = opProfit - pnl.interestAndFinance - pnl.tax;

  const bs = c.balanceSheet;
  const totalAssets =
    bs.assets.cashAndEquivalents +
    bs.assets.accountsReceivable +
    bs.assets.inventory +
    bs.assets.fixedAssets;
  const totalLiabilities =
    bs.liabilities.accountsPayable + bs.liabilities.shortTermLoans + bs.liabilities.longTermDebt;
  const totalEquity = bs.equity.shareCapital + bs.equity.retainedEarnings;

  const grossMargin = (grossProfit / revTotal) * 100;
  const opMargin = (opProfit / revTotal) * 100;
  const netMargin = (netProfit / revTotal) * 100;
  const currentAssets = bs.assets.cashAndEquivalents + bs.assets.accountsReceivable + bs.assets.inventory;
  const currentLiabilities = bs.liabilities.accountsPayable + bs.liabilities.shortTermLoans;
  const currentRatio = currentAssets / currentLiabilities;
  const quickRatio = (bs.assets.cashAndEquivalents + bs.assets.accountsReceivable) / currentLiabilities;
  const debtToEquity = totalLiabilities / totalEquity;

  const filteredDebtors = c.debtors.filter((d) => {
    if (debtorFilter === 'Current') return d.daysOverdue === 0;
    if (debtorFilter === 'Overdue') return d.daysOverdue > 0;
    return true;
  });

  const filteredCreditors = c.creditors.filter((cr) => {
    if (creditorFilter === 'Scheduled') return cr.daysOverdue === 0;
    if (creditorFilter === 'Overdue') return cr.daysOverdue > 0;
    return true;
  });

  const tabs: { id: ReportTab; label: string }[] = [
    { id: 'summary', label: 'Executive summary' },
    { id: 'pnl', label: 'Profit & Loss' },
    { id: 'balance', label: 'Balance Sheet' },
    { id: 'cashflow', label: 'Cash Flow' },
    { id: 'debtors', label: 'Debtors' },
    { id: 'creditors', label: 'Creditors' },
    { id: 'ratios', label: 'Financial ratios' },
    { id: 'ai', label: 'AI commentary' },
  ];

  const handlePrintOrPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Report Header */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#29463C]">
                {c.name}
              </span>
              <span className="px-2.5 py-0.5 rounded-[5px] bg-[#ECEDE6] text-[#29463C] text-xs font-mono-num font-medium">
                Figures as at {c.figuresAsAt}
              </span>
            </div>
            <h1 className="font-serif-display text-2xl sm:text-3xl text-[#252B28]">
              Management Report — {c.reportingPeriod}
            </h1>
            <p className="text-xs text-[#777D75] mt-1">
              Generated on: {c.latestReportDate} · Currency: {c.currency}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              onClick={() => saveReport(c.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              Save report
            </button>
            <button
              onClick={handlePrintOrPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
            <button
              onClick={handlePrintOrPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              onClick={() => {
                setShareCopied(false);
                setShareOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share preview
            </button>
          </div>
        </div>

        {/* Report Navigation Tabs */}
        <div className="mt-6 pt-4 border-t border-[#DDE1D9] flex items-center gap-1.5 overflow-x-auto no-print">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 rounded-[7px] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#29463C] text-[#FFFDF9]'
                  : 'text-[#777D75] hover:text-[#252B28] hover:bg-[#ECEDE6]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Executive Summary */}
      {activeTab === 'summary' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: 'Revenue', current: revTotal, prev: pnl.previous.revenueTotal },
              { label: 'Gross Profit', current: grossProfit, prev: pnl.previous.grossProfit },
              { label: 'Operating Expenses', current: opExTotal, prev: pnl.previous.operatingExpensesTotal },
              { label: 'Operating Profit', current: opProfit, prev: pnl.previous.operatingProfit },
              { label: 'Net Profit', current: netProfit, prev: pnl.previous.netProfit },
              { label: 'Cash Balance', current: c.cashBalance, prev: c.cashFlow.openingCash },
            ].map((m) => {
              const { pct } = calcVariance(m.current, m.prev);
              return (
                <div
                  key={m.label}
                  className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-4 sm:p-5"
                >
                  <p className="text-xs text-[#777D75]">{m.label}</p>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-[#252B28] mt-1">
                    {formatCurrency(m.current, c.currency)}
                  </p>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-[#777D75] font-mono-num">
                      Prior: {formatCurrency(m.prev, c.currency)}
                    </span>
                    <span
                      className={`font-mono-num font-medium ${
                        pct >= 0 ? 'text-[#527B60]' : 'text-[#B46E60]'
                      }`}
                    >
                      {formatPercent(pct)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
            <h2 className="font-semibold text-base text-[#252B28] mb-4">
              Revenue, Expenses &amp; Operating Profit (6 Months)
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={c.history.slice(-6)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DDE1D9" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#777D75' }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#777D75' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `£${Math.round(v / 1000)}k`}
                  />
                  <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0), c.currency)} />
                  <Bar dataKey="revenue" name="Revenue" fill="#29463C" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" name="Expenses" fill="#879A88" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="operatingProfit" name="Operating Profit" fill="#B18B5E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
            <h2 className="font-semibold text-base text-[#252B28] mb-2">
              Management Summary ({c.reportingPeriod})
            </h2>
            <p className="text-sm text-[#777D75] leading-relaxed mb-4">
              {c.aiCommentary.performanceOverview} {c.aiCommentary.whatNeedsAttention}
            </p>
            <ul className="space-y-1.5 text-xs text-[#252B28] list-disc pl-4">
              {c.aiCommentary.suggestedActions.map((act, i) => (
                <li key={i}>{act}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 2. Profit & Loss */}
      {activeTab === 'pnl' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 overflow-x-auto">
          <table className="w-full text-sm min-w-[540px]">
            <thead>
              <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                <th className="pb-3 font-medium">Account</th>
                <th className="pb-3 font-medium text-right">Current ({c.reportingPeriod})</th>
                <th className="pb-3 font-medium text-right">Prior Period</th>
                <th className="pb-3 font-medium text-right">Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE1D9]/60 font-mono-num">
              <tr className="bg-[#F6F5F0] font-sans font-semibold text-xs uppercase text-[#777D75]">
                <td colSpan={4} className="py-2 px-2">Revenue</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans">Core Sales / Consulting</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.revenue.consultingOrSales, c.currency)}</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans">Recurring Services</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.revenue.recurringServices, c.currency)}</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans">Other Income</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.revenue.otherIncome, c.currency)}</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
              </tr>
              <tr className="font-semibold bg-[#F6F5F0]/60">
                <td className="py-2.5 font-sans">Total Revenue</td>
                <td className="py-2.5 text-right">{formatCurrency(revTotal, c.currency)}</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.previous.revenueTotal, c.currency)}</td>
                <td className="py-2.5 text-right text-[#527B60]">
                  {formatPercent(calcVariance(revTotal, pnl.previous.revenueTotal).pct)}
                </td>
              </tr>
              <tr className="font-semibold">
                <td className="py-2.5 font-sans">Direct Costs</td>
                <td className="py-2.5 text-right">{formatCurrency(directTotal, c.currency)}</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.previous.directCostsTotal, c.currency)}</td>
                <td className="py-2.5 text-right">
                  {formatPercent(calcVariance(directTotal, pnl.previous.directCostsTotal).pct)}
                </td>
              </tr>
              <tr className="font-semibold text-[#29463C] bg-[#ECEDE6]/50">
                <td className="py-3 font-sans">Gross Profit</td>
                <td className="py-3 text-right">{formatCurrency(grossProfit, c.currency)}</td>
                <td className="py-3 text-right">{formatCurrency(pnl.previous.grossProfit, c.currency)}</td>
                <td className="py-3 text-right">
                  {formatPercent(calcVariance(grossProfit, pnl.previous.grossProfit).pct)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans">Operating Expenses (Total)</td>
                <td className="py-2.5 text-right">{formatCurrency(opExTotal, c.currency)}</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.previous.operatingExpensesTotal, c.currency)}</td>
                <td className="py-2.5 text-right">
                  {formatPercent(calcVariance(opExTotal, pnl.previous.operatingExpensesTotal).pct)}
                </td>
              </tr>
              <tr className="font-semibold text-[#29463C] bg-[#ECEDE6]/50">
                <td className="py-3 font-sans">Operating Profit</td>
                <td className="py-3 text-right">{formatCurrency(opProfit, c.currency)}</td>
                <td className="py-3 text-right">{formatCurrency(pnl.previous.operatingProfit, c.currency)}</td>
                <td className="py-3 text-right text-[#527B60]">
                  {formatPercent(calcVariance(opProfit, pnl.previous.operatingProfit).pct)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans">Interest &amp; Tax</td>
                <td className="py-2.5 text-right">{formatCurrency(pnl.interestAndFinance + pnl.tax, c.currency)}</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
                <td className="py-2.5 text-right text-[#777D75]">—</td>
              </tr>
              <tr className="font-semibold text-[#252B28] border-t-2 border-[#29463C]">
                <td className="py-3 font-sans">Net Profit</td>
                <td className="py-3 text-right">{formatCurrency(netProfit, c.currency)}</td>
                <td className="py-3 text-right">{formatCurrency(pnl.previous.netProfit, c.currency)}</td>
                <td className="py-3 text-right text-[#527B60]">
                  {formatPercent(calcVariance(netProfit, pnl.previous.netProfit).pct)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* 3. Balance Sheet */}
      {activeTab === 'balance' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
            <h2 className="font-semibold text-base text-[#252B28] mb-4">
              Assets (as at {c.figuresAsAt})
            </h2>
            <div className="space-y-3 text-sm font-mono-num">
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Cash &amp; Cash Equivalents</span>
                <span>{formatCurrency(bs.assets.cashAndEquivalents, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Accounts Receivable</span>
                <span>{formatCurrency(bs.assets.accountsReceivable, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Inventory</span>
                <span>{formatCurrency(bs.assets.inventory, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Fixed Assets</span>
                <span>{formatCurrency(bs.assets.fixedAssets, c.currency)}</span>
              </div>
              <div className="flex justify-between pt-3 font-semibold text-[#29463C]">
                <span className="font-sans">Total Assets</span>
                <span>{formatCurrency(totalAssets, c.currency)}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
            <h2 className="font-semibold text-base text-[#252B28] mb-4">
              Liabilities &amp; Equity (as at {c.figuresAsAt})
            </h2>
            <div className="space-y-3 text-sm font-mono-num">
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Accounts Payable</span>
                <span>{formatCurrency(bs.liabilities.accountsPayable, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Short-term Loans</span>
                <span>{formatCurrency(bs.liabilities.shortTermLoans, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Long-term Debt</span>
                <span>{formatCurrency(bs.liabilities.longTermDebt, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Share Capital</span>
                <span>{formatCurrency(bs.equity.shareCapital, c.currency)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DDE1D9]/60">
                <span className="font-sans">Retained Earnings</span>
                <span>{formatCurrency(bs.equity.retainedEarnings, c.currency)}</span>
              </div>
              <div className="flex justify-between pt-3 font-semibold text-[#29463C]">
                <span className="font-sans">Total Liabilities &amp; Equity</span>
                <span>{formatCurrency(totalLiabilities + totalEquity, c.currency)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Cash Flow */}
      {activeTab === 'cashflow' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <p className="text-xs text-[#777D75]">Operating Activities</p>
              <p className="font-mono-num text-xl font-semibold text-[#527B60] mt-1">
                {formatCurrency(c.cashFlow.operatingActivities, c.currency)}
              </p>
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <p className="text-xs text-[#777D75]">Investing Activities</p>
              <p className="font-mono-num text-xl font-semibold text-[#B46E60] mt-1">
                {formatCurrency(c.cashFlow.investingActivities, c.currency)}
              </p>
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <p className="text-xs text-[#777D75]">Financing Activities</p>
              <p className="font-mono-num text-xl font-semibold text-[#B46E60] mt-1">
                {formatCurrency(c.cashFlow.financingActivities, c.currency)}
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-[7px] bg-[#29463C] text-[#FFFDF9]">
            <div>
              <p className="text-xs text-[#DDE1D9]">Opening Cash: {formatCurrency(c.cashFlow.openingCash, c.currency)}</p>
              <p className="font-mono-num text-2xl font-semibold mt-0.5">
                Closing Cash: {formatCurrency(c.cashFlow.closingCash, c.currency)}
              </p>
            </div>
            <p className="text-xs text-[#DDE1D9] max-w-md">{c.cashFlow.explanation}</p>
          </div>
        </div>
      )}

      {/* 5. Debtors */}
      {activeTab === 'debtors' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-base text-[#252B28]">Accounts Receivable</h2>
              <p className="text-xs text-[#777D75]">
                Total outstanding: <span className="font-mono-num font-semibold">{formatCurrency(c.accountsReceivable, c.currency)}</span>
              </p>
            </div>
            <div className="flex gap-1.5">
              {(['All', 'Current', 'Overdue'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setDebtorFilter(f)}
                  className={`px-3 py-1.5 rounded-[7px] text-xs font-medium cursor-pointer ${
                    debtorFilter === f ? 'bg-[#29463C] text-[#FFFDF9]' : 'bg-[#ECEDE6] text-[#252B28]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                  <th className="pb-2.5 font-medium">Customer</th>
                  <th className="pb-2.5 font-medium">Invoice</th>
                  <th className="pb-2.5 font-medium">Due Date</th>
                  <th className="pb-2.5 font-medium text-right">Amount</th>
                  <th className="pb-2.5 font-medium text-right">Aging</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE1D9]/60">
                {filteredDebtors.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2.5 font-medium">{d.customer}</td>
                    <td className="py-2.5 font-mono-num text-xs">{d.invoiceNumber}</td>
                    <td className="py-2.5 font-mono-num text-xs">{d.dueDate}</td>
                    <td className="py-2.5 text-right font-mono-num">{formatCurrency(d.amount, c.currency)}</td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`px-2 py-0.5 rounded-[5px] text-[11px] font-medium ${
                          d.daysOverdue === 0
                            ? 'bg-[#527B60]/15 text-[#527B60]'
                            : 'bg-[#B46E60]/15 text-[#B46E60]'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. Creditors */}
      {activeTab === 'creditors' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-base text-[#252B28]">Accounts Payable</h2>
              <p className="text-xs text-[#777D75]">
                Total outstanding: <span className="font-mono-num font-semibold">{formatCurrency(c.accountsPayable, c.currency)}</span>
              </p>
            </div>
            <div className="flex gap-1.5">
              {(['All', 'Scheduled', 'Overdue'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setCreditorFilter(f)}
                  className={`px-3 py-1.5 rounded-[7px] text-xs font-medium cursor-pointer ${
                    creditorFilter === f ? 'bg-[#29463C] text-[#FFFDF9]' : 'bg-[#ECEDE6] text-[#252B28]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                  <th className="pb-2.5 font-medium">Supplier</th>
                  <th className="pb-2.5 font-medium">Invoice</th>
                  <th className="pb-2.5 font-medium">Due Date</th>
                  <th className="pb-2.5 font-medium text-right">Amount</th>
                  <th className="pb-2.5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE1D9]/60">
                {filteredCreditors.map((cr) => (
                  <tr key={cr.id}>
                    <td className="py-2.5 font-medium">{cr.supplier}</td>
                    <td className="py-2.5 font-mono-num text-xs">{cr.invoiceNumber}</td>
                    <td className="py-2.5 font-mono-num text-xs">{cr.dueDate}</td>
                    <td className="py-2.5 text-right font-mono-num">{formatCurrency(cr.amount, c.currency)}</td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`px-2 py-0.5 rounded-[5px] text-[11px] font-medium ${
                          cr.status === 'Overdue'
                            ? 'bg-[#B46E60]/15 text-[#B46E60]'
                            : 'bg-[#ECEDE6] text-[#29463C]'
                        }`}
                      >
                        {cr.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. Financial Ratios */}
      {activeTab === 'ratios' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              name: 'Gross Profit Margin',
              value: `${grossMargin.toFixed(1)}%`,
              formula: '(Gross Profit / Revenue) × 100',
            },
            {
              name: 'Operating Profit Margin',
              value: `${opMargin.toFixed(1)}%`,
              formula: '(Operating Profit / Revenue) × 100',
            },
            {
              name: 'Net Profit Margin',
              value: `${netMargin.toFixed(1)}%`,
              formula: '(Net Profit / Revenue) × 100',
            },
            {
              name: 'Current Ratio',
              value: formatRatio(currentRatio, 'x'),
              formula: 'Current Assets / Current Liabilities',
            },
            {
              name: 'Quick Ratio',
              value: formatRatio(quickRatio, 'x'),
              formula: '(Cash + Receivables) / Current Liabilities',
            },
            {
              name: 'Debt-to-Equity Ratio',
              value: formatRatio(debtToEquity, 'x'),
              formula: 'Total Liabilities / Total Equity',
            },
          ].map((r) => (
            <button
              key={r.name}
              onClick={() => setSelectedRatio(selectedRatio === r.name ? null : r.name)}
              className="text-left bg-[#FFFDF9] border border-[#DDE1D9] hover:border-[#29463C] rounded-[12px] p-5 transition-colors cursor-pointer"
            >
              <p className="text-xs text-[#777D75]">{r.name}</p>
              <p className="font-mono-num text-2xl font-semibold text-[#252B28] mt-1">{r.value}</p>
              <p className="text-[11px] text-[#777D75] mt-2">
                {selectedRatio === r.name ? `Formula: ${r.formula}` : 'Click to view formula'}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* 8. AI Commentary */}
      {activeTab === 'ai' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B18B5E]" />
              <div>
                <h2 className="font-semibold text-base text-[#252B28]">
                  AI Financial Commentary (Simulated)
                </h2>
                <p className="text-xs text-[#777D75]">
                  Last generated: {c.aiCommentary.generatedAt}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => generateAiCommentary(c.id)}
                className="px-3.5 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer"
              >
                Regenerate commentary
              </button>
              <button
                onClick={() => toggleAddCommentaryToReport(c.id)}
                className={`px-3.5 py-2 rounded-[7px] border text-xs font-medium cursor-pointer ${
                  c.aiCommentary.addedToReport
                    ? 'bg-[#527B60]/15 border-[#527B60] text-[#527B60]'
                    : 'bg-[#F6F5F0] border-[#DDE1D9] text-[#252B28]'
                }`}
              >
                {c.aiCommentary.addedToReport ? 'Included in report ✓' : 'Add to report'}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-[#29463C] mb-1.5">
                Performance Overview
              </h3>
              <p className="text-xs text-[#252B28] leading-relaxed">
                {c.aiCommentary.performanceOverview}
              </p>
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-[#B46E60] mb-1.5">
                What Needs Attention
              </h3>
              <p className="text-xs text-[#252B28] leading-relaxed">
                {c.aiCommentary.whatNeedsAttention}
              </p>
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-[#29463C] mb-1.5">
                Cash Position
              </h3>
              <p className="text-xs text-[#252B28] leading-relaxed">{c.aiCommentary.cashPosition}</p>
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-[#B18B5E] mb-1.5">
                Suggested Actions
              </h3>
              <ul className="text-xs text-[#252B28] space-y-1 list-disc pl-4">
                {c.aiCommentary.suggestedActions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Share Preview Modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4 no-print">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif-display text-xl text-[#252B28]">Share Report Preview</h3>
              <button onClick={() => setShareOpen(false)} className="text-[#777D75] hover:text-[#252B28]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#777D75] mb-4">
              Simulated share link for demonstration purposes only. Does not grant external access.
            </p>
            <div className="space-y-2 text-xs mb-4 p-3.5 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              <div className="flex justify-between">
                <span className="text-[#777D75]">Report</span>
                <span className="font-medium">Management Report — {c.reportingPeriod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777D75]">Company</span>
                <span className="font-medium">{c.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777D75]">Expires</span>
                <span className="font-mono-num">17 December 2026</span>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                readOnly
                value={`https://demo.finsario.app/share/${c.id}/nov-2026`}
                className="flex-1 px-3 py-2 text-xs font-mono-num rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
              />
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(`https://demo.finsario.app/share/${c.id}/nov-2026`);
                  setShareCopied(true);
                  addToast('Demo link copied', 'Simulated share URL copied to clipboard.');
                }}
                className="px-3.5 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {shareCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {shareCopied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
