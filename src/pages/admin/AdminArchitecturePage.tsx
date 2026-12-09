import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';

const SYSTEMS = [
  { system: 'WordPress', responsibility: 'Main website and membership infrastructure' },
  { system: 'Custom PHP', responsibility: 'Custom portal functionality and business logic' },
  { system: 'Membership Platform', responsibility: 'Membership lifecycle, status, and access policies' },
  { system: 'WooCommerce', responsibility: 'Authoritative products, pricing, 30%/35%/40% discounts, payments, and orders' },
  { system: 'Zoho CRM', responsibility: 'Professional contacts, applications, and relationship management' },
  { system: 'Secure File Delivery', responsibility: 'Server-authorized protected artwork and professional resources' },
  { system: 'Webinar / Zoom Systems', responsibility: 'Educational events, Lunch & Learn, and private consultations' }
];

const DATA_FLOW = [
  'A design professional submits a membership application.',
  'The application is transmitted to Zoho CRM with duplicate-record prevention.',
  'An authorized administrator reviews credentials and business eligibility.',
  'An approved membership status is synchronized back to WordPress.',
  'The member account is activated with server-enforced roles and capabilities.',
  'Approved membership permissions determine portal and resource access.',
  'WooCommerce remains authoritative for trade discounts (30% / 35% / 40%), payments, and orders.',
  'The portal retrieves member-facing commercial data from WooCommerce.',
  'Project inquiries, quotations, and educational registrations synchronize to centralized systems.'
];

export const AdminArchitecturePage: React.FC = () => {
  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">TECHNICAL ARCHITECTURE AWARENESS</p>
          <h1 className="font-serif text-4xl text-charcoal">
            Proposed Production Architecture vs. Frontend Demonstration
          </h1>
          <p className="text-sm text-stone max-w-3xl">
            This interactive prototype demonstrates the complete user experience locally using
            browser state. Below is the intended production system architecture for Wise Origin,
            Inc.
          </p>
        </div>

        {/* System Responsibilities Table */}
        <section className="bg-gallery border border-limestone overflow-x-auto">
          <div className="px-6 py-4 border-b border-limestone">
            <h2 className="font-serif text-2xl text-charcoal">Intended System Responsibilities</h2>
          </div>
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-porcelain border-b border-limestone text-[11px] uppercase tracking-[0.16em] text-stone">
              <tr>
                <th className="px-6 py-3.5 font-medium">System</th>
                <th className="px-6 py-3.5 font-medium">Intended Production Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-limestone">
              {SYSTEMS.map((s) => (
                <tr key={s.system}>
                  <td className="px-6 py-4 font-medium text-charcoal">{s.system}</td>
                  <td className="px-6 py-4 text-stone">{s.responsibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Data Flow */}
        <section className="bg-gallery border border-limestone p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl text-charcoal">Intended Production Data Flow</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DATA_FLOW.map((step, i) => (
              <li key={i} className="bg-porcelain border border-limestone p-4 space-y-1.5">
                <p className="editorial-label-bronze">STEP 0{i + 1}</p>
                <p className="text-xs text-charcoal/85 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Security & Governance Principles */}
        <section className="bg-woodland text-porcelain p-6 sm:p-8 space-y-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-bronze">
            PRODUCTION SECURITY & GOVERNANCE BOUNDARY
          </p>
          <p className="text-sm text-porcelain/80 leading-relaxed max-w-3xl">
            Frontend route guards and hidden navigation items do not constitute production security.
            The production implementation must enforce WordPress roles and capabilities,
            application-level authorization, secure password recovery, MFA evaluation, API
            credential protection, rate limiting, server-authorized document delivery (preventing
            direct URL access), project-level data isolation, and staging/rollback procedures.
          </p>
        </section>
      </div>
    </AdminLayout>
  );
};
