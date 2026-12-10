import React, { useState } from 'react';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types/finsario';

export const UserManagementPage: React.FC = () => {
  const { users, companies, addUser, updateUser, removeUser } = useApp();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [removeTargetId, setRemoveTargetId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    assignedCompanyId: companies[0]?.id ?? 'alder-finch',
    role: 'client' as UserRole,
    mfaEnabled: false,
  });

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addUser({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      assignedCompanyId: form.role === 'admin' ? null : form.assignedCompanyId,
      status: 'Active',
      mfaEnabled: form.mfaEnabled,
    });
    setForm({
      name: '',
      email: '',
      assignedCompanyId: companies[0]?.id ?? 'alder-finch',
      role: 'client',
      mfaEnabled: false,
    });
    setAddOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-display text-3xl text-[#252B28]">User Management</h1>
          <p className="text-sm text-[#777D75] mt-1">
            Invite client stakeholders and manage workspace access.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Invite user
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-[#777D75] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="w-full pl-9 pr-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9]"
        />
      </div>

      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#DDE1D9] bg-[#F6F5F0] text-left text-xs text-[#777D75]">
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Assigned Company</th>
                <th className="py-3 px-4 font-medium">Role</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE1D9]/60">
              {filtered.map((u) => {
                const compName =
                  companies.find((c) => c.id === u.assignedCompanyId)?.name ?? 'All companies';
                return (
                  <tr key={u.id}>
                    <td className="py-3 px-4 font-medium text-[#252B28]">{u.name}</td>
                    <td className="py-3 px-4 text-xs font-mono-num text-[#777D75]">{u.email}</td>
                    <td className="py-3 px-4 text-xs">{compName}</td>
                    <td className="py-3 px-4 text-xs capitalize">{u.role}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() =>
                          updateUser(u.id, {
                            status: u.status === 'Active' ? 'Suspended' : 'Active',
                          })
                        }
                        className={`px-2 py-0.5 rounded-[5px] text-[11px] font-medium cursor-pointer ${
                          u.status === 'Active'
                            ? 'bg-[#527B60]/15 text-[#527B60]'
                            : 'bg-[#B18B5E]/20 text-[#B18B5E]'
                        }`}
                      >
                        {u.status}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {u.email !== 'admin@finsario.demo' && (
                        <button
                          onClick={() => setRemoveTargetId(u.id)}
                          className="p-1 text-[#777D75] hover:text-[#B46E60] cursor-pointer"
                          aria-label={`Remove ${u.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif-display text-xl text-[#252B28]">Invite User</h2>
              <button onClick={() => setAddOpen(false)} className="text-[#777D75]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium mb-1">Full name</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Oliver Grant"
                  className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email address</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="oliver@willowandco.co.uk"
                  className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Role</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  >
                    <option value="client">Client</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                {form.role === 'client' && (
                  <div>
                    <label className="block text-xs font-medium mb-1">Assigned company</label>
                    <select
                      value={form.assignedCompanyId}
                      onChange={(e) => setForm({ ...form, assignedCompanyId: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                    >
                      {companies.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="px-4 py-2 rounded-[7px] border border-[#DDE1D9] text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                >
                  Send invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Remove Confirmation */}
      {removeTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-sm w-full p-6 shadow-xl">
            <h3 className="font-serif-display text-lg text-[#252B28] mb-2">Remove user?</h3>
            <p className="text-xs text-[#777D75] mb-5">
              This user will no longer have access to their assigned workspace.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRemoveTargetId(null)}
                className="px-3.5 py-2 rounded-[7px] border border-[#DDE1D9] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  removeUser(removeTargetId);
                  setRemoveTargetId(null);
                }}
                className="px-3.5 py-2 rounded-[7px] bg-[#B46E60] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
              >
                Remove user
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
