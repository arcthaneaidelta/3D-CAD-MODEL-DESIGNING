import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, ArrowRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const AdminOverviewPage: React.FC = () => {
  const { employers, jobs, applications, notifications, markNotificationRead } =
    useAppStore();

  const pendingEmployers = employers.filter(
    (e) => e.verificationStatus === 'Pending Review'
  ).length;
  const pendingJobs = jobs.filter((j) => j.status === 'Pending Review').length;
  const publishedJobs = jobs.filter((j) => j.status === 'Published').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A]">
          Administration Overview
        </h1>
        <p className="text-sm text-[#747A74] mt-1">
          Monitor employer KYB verifications, moderate paid job listings, and review applications.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Total Employers</p>
          <p className="font-serif text-3xl text-[#292D2A] mt-1">{employers.length}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Pending Verifications</p>
          <p className="font-serif text-3xl text-[#B48A4D] mt-1">{pendingEmployers}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Pending Job Reviews</p>
          <p className="font-serif text-3xl text-[#B48A4D] mt-1">{pendingJobs}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Published Listings</p>
          <p className="font-serif text-3xl text-[#47765C] mt-1">{publishedJobs}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Total Job Listings</p>
          <p className="font-serif text-3xl text-[#292D2A] mt-1">{jobs.length}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74]">Total Applications</p>
          <p className="font-serif text-3xl text-[#24483F] mt-1">{applications.length}</p>
        </div>
      </div>

      {/* Notifications / Recent Activity */}
      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E6DE] flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#24483F]" />
          <h2 className="font-serif text-xl text-[#292D2A]">Recent Activity & Notifications</h2>
        </div>

        <div className="divide-y divide-[#E8E6DE]">
          {notifications.map((n) => (
            <Link
              key={n.id}
              to={n.targetRoute}
              onClick={() => markNotificationRead(n.id)}
              className={`px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F7F6F1]/60 transition-colors ${
                !n.read ? 'bg-[#F7F6F1]/40' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-[#B87962]" />
                  )}
                  <p className="text-sm font-semibold text-[#292D2A]">{n.title}</p>
                </div>
                <p className="text-xs text-[#747A74] mt-0.5">{n.message}</p>
                <p className="text-[11px] text-[#747A74] mt-1">{n.createdAt}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#747A74] shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
