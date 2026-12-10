import React, { useState } from 'react';
import { CheckCircle2, XCircle, X, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Job, JobStatus } from '../../types';

export const AdminJobsPage: React.FC = () => {
  const { jobs, employers, approveJob, rejectJob } = useAppStore();
  const [filter, setFilter] = useState<'All' | JobStatus>('All');
  const [selected, setSelected] = useState<Job | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const filtered =
    filter === 'All' ? jobs : jobs.filter((j) => j.status === filter);

  const getEmployer = (empId: string) =>
    employers.find((e) => e.id === empId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#292D2A]">Job Moderation</h1>
          <p className="text-sm text-[#747A74] mt-1">
            Paid listings remain Pending Review until explicitly approved by an administrator.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Pending Review', 'Published', 'Rejected'] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  filter === st
                    ? 'bg-[#24483F] text-white border-[#24483F]'
                    : 'bg-white text-[#292D2A] border-[#E8E6DE]'
                }`}
              >
                {st}
              </button>
            )
          )}
        </div>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F6F1] text-[#747A74] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 font-semibold">Job Title</th>
                <th className="px-6 py-3 font-semibold">Employer</th>
                <th className="px-6 py-3 font-semibold">Country</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E6DE]">
              {filtered.map((job) => (
                <tr key={job.id} className="hover:bg-[#F7F6F1]/50">
                  <td className="px-6 py-4 font-semibold text-[#292D2A]">
                    {job.title}
                  </td>
                  <td className="px-6 py-4 text-[#747A74]">{job.companyName}</td>
                  <td className="px-6 py-4 text-[#747A74]">
                    {job.city}, {job.country}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        job.status === 'Published'
                          ? 'bg-[#47765C]/15 text-[#47765C]'
                          : job.status === 'Rejected'
                          ? 'bg-[#AD625B]/15 text-[#AD625B]'
                          : 'bg-[#B48A4D]/15 text-[#B48A4D]'
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(job)}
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
                  {selected.title}
                </h2>
                <p className="text-xs text-[#747A74]">
                  {selected.companyName} • {selected.city}, {selected.country}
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

            {getEmployer(selected.employerId)?.verificationStatus !== 'Verified' && (
              <div className="p-3.5 rounded-xl bg-[#B48A4D]/15 border border-[#B48A4D]/30 flex items-start gap-2.5 text-xs text-[#292D2A]">
                <AlertTriangle className="w-4 h-4 text-[#B48A4D] shrink-0 mt-0.5" />
                <span>
                  This employer is not verified yet. Approve the employer in Employer KYB before publishing this listing.
                </span>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] text-xs space-y-2">
              <p>
                <strong>Salary:</strong> {selected.currency} {selected.salaryMin}–
                {selected.salaryMax}/{selected.salaryFrequency}
              </p>
              <p>
                <strong>Contract:</strong> {selected.contractType}
              </p>
              <p>
                <strong>Overview:</strong> {selected.overview}
              </p>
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
                onClick={() => {
                  rejectJob(
                    selected.id,
                    rejectReason || 'Does not meet listing guidelines.'
                  );
                  setRejectReason('');
                  setSelected(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#AD625B] text-[#AD625B] text-xs font-semibold hover:bg-[#AD625B]/10"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject Listing</span>
              </button>
              <button
                type="button"
                disabled={
                  getEmployer(selected.employerId)?.verificationStatus !==
                  'Verified'
                }
                onClick={() => {
                  approveJob(selected.id);
                  setSelected(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F] disabled:opacity-40"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Publish</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
