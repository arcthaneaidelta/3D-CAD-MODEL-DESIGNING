import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, FileText, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SavedReportsPage: React.FC = () => {
  const {
    currentUser,
    savedReports,
    companies,
    setSelectedCompanyId,
    renameSavedReport,
    deleteSavedReport,
  } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState('');

  const isAdmin = currentUser?.role === 'admin';
  const visibleReports = savedReports.filter((r) => {
    if (!isAdmin && currentUser?.assignedCompanyId && r.companyId !== currentUser.assignedCompanyId) {
      return false;
    }
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.companyName.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = companyFilter === 'All' || r.companyId === companyFilter;
    return matchesSearch && matchesCompany;
  });

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div>
        <h1 className="font-serif-display text-3xl text-[#252B28]">Saved Reports</h1>
        <p className="text-sm text-[#777D75] mt-1">
          Persisted locally in your browser for this demonstration.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#777D75] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved reports..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9]"
          />
        </div>
        {isAdmin && (
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9]"
          >
            <option value="All">All companies</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {visibleReports.length === 0 ? (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-10 text-center">
          <FileText className="w-8 h-8 text-[#777D75] mx-auto mb-2" />
          <p className="text-sm font-medium text-[#252B28]">No saved reports match your filter</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleReports.map((rep) => (
            <div
              key={rep.id}
              className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#777D75] mb-1.5">
                  <span className="font-medium text-[#29463C]">{rep.companyName}</span>
                  <span className="px-2 py-0.5 rounded-[5px] bg-[#ECEDE6] text-[11px]">
                    {rep.status}
                  </span>
                </div>

                {renamingId === rep.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (renameText.trim()) renameSavedReport(rep.id, renameText.trim());
                      setRenamingId(null);
                    }}
                    className="flex gap-1.5 mt-1"
                  >
                    <input
                      autoFocus
                      value={renameText}
                      onChange={(e) => setRenameText(e.target.value)}
                      className="flex-1 px-2 py-1 text-sm rounded-[5px] border border-[#29463C]"
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1 rounded-[5px] bg-[#29463C] text-[#FFFDF9] text-xs"
                    >
                      Save
                    </button>
                  </form>
                ) : (
                  <h2 className="font-serif-display text-lg text-[#252B28] leading-snug">
                    {rep.title}
                  </h2>
                )}

                <p className="text-xs text-[#777D75] mt-2 font-mono-num">
                  Figures as at {rep.figuresAsAt}
                </p>
                <p className="text-[11px] text-[#777D75]">Created {rep.createdDate}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#DDE1D9]">
                <button
                  onClick={() => {
                    setSelectedCompanyId(rep.companyId);
                    navigate('/app/reports');
                  }}
                  className="text-xs font-semibold text-[#29463C] hover:underline cursor-pointer"
                >
                  Open report →
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setRenamingId(rep.id);
                      setRenameText(rep.title);
                    }}
                    className="p-1 text-[#777D75] hover:text-[#252B28] cursor-pointer"
                    aria-label="Rename report"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteSavedReport(rep.id)}
                    className="p-1 text-[#777D75] hover:text-[#B46E60] cursor-pointer"
                    aria-label="Delete report"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
