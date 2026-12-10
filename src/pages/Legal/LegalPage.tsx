import React from 'react';

interface LegalPageProps {
  title: string;
  subtitle: string;
}

export const LegalPage: React.FC<LegalPageProps> = ({ title, subtitle }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B87962] mb-2">
          Illustrative Demo Legal Content
        </p>
        <h1 className="font-serif text-4xl text-[#292D2A] mb-2">{title}</h1>
        <p className="text-sm text-[#747A74]">{subtitle}</p>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8 space-y-4 text-sm text-[#292D2A]/85 leading-relaxed">
        <p>
          This page contains illustrative placeholder text for the EUROBRIDGE frontend demonstration. No real personal data, payment information, or legal agreements are processed or stored on an external server.
        </p>
        <p>
          In the production WordPress implementation, this section will host the finalized GDPR-compliant {title.toLowerCase()}, data processing disclosures, and consent management records.
        </p>
      </div>
    </div>
  );
};
