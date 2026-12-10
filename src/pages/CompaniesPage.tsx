import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';

export const CompaniesPage: React.FC = () => {
  const { companies, users, setSelectedCompanyId, addCompany, deleteCompany } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    industry: 'Professional services',
    currency: 'GBP',
    financialYearEnd: '31 March',
    contactEmail: '',
    reportingFrequency: 'Monthly' as 'Monthly' | 'Quarterly',
  });

  const industries = ['All', ...Array.from(new Set(companies.map((c) => c.industry)))];

  const filtered = companies.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = industryFilter === 'All' || c.industry === industryFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesIndustry && matchesStatus;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contactEmail.trim()) return;
    addCompany(form);
    setForm({
      name: '',
      industry: 'Professional services',
      currency: 'GBP',
      financialYearEnd: '31 March',
      contactEmail: '',
      reportingFrequency: 'Monthly',
    });
    setAddOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-display text-3xl text-[#252B28]">Companies</h1>
          <p className="text-sm text-[#777D75] mt-1">
            Manage client workspaces, reporting cycles, and authorised users.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add company
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#777D75] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9] focus:outline-none focus:border-[#29463C]"
          />
        </div>
        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9]"
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind === 'All' ? 'All industries' : ind}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9]"
        >
          <option value="All">All statuses</option>
          <option value="Report ready">Report ready</option>
          <option value="Up to date">Up to date</option>
          <option value="Awaiting figures">Awaiting figures</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#DDE1D9] bg-[#F6F5F0] text-left text-xs text-[#777D75]">
                <th className="py-3 px-4 font-medium">Company</th>
                <th className="py-3 px-4 font-medium">Industry</th>
                <th className="py-3 px-4 font-medium">Users</th>
                <th className="py-3 px-4 font-medium">Figures as at</th>
                <th className="py-3 px-4 font-medium text-right">Monthly Revenue</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE1D9]/60">
              {filtered.map((c) => {
                const userCount = users.filter((u) => u.assignedCompanyId === c.id).length;
                return (
                  <tr key={c.id} className="hover:bg-[#F6F5F0]/70 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-[#252B28]">
                      <button
                        onClick={() => {
                          setSelectedCompanyId(c.id);
                          navigate('/app/reports');
                        }}
                        className="flex items-center gap-2 hover:text-[#29463C] hover:underline cursor-pointer text-left"
                      >
                        <Building2 className="w-4 h-4 text-[#777D75] shrink-0" />
                        {c.name}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#777D75]">{c.industry}</td>
                    <td className="py-3.5 px-4 text-xs font-mono-num">{userCount}</td>
                    <td className="py-3.5 px-4 text-xs font-mono-num">{c.figuresAsAt}</td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-medium">
                      {formatCurrency(c.monthlyRevenue, c.currency)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-[5px] text-[11px] font-medium bg-[#ECEDE6] text-[#29463C]">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedCompanyId(c.id);
                            navigate('/app/reports');
                          }}
                          className="text-xs font-medium text-[#29463C] hover:underline cursor-pointer"
                        >
                          Open
                        </button>
                        {companies.length > 1 && (
                          <button
                            onClick={() => setDeleteTargetId(c.id)}
                            className="p-1 text-[#777D75] hover:text-[#B46E60] cursor-pointer"
                            aria-label={`Delete ${c.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Company Modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif-display text-xl text-[#252B28]">Add Client Company</h2>
              <button onClick={() => setAddOpen(false)} className="text-[#777D75] hover:text-[#252B28]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium mb-1">Company name</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Cavendish Advisory Ltd"
                  className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Industry</label>
                  <input
                    required
                    type="text"
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Currency</label>
                  <select
                    value={form.currency}
                    onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  >
                    <option value="GBP">GBP (£)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Financial year-end</label>
                  <input
                    required
                    type="text"
                    value={form.financialYearEnd}
                    onChange={(e) => setForm({ ...form, financialYearEnd: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Frequency</label>
                  <select
                    value={form.reportingFrequency}
                    onChange={(e) =>
                      setForm({ ...form, reportingFrequency: e.target.value as 'Monthly' | 'Quarterly' })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Contact email</label>
                <input
                  required
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                  placeholder="finance@company.co.uk"
                  className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="px-4 py-2 rounded-[7px] border border-[#DDE1D9] text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                >
                  Create company
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-sm w-full p-6 shadow-xl">
            <h3 className="font-serif-display text-lg text-[#252B28] mb-2">Remove company?</h3>
            <p className="text-xs text-[#777D75] mb-5">
              This will remove the company from this demo workspace. You can restore seeded data at
              any time in Settings.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="px-3.5 py-2 rounded-[7px] border border-[#DDE1D9] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteCompany(deleteTargetId);
                  setDeleteTargetId(null);
                }}
                className="px-3.5 py-2 rounded-[7px] bg-[#B46E60] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
