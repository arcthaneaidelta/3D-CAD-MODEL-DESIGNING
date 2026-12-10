import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { currentUser, updateCurrentUser, notifications, updateNotifications, resetDemoData } =
    useApp();
  const [name, setName] = useState(currentUser?.name ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');

  if (!currentUser) return null;

  return (
    <div className="space-y-6 animate-fade-slide-up max-w-3xl">
      <div>
        <h1 className="font-serif-display text-3xl text-[#252B28]">Settings</h1>
        <p className="text-sm text-[#777D75] mt-1">
          Manage your profile, notification preferences, and demo environment.
        </p>
      </div>

      {/* Profile */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateCurrentUser({ name, email });
        }}
        className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-4"
      >
        <h2 className="font-semibold text-base text-[#252B28]">Profile</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
        >
          Save profile
        </button>
      </form>

      {/* Notifications */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-3">
        <h2 className="font-semibold text-base text-[#252B28]">Notifications</h2>
        {[
          { key: 'reportGenerated' as const, label: 'Report generated' },
          { key: 'newDataUploaded' as const, label: 'New monthly data uploaded' },
          { key: 'monthlyReminders' as const, label: 'Monthly reporting reminders' },
        ].map((item) => (
          <label key={item.key} className="flex items-center justify-between py-1.5 text-sm cursor-pointer">
            <span>{item.label}</span>
            <input
              type="checkbox"
              checked={notifications[item.key]}
              onChange={(e) => updateNotifications({ [item.key]: e.target.checked })}
              className="accent-[#29463C]"
            />
          </label>
        ))}
      </div>

      {/* Reset Demo */}
      {currentUser.role === 'admin' && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-base text-[#252B28]">Reset Demo Data</h2>
            <p className="text-xs text-[#777D75] mt-0.5">
              Restore all seeded companies, reports, users, and figures to their initial state.
            </p>
          </div>
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[7px] border border-[#B46E60] text-[#B46E60] text-xs font-semibold hover:bg-[#B46E60]/10 cursor-pointer self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset demo data
          </button>
        </div>
      )}
    </div>
  );
};
