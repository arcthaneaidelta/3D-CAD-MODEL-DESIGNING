import React, { useState } from 'react';
import { CheckCircle2, XCircle, FileText, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Employer } from '../../types';

export const AdminEmployersPage: React.FC = () => {
  const { employers, approveEmployer, rejectEmployer } = useAppStore();
  const [selected, setSelected] = useState<Employer | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (id: string) => {
    approveEmployer(id);
    setSelected(null);
  };

  const handleReject = (id: string) => {
    rejectEmployer(id, rejectReason || 'Incomplete registration documentation.');
    setRejectReason('');
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A]">
          Employer Verification (KYB)
        </h1>
        <p className="text-sm text-[#747A74] mt-1">
          Review company registration details and documents before allowing job publication.
        </p>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F6F1] text-[#747A74] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 font-semibold">Company</th>
                <th className="px-6 py-3 font-semibold">Country</th>
                <th className="px-6 py-3 font-semibold">Reg. Number</th>
                <th className="px-6 py-3 font-semibold">Submitted</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E6DE]">
              {employers.map((emp) => (
                <tr key={emp.id} className="hover:bg-[#F7F6F1]/50">
                  <td className="px-6 py-4 font-semibold text-[#292D2A]">
                    {emp.legalName}
                  </td>
                  <td className="px-6 py-4 text-[#747A74]">{emp.country}</td>
                  <td className="px-6 py-4 text-[#747A74]">{emp.registrationNumber}</td>
                  <td className="px-6 py-4 text-[#747A74]">{emp.submittedDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        emp.verificationStatus === 'Verified'
                          ? 'bg-[#47765C]/15 text-[#47765C]'
                          : emp.verificationStatus === 'Rejected'
                          ? 'bg-[#AD625B]/15 text-[#AD625B]'
                          : 'bg-[#B48A4D]/15 text-[#B48A4D]'
                      }`}
                    >
                      {emp.verificationStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(emp)}
                      className="px-3 py-1.5 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
                    >
                      Review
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
          <div className="bg-white border border-[#E8E6DE] rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#292D2A]">
                  {selected.legalName}
                </h2>
                <p className="text-xs text-[#747A74]">
                  {selected.city}, {selected.country} • {selected.businessType}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg border border-[#E8E6DE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] text-xs">
              <div>
                <span className="text-[#747A74] block">Registration No.</span>
                <span className="font-semibold">{selected.registrationNumber}</span>
              </div>
              <div>
                <span className="text-[#747A74] block">VAT Number</span>
                <span className="font-semibold">{selected.vatNumber}</span>
              </div>
              <div>
                <span className="text-[#747A74] block">Contact Person</span>
                <span className="font-semibold">{selected.contactPerson}</span>
              </div>
              <div>
                <span className="text-[#747A74] block">Email</span>
                <span className="font-semibold">{selected.contactEmail}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#747A74] uppercase tracking-wider mb-2">
                Uploaded Documents
              </p>
              <div className="space-y-2">
                {selected.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs"
                  >
                    <FileText className="w-4 h-4 text-[#24483F]" />
                    <span className="font-medium">{doc.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Rejection Reason (if rejecting)
              </label>
              <input
                type="text"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Optional reason..."
                className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E8E6DE]">
              <button
                type="button"
                onClick={() => handleReject(selected.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#AD625B] text-[#AD625B] text-xs font-semibold hover:bg-[#AD625B]/10"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject Employer</span>
              </button>
              <button
                type="button"
                onClick={() => handleApprove(selected.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Employer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
