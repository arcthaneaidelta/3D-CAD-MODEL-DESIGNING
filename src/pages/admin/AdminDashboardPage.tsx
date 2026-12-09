import React from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const AdminDashboardPage: React.FC = () => {
  const { users, applications, resources } = useDemo();

  const pendingApps = applications.filter((a) => a.status === 'pending');
  const approvedMembers = users.filter((u) => u.status === 'approved');
  const suspendedMembers = users.filter((u) => u.status === 'suspended');

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">OPERATIONAL OVERVIEW</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">
              Demonstration Administration
            </h1>
            <p className="text-sm text-stone mt-1">
              Review professional applications, manage membership status and trade tiers, and
              curate portal resources.
            </p>
          </div>
          <Button to="/demo-admin/architecture" variant="secondary" size="sm">
            View Production Architecture
          </Button>
        </div>

        {/* Restrained Statistics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'TOTAL DEMO MEMBERS', value: users.length },
            { label: 'PENDING APPLICATIONS', value: pendingApps.length },
            { label: 'APPROVED MEMBERS', value: approvedMembers.length },
            { label: 'SUSPENDED MEMBERS', value: suspendedMembers.length }
          ].map((stat) => (
            <div key={stat.label} className="bg-gallery border border-limestone p-6">
              <p className="editorial-label">{stat.label}</p>
              <p className="font-serif text-4xl text-charcoal mt-2">{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Recent Applications */}
        <section className="bg-gallery border border-limestone p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-limestone pb-4">
            <h2 className="font-serif text-2xl text-charcoal">Recent Membership Applications</h2>
            <Link
              to="/demo-admin/applications"
              className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
            >
              Manage All →
            </Link>
          </div>

          <div className="divide-y divide-limestone">
            {applications.slice(0, 5).map((app) => (
              <div
                key={app.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-medium text-charcoal">
                    {app.firstName} {app.lastName} ·{' '}
                    <span className="font-normal text-stone">{app.companyName}</span>
                  </p>
                  <p className="text-xs text-stone">
                    {app.classification} · Ref {app.referenceId} · Submitted {app.submittedAt}
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] bg-ivory border border-limestone w-fit">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gallery border border-limestone p-6 space-y-3">
            <p className="editorial-label-bronze">APPLICATIONS</p>
            <h3 className="font-serif text-2xl">Approval Workflow</h3>
            <p className="text-xs text-stone leading-relaxed">
              Approve or reject submitted applications and immediately synchronize member access in
              the portal.
            </p>
            <Button to="/demo-admin/applications" variant="primary" size="sm">
              Review Applications
            </Button>
          </div>
          <div className="bg-gallery border border-limestone p-6 space-y-3">
            <p className="editorial-label-bronze">MEMBERS</p>
            <h3 className="font-serif text-2xl">Trade Tiers & Status</h3>
            <p className="text-xs text-stone leading-relaxed">
              Assign 30%, 35%, or 40% trade privileges, or test the suspended-account portal state.
            </p>
            <Button to="/demo-admin/members" variant="secondary" size="sm">
              Manage Members
            </Button>
          </div>
          <div className="bg-gallery border border-limestone p-6 space-y-3">
            <p className="editorial-label-bronze">LIBRARY ({resources.length})</p>
            <h3 className="font-serif text-2xl">Resource Control</h3>
            <p className="text-xs text-stone leading-relaxed">
              Add, categorize, feature, or remove professional catalogs and specification guides.
            </p>
            <Button to="/demo-admin/resources" variant="secondary" size="sm">
              Manage Resources
            </Button>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
};
