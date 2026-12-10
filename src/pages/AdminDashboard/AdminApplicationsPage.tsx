import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Application } from '../../types';
import { TranslationPreview } from '../../components/common/TranslationPreview';

export const AdminApplicationsPage: React.FC = () => {
  const { applications } = useAppStore();
  const [selected, setSelected] = useState<Application | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A]">
          Candidate Applications
        </h1>
        <p className="text-sm text-[#747A74] mt-1">
          Inspect Hungarian questionnaire submissions and their translated German/English employer summaries.
        </p>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F6F1] text-[#747A74] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 font-semibold">Candidate</th>
                <th className="px-6 py-3 font-semibold">Position</th>
                <th className="px-6 py-3 font-semibold">Employer</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E6DE]">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-[#F7F6F1]/50">
                  <td className="px-6 py-4 font-semibold text-[#292D2A]">
                    {app.answers.fullName}
                  </td>
                  <td className="px-6 py-4 text-[#747A74]">{app.jobTitle}</td>
                  <td className="px-6 py-4 text-[#747A74]">{app.companyName}</td>
                  <td className="px-6 py-4 text-[#747A74]">{app.submittedDate}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(app)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect & Translate</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="bg-[#F7F6F1] border border-[#E8E6DE] rounded-2xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-serif text-2xl text-[#292D2A]">
                  {selected.answers.fullName}
                </h2>
                <p className="text-xs text-[#747A74]">
                  {selected.jobTitle} — {selected.companyName} ({selected.referenceNumber})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-lg bg-white border border-[#E8E6DE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <TranslationPreview
              answers={selected.answers}
              jobTitle={selected.jobTitle}
              companyName={selected.companyName}
            />
          </div>
        </div>
      )}
    </div>
  );
};
