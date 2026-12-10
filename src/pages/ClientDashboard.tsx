import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, FileText, Sparkles } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';

export const ClientDashboard: React.FC = () => {
  const { selectedCompany, savedReports } = useApp();
  const navigate = useNavigate();

  const companyReports = savedReports.filter((r) => r.companyId === selectedCompany.id);

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#B18B5E] font-semibold mb-1">
            {selectedCompany.name}
          </p>
          <h1 className="font-serif-display text-3xl text-[#252B28]">Welcome back.</h1>
          <p className="text-sm text-[#777D75] mt-1">
            Here&apos;s your latest financial overview. Figures as at{' '}
            <span className="font-mono-num font-medium text-[#252B28]">
              {selectedCompany.figuresAsAt}
            </span>
            .
          </p>
        </div>

        <button
          onClick={() => navigate('/app/reports')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer self-start"
        >
          <FileText className="w-4 h-4" />
          Open {selectedCompany.reportingPeriod} Report
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <p className="text-xs text-[#777D75]">Latest Reporting Period</p>
          <p className="font-serif-display text-xl text-[#252B28] mt-1">
            {selectedCompany.reportingPeriod}
          </p>
          <p className="text-[11px] text-[#777D75] mt-1">As at {selectedCompany.figuresAsAt}</p>
        </div>
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <p className="text-xs text-[#777D75]">Monthly Revenue</p>
          <p className="font-mono-num text-2xl font-semibold text-[#252B28] mt-1">
            {formatCurrency(selectedCompany.monthlyRevenue)}
          </p>
          <p className="text-[11px] text-[#527B60] mt-1">Latest period</p>
        </div>
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <p className="text-xs text-[#777D75]">Operating Profit</p>
          <p className="font-mono-num text-2xl font-semibold text-[#527B60] mt-1">
            {formatCurrency(selectedCompany.operatingProfit)}
          </p>
          <p className="text-[11px] text-[#777D75] mt-1">Net operating result</p>
        </div>
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <p className="text-xs text-[#777D75]">Cash Balance</p>
          <p className="font-mono-num text-2xl font-semibold text-[#252B28] mt-1">
            {formatCurrency(selectedCompany.cashBalance)}
          </p>
          <p className="text-[11px] text-[#777D75] mt-1">Closing bank position</p>
        </div>
      </div>

      {/* Financial Trend */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
        <h2 className="font-semibold text-base text-[#252B28] mb-1">12-Month Performance</h2>
        <p className="text-xs text-[#777D75] mb-5">Revenue and operating profit trend</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedCompany.history} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DDE1D9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#777D75' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#777D75' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `£${Math.round(v / 1000)}k`}
              />
              <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0))} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#29463C"
                fill="#29463C"
                fillOpacity={0.12}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="operatingProfit"
                name="Operating Profit"
                stroke="#B18B5E"
                fill="#B18B5E"
                fillOpacity={0.12}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Reports & AI Summary */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base text-[#252B28]">Recent Reports</h2>
            <button
              onClick={() => navigate('/app/saved-reports')}
              className="text-xs font-medium text-[#29463C] hover:underline cursor-pointer"
            >
              View library
            </button>
          </div>
          <div className="space-y-2.5">
            {companyReports.map((rep) => (
              <div
                key={rep.id}
                onClick={() => navigate('/app/reports')}
                className="flex items-center justify-between p-3.5 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] hover:border-[#29463C] transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-[#252B28]">{rep.title}</p>
                  <p className="text-xs text-[#777D75]">
                    Figures as at {rep.figuresAsAt} · Created {rep.createdDate}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#29463C]" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <div className="flex items-center gap-2 text-[#29463C] mb-3">
            <Sparkles className="w-4 h-4 text-[#B18B5E]" />
            <h2 className="font-semibold text-base">Latest AI Commentary</h2>
          </div>
          <p className="text-xs text-[#777D75] leading-relaxed mb-4">
            {selectedCompany.aiCommentary.performanceOverview}
          </p>
          <button
            onClick={() => navigate('/app/ai-insights')}
            className="text-xs font-semibold text-[#29463C] hover:underline cursor-pointer"
          >
            Read full commentary →
          </button>
        </div>
      </div>
    </div>
  );
};
