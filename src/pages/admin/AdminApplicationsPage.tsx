import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { MembershipApplication } from '../../types';

export const AdminApplicationsPage: React.FC = () => {
  const { applications, reviewApplication } = useDemo();
  const [selected, setSelected] = useState<MembershipApplication | null>(null);
  const [notes, setNotes] = useState('');

  const openApp = (app: MembershipApplication) => {
    setSelected(app);
    setNotes(app.internalNotes);
  };

  const handleDecision = (status: 'approved' | 'rejected' | 'pending') => {
    if (!selected) return;
    reviewApplication(selected.id, status, notes);
    setSelected(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">ADMISSION REVIEW</p>
          <h1 className="font-serif text-4xl text-charcoal">Membership Applications</h1>
          <p className="text-sm text-stone">
            Approving an application immediately activates the applicant’s demonstration account for
            Member Portal access.
          </p>
        </div>

        <div className="bg-gallery border border-limestone overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[720px]">
            <thead className="bg-porcelain border-b border-limestone text-[11px] uppercase tracking-[0.16em] text-stone">
              <tr>
                <th className="px-6 py-3.5 font-medium">Applicant</th>
                <th className="px-6 py-3.5 font-medium">Company</th>
                <th className="px-6 py-3.5 font-medium">Classification</th>
                <th className="px-6 py-3.5 font-medium">Submitted</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
                <th className="px-6 py-3.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-limestone">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-porcelain/50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-charcoal">
                      {app.firstName} {app.lastName}
                    </p>
                    <p className="text-xs text-stone">{app.email}</p>
                  </td>
                  <td className="px-6 py-4 text-charcoal">{app.companyName}</td>
                  <td className="px-6 py-4 text-xs text-stone">{app.classification}</td>
                  <td className="px-6 py-4 text-xs text-stone">{app.submittedAt}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] bg-ivory border border-limestone">
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="secondary" size="sm" onClick={() => openApp(app)}>
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.firstName} ${selected.lastName}` : ''}
        subtitle={selected ? `${selected.companyName} · ${selected.referenceId}` : ''}
      >
        {selected && (
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-porcelain border border-limestone p-4">
              <div>
                <p className="editorial-label">EMAIL & PHONE</p>
                <p className="mt-1">{selected.email}</p>
                <p className="text-stone text-xs">{selected.phone}</p>
              </div>
              <div>
                <p className="editorial-label">CLASSIFICATION</p>
                <p className="mt-1">{selected.classification}</p>
                <p className="text-stone text-xs">{selected.businessType}</p>
              </div>
              <div>
                <p className="editorial-label">CREDENTIALS</p>
                <p className="mt-1">{selected.qualifications}</p>
                <p className="text-stone text-xs">{selected.credentials || '—'}</p>
              </div>
              <div>
                <p className="editorial-label">SPECIALIZATIONS</p>
                <p className="mt-1">{selected.specializations.join(', ')}</p>
                <p className="text-stone text-xs">{selected.primaryMarket}</p>
              </div>
            </div>

            <div>
              <label className="block editorial-label mb-1.5">Internal Review Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-gallery border border-limestone p-3 text-sm"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-limestone">
              <Button variant="secondary" size="sm" onClick={() => handleDecision('pending')}>
                Mark Pending
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDecision('rejected')}>
                Reject
              </Button>
              <Button variant="primary" size="sm" onClick={() => handleDecision('approved')}>
                Approve Application
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
};
