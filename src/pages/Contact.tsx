import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { DEMO_CONFIG } from '../config/demo';

export const Contact: React.FC = () => {
  useDocumentTitle(
    'Contact',
    'Get in touch with FIELD & FOREST to discuss a standard or bespoke log cabin for your UK garden.'
  );

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B] mb-3">
            Contact
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25]">
            Let&apos;s talk about your cabin.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77786F] max-w-2xl">
            Whether you have a specific Satus Baltic model in mind or are exploring a bespoke
            design, share your details below.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5DED0] p-6 sm:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25] mb-6">
              Send an enquiry (Demo)
            </h2>
            <EnquiryForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#252A25] text-[#F4F1E9] rounded-2xl p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39A78] mb-4">
                UK Importer Contact Placeholders
              </p>
              <div className="space-y-4 text-sm text-[#E5DED0]/90">
                <div>
                  <p className="text-xs text-[#E5DED0]/60 uppercase tracking-wider">Telephone</p>
                  <p className="mt-1 font-medium">{DEMO_CONFIG.contact.phonePlaceholder}</p>
                </div>
                <div>
                  <p className="text-xs text-[#E5DED0]/60 uppercase tracking-wider">Email</p>
                  <p className="mt-1 font-medium">{DEMO_CONFIG.contact.emailPlaceholder}</p>
                </div>
                <div>
                  <p className="text-xs text-[#E5DED0]/60 uppercase tracking-wider">Office</p>
                  <p className="mt-1 font-medium">{DEMO_CONFIG.contact.addressPlaceholder}</p>
                </div>
                <div>
                  <p className="text-xs text-[#E5DED0]/60 uppercase tracking-wider">Hours</p>
                  <p className="mt-1 font-medium">{DEMO_CONFIG.contact.hoursPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#E5DED0]/50 border border-[#E5DED0] text-xs text-[#77786F] leading-relaxed">
              {DEMO_CONFIG.legalNotice}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
