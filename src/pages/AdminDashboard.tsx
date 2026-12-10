import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  FileSpreadsheet,
  FileText,
  Plus,
  Users,
} from 'lucide-react';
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

export const AdminDashboard: React.FC = () => {
  const { companies, activity, setSelectedCompanyId } = useApp();
  const navigate = useNavigate();
  const [periodMonths, setPeriodMonths] = useState<3 | 6 | 12>(6);

  const combinedRevenue = companies.reduce((sum, c) => sum + c.monthlyRevenue, 0);
  const combinedProfit = companies.reduce((sum, c) => sum + c.operatingProfit, 0);
  const combinedCash = companies.reduce((sum, c) => sum + c.cashBalance, 0);

  // Build combined trend data
  const trendLength = companies[0]?.history.length ?? 12;
  const startIdx = Math.max(0, trendLength - periodMonths);
  const combinedTrend = (companies[0]?.history ?? []).slice(startIdx).map((pt, idx) => {
    const realIdx = startIdx + idx;
    const revenue = companies.reduce((s, c) => s + (c.history[realIdx]?.revenue ?? 0), 0);
    const operatingProfit = companies.reduce(
      (s, c) => s + (c.history[realIdx]?.operatingProfit ?? 0),
      0
    );
    return {
      month: pt.month,
      revenue,
      operatingProfit,
    };
  });

  const openCompanyWorkspace = (companyId: string) => {
    setSelectedCompanyId(companyId);
    navigate('/app/reports');
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#B18B5E] font-semibold mb-1">
            December 2026
          </p>
          <h1 className="font-serif-display text-3xl text-[#252B28]">Good morning, Alex.</h1>
          <p className="text-sm text-[#777D75] mt-1">
            Here&apos;s what&apos;s happening across your clients.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigate('/app/companies?new=1')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add company
          </button>
          <button
            onClick={() => navigate('/app/imports')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#FFFDF9] border border-[#DDE1D9] text-[#252B28] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Upload figures
          </button>
          <button
            onClick={() => navigate('/app/reports')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#FFFDF9] border border-[#DDE1D9] text-[#252B28] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Create report
          </button>
          <button
            onClick={() => navigate('/app/users')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#FFFDF9] border border-[#DDE1D9] text-[#252B28] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" />
            Manage users
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total clients', value: '12', sub: `${companies.length} active in demo` },
          { label: 'Active users', value: '18', sub: 'Across client workspaces' },
          { label: 'Reports generated this month', value: '34', sub: 'December 2026 cycle' },
          { label: 'Pending data updates', value: '2', sub: 'Awaiting monthly figures' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-4 sm:p-5"
          >
            <p className="text-xs text-[#777D75]">{stat.label}</p>
            <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#252B28] mt-1">
              {stat.value}
            </p>
            <p className="text-[11px] text-[#777D75] mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Financial Overview */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-semibold text-base text-[#252B28]">
              Combined Portfolio Performance
            </h2>
            <p className="text-xs text-[#777D75]">
              Aggregated monthly revenue and operating profit across active demo companies
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#ECEDE6] p-1 rounded-[7px] self-start">
            {([3, 6, 12] as const).map((m) => (
              <button
                key={m}
                onClick={() => setPeriodMonths(m)}
                className={`px-3 py-1 text-xs font-semibold rounded-[5px] transition-colors cursor-pointer ${
                  periodMonths === m
                    ? 'bg-[#FFFDF9] text-[#29463C] shadow-xs'
                    : 'text-[#777D75] hover:text-[#252B28]'
                }`}
              >
                {m} months
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <p className="text-xs text-[#777D75]">Combined Client Revenue</p>
            <p className="font-mono-num text-xl font-semibold text-[#252B28] mt-1">
              {formatCurrency(combinedRevenue)}
            </p>
          </div>
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <p className="text-xs text-[#777D75]">Combined Operating Profit</p>
            <p className="font-mono-num text-xl font-semibold text-[#527B60] mt-1">
              {formatCurrency(combinedProfit)}
            </p>
          </div>
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <p className="text-xs text-[#777D75]">Combined Cash Position</p>
            <p className="font-mono-num text-xl font-semibold text-[#252B28] mt-1">
              {formatCurrency(combinedCash)}
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedTrend} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DDE1D9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#777D75' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#777D75' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `£${Math.round(v / 1000)}k`}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={{
                  backgroundColor: '#FFFDF9',
                  borderColor: '#DDE1D9',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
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

      {/* Client Activity & Recent Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base text-[#252B28]">Client Activity</h2>
            <button
              onClick={() => navigate('/app/companies')}
              className="text-xs font-medium text-[#29463C] hover:underline cursor-pointer"
            >
              View all companies
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                  <th className="pb-2.5 font-medium">Company</th>
                  <th className="pb-2.5 font-medium">Industry</th>
                  <th className="pb-2.5 font-medium">Period</th>
                  <th className="pb-2.5 font-medium">Figures as at</th>
                  <th className="pb-2.5 font-medium">Status</th>
                  <th className="pb-2.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE1D9]/60">
                {companies.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => openCompanyWorkspace(c.id)}
                    className="hover:bg-[#F6F5F0] transition-colors cursor-pointer"
                  >
                    <td className="py-3 font-medium text-[#252B28] flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#777D75] shrink-0" />
                      {c.name}
                    </td>
                    <td className="py-3 text-xs text-[#777D75]">{c.industry}</td>
                    <td className="py-3 text-xs font-mono-num">{c.reportingPeriod}</td>
                    <td className="py-3 text-xs font-mono-num">{c.figuresAsAt}</td>
                    <td className="py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-[5px] text-[11px] font-medium ${
                          c.status === 'Report ready'
                            ? 'bg-[#527B60]/15 text-[#527B60]'
                            : c.status === 'Up to date'
                            ? 'bg-[#29463C]/10 text-[#29463C]'
                            : 'bg-[#B18B5E]/20 text-[#B18B5E]'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#29463C]">
                        Open <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5">
          <h2 className="font-semibold text-base text-[#252B28] mb-4">Recent Activity</h2>
          <div className="space-y-3.5">
            {activity.slice(0, 6).map((item) => (
              <div key={item.id} className="border-l-2 border-[#DDE1D9] pl-3">
                <p className="text-xs text-[#252B28] leading-snug">{item.message}</p>
                <p className="text-[11px] text-[#777D75] mt-0.5">{item.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
