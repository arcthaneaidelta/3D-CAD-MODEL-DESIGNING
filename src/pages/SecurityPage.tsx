import React, { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SecurityPage: React.FC = () => {
  const { companies, users, savedReports } = useApp();
  const [selectedId, setSelectedId] = useState(companies[0]?.id ?? 'alder-finch');

  const activeCompany = companies.find((c) => c.id === selectedId) ?? companies[0];
  const companyUsers = users.filter((u) => u.assignedCompanyId === activeCompany.id);
  const companyReports = savedReports.filter((r) => r.companyId === activeCompany.id);

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div>
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B18B5E] font-semibold mb-1">
          <ShieldCheck className="w-4 h-4" />
          Conceptual Production Architecture
        </div>
        <h1 className="font-serif-display text-3xl text-[#252B28]">Data protection &amp; access</h1>
        <p className="text-sm text-[#777D75] mt-1">
          Explanatory demonstration of how client data isolation will work in production.
        </p>
      </div>

      {/* Interactive Isolation Demo */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap gap-2">
          {companies.slice(0, 3).map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`px-4 py-2 rounded-[7px] text-xs font-semibold transition-colors cursor-pointer ${
                selectedId === c.id
                  ? 'bg-[#29463C] text-[#FFFDF9]'
                  : 'bg-[#ECEDE6] text-[#252B28] hover:bg-[#DDE1D9]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#777D75] mb-2">
              Authorised Users ({companyUsers.length})
            </p>
            {companyUsers.length === 0 ? (
              <p className="text-xs text-[#777D75]">No client users assigned yet.</p>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {companyUsers.map((u) => (
                  <li key={u.id} className="flex justify-between">
                    <span className="font-medium">{u.name}</span>
                    <span className="font-mono-num text-[#777D75]">{u.email}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#777D75] mb-2">
              Scoped Reports ({companyReports.length})
            </p>
            <ul className="space-y-1.5 text-xs">
              {companyReports.map((r) => (
                <li key={r.id} className="flex justify-between">
                  <span className="font-medium">{r.title}</span>
                  <span className="font-mono-num text-[#777D75]">{r.figuresAsAt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Architecture Principles */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-4 h-4 text-[#29463C]" />
          <h2 className="font-semibold text-base text-[#252B28]">
            Intended Production Security Controls
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-xs text-[#252B28]">
          {[
            'Every user authenticates using a protected account with hashed passwords.',
            'Every company has a unique internal identifier enforced server-side.',
            'Clients cannot request another company’s reports by altering URLs.',
            'AI commentary is generated server-side; API credentials never reach the browser.',
            'Data is encrypted in transit (HTTPS) and at rest in database storage.',
            'Access and administrative actions are recorded in an audit log.',
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
