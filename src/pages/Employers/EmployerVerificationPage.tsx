import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, XCircle, FileText, ArrowRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const EmployerVerificationPage: React.FC = () => {
  const { employers, activeEmployerId } = useAppStore();
  const employer = employers.find((e) => e.id === activeEmployerId) || employers[0];

  const status = employer?.verificationStatus || 'Pending Review';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A] mb-1">
          Company Verification (KYB)
        </h1>
        <p className="text-sm text-[#747A74]">
          Verification status is controlled by the Administration Console in this demo.
        </p>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#E8E6DE]">
          <div className="flex items-center gap-4">
            {status === 'Verified' ? (
              <div className="w-12 h-12 rounded-xl bg-[#47765C]/15 text-[#47765C] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
            ) : status === 'Rejected' ? (
              <div className="w-12 h-12 rounded-xl bg-[#AD625B]/15 text-[#AD625B] flex items-center justify-center">
                <XCircle className="w-6 h-6" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#B48A4D]/15 text-[#B48A4D] flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
            )}

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#747A74]">
                Verification Status
              </p>
              <h2 className="font-serif text-2xl text-[#292D2A]">
                {employer?.legalName} — {status}
              </h2>
            </div>
          </div>

          <Link
            to="/employer/jobs/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F]"
          >
            <span>Create Job Listing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="py-6 space-y-4">
          {status === 'Pending Review' && (
            <div className="p-4 rounded-xl bg-[#B48A4D]/10 border border-[#B48A4D]/30 text-sm text-[#292D2A]">
              <strong>VERIFICATION SUBMITTED:</strong> Your company information has been submitted and is waiting for administrative verification. You can test approving it in the{' '}
              <Link to="/admin/employers" className="underline font-semibold text-[#24483F]">
                Admin KYB Console
              </Link>
              .
            </div>
          )}

          {status === 'Verified' && (
            <div className="p-4 rounded-xl bg-[#47765C]/10 border border-[#47765C]/30 text-sm text-[#292D2A]">
              <strong>VERIFIED EMPLOYER:</strong> Your company is verified. Any paid job listings you submit will be eligible for publication after admin moderation.
            </div>
          )}

          {status === 'Rejected' && (
            <div className="p-4 rounded-xl bg-[#AD625B]/10 border border-[#AD625B]/30 text-sm text-[#AD625B]">
              <strong>VERIFICATION REJECTED:</strong> {employer?.rejectionReason || 'Please update your company documents.'}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
            <div>
              <span className="text-[#747A74] block">Registration Number</span>
              <span className="font-semibold text-[#292D2A]">{employer?.registrationNumber}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">VAT Number</span>
              <span className="font-semibold text-[#292D2A]">{employer?.vatNumber}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Country & City</span>
              <span className="font-semibold text-[#292D2A]">
                {employer?.city}, {employer?.country}
              </span>
            </div>
            <div>
              <span className="text-[#747A74] block">Contact</span>
              <span className="font-semibold text-[#292D2A]">
                {employer?.contactPerson} ({employer?.contactEmail})
              </span>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs font-semibold text-[#747A74] uppercase tracking-wider mb-2">
              Submitted Documents
            </p>
            <div className="space-y-2">
              {employer?.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs"
                >
                  <FileText className="w-4 h-4 text-[#24483F]" />
                  <span className="font-medium">{doc.name}</span>
                  <span className="text-[#747A74]">({doc.size})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
