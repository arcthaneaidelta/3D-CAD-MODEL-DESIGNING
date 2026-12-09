import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { DemoUser, MembershipStatus, TradeDiscountLevel } from '../../types';

export const AdminMembersPage: React.FC = () => {
  const { users, projects, updateMemberStatus, updateMemberDiscount } = useDemo();
  const [selected, setSelected] = useState<DemoUser | null>(null);

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">MEMBER DIRECTORY</p>
          <h1 className="font-serif text-4xl text-charcoal">Member Management</h1>
          <p className="text-sm text-stone">
            Adjust membership status (including suspension) and assign one of the three approved
            professional trade discount levels (30%, 35%, 40%).
          </p>
        </div>

        <div className="bg-gallery border border-limestone overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[780px]">
            <thead className="bg-porcelain border-b border-limestone text-[11px] uppercase tracking-[0.16em] text-stone">
              <tr>
                <th className="px-6 py-3.5 font-medium">Member</th>
                <th className="px-6 py-3.5 font-medium">Company</th>
                <th className="px-6 py-3.5 font-medium">Classification</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
                <th className="px-6 py-3.5 font-medium">Trade Privilege</th>
                <th className="px-6 py-3.5 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-limestone">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-porcelain/50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-charcoal">
                      {u.firstName} {u.lastName}
                    </p>
                    <p className="text-xs text-stone">{u.email}</p>
                  </td>
                  <td className="px-6 py-4">{u.company}</td>
                  <td className="px-6 py-4 text-xs text-stone">{u.classification}</td>
                  <td className="px-6 py-4">
                    <select
                      value={u.status}
                      onChange={(e) =>
                        updateMemberStatus(u.id, e.target.value as MembershipStatus)
                      }
                      aria-label={`Status for ${u.firstName}`}
                      className="bg-porcelain border border-limestone px-2.5 py-1.5 text-xs uppercase tracking-wider"
                    >
                      <option value="approved">Approved</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={u.tradeDiscount}
                      onChange={(e) =>
                        updateMemberDiscount(u.id, Number(e.target.value) as TradeDiscountLevel)
                      }
                      aria-label={`Trade privilege for ${u.firstName}`}
                      className="bg-porcelain border border-limestone px-2.5 py-1.5 text-xs font-medium text-olive"
                    >
                      <option value={30}>30% Trade</option>
                      <option value={35}>35% Trade</option>
                      <option value={40}>40% Trade</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(u)}
                      className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
                    >
                      Inspect
                    </button>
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
        subtitle={selected?.company}
      >
        {selected && (
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-2 gap-4 bg-porcelain border border-limestone p-4">
              <div>
                <p className="editorial-label">EMAIL</p>
                <p className="mt-1">{selected.email}</p>
              </div>
              <div>
                <p className="editorial-label">LOCATION</p>
                <p className="mt-1">{selected.location}</p>
              </div>
              <div>
                <p className="editorial-label">CREDENTIALS</p>
                <p className="mt-1">{selected.credentials}</p>
              </div>
              <div>
                <p className="editorial-label">TRADE PRIVILEGE</p>
                <p className="mt-1 text-olive font-medium">{selected.tradeDiscount}%</p>
              </div>
            </div>

            <div>
              <p className="editorial-label-bronze mb-2">ASSOCIATED DEMO PROJECTS</p>
              {projects.filter((p) => p.ownerId === selected.id).length === 0 ? (
                <p className="text-xs text-stone">No projects created by this member yet.</p>
              ) : (
                <div className="divide-y divide-limestone border border-limestone bg-gallery">
                  {projects
                    .filter((p) => p.ownerId === selected.id)
                    .map((p) => (
                      <div key={p.id} className="p-3 flex justify-between text-xs">
                        <span className="font-medium text-charcoal">{p.name}</span>
                        <span className="text-stone">
                          {p.classification} · {p.artworkIds.length} artworks
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
};
