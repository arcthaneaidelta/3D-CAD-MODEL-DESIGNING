import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Eye, X, Check } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Application, ApplicationStatus } from '../../types';
import { TranslationPreview } from '../../components/common/TranslationPreview';

export const EmployerDashboardPage: React.FC = () => {
  const {
    employers,
    activeEmployerId,
    jobs,
    applications,
    updateApplicationStatus,
    updateEmployerProfile,
  } = useAppStore();

  const employer = employers.find((e) => e.id === activeEmployerId) || employers[0];
  const myJobs = jobs.filter((j) => j.employerId === employer.id);
  const myApps = applications.filter((a) => a.employerId === employer.id);

  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [contactPerson, setContactPerson] = useState(employer.contactPerson);
  const [contactEmail, setContactEmail] = useState(employer.contactEmail);
  const [profileSaved, setProfileSaved] = useState(false);

  const activeCount = myJobs.filter((j) => j.status === 'Published').length;
  const pendingCount = myJobs.filter(
    (j) => j.status === 'Pending Review' || j.status === 'Pending Payment'
  ).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmployerProfile(employer.id, { contactPerson, contactEmail });
    setEditingProfile(false);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#292D2A]">
            Welcome back, {employer.legalName}.
          </h1>
          <p className="text-sm text-[#747A74] mt-0.5">
            Manage your job listings, review translated candidate applications, and monitor verification.
          </p>
        </div>

        <Link
          to="/employer/jobs/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Job Listing</span>
        </Link>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74] font-medium">Active Listings</p>
          <p className="font-serif text-3xl text-[#24483F] mt-1">{activeCount}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74] font-medium">Pending Listings</p>
          <p className="font-serif text-3xl text-[#B48A4D] mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74] font-medium">Total Applications</p>
          <p className="font-serif text-3xl text-[#292D2A] mt-1">{myApps.length}</p>
        </div>
        <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
          <p className="text-xs text-[#747A74] font-medium">Profile Verification</p>
          <p className="text-sm font-bold text-[#24483F] mt-2">
            {employer.verificationStatus}
          </p>
        </div>
      </div>

      {/* Job Listings Table */}
      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E6DE] flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#292D2A]">My Job Listings</h2>
          <span className="text-xs text-[#747A74]">{myJobs.length} total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F6F1] text-[#747A74] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 font-semibold">Job Title</th>
                <th className="px-6 py-3 font-semibold">Location</th>
                <th className="px-6 py-3 font-semibold">Created</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E6DE]">
              {myJobs.map((job) => (
                <tr key={job.id} className="hover:bg-[#F7F6F1]/50">
                  <td className="px-6 py-4 font-semibold text-[#292D2A]">{job.title}</td>
                  <td className="px-6 py-4 text-[#747A74]">
                    {job.city}, {job.country}
                  </td>
                  <td className="px-6 py-4 text-[#747A74]">{job.postedDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        job.status === 'Published'
                          ? 'bg-[#47765C]/15 text-[#47765C]'
                          : job.status === 'Rejected'
                          ? 'bg-[#AD625B]/15 text-[#AD625B]'
                          : 'bg-[#B48A4D]/15 text-[#B48A4D]'
                      }`}
                    >
                      {job.status}
                    </span>
                    {job.rejectionReason && (
                      <p className="text-[11px] text-[#AD625B] mt-1">{job.rejectionReason}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {job.status === 'Pending Payment' ? (
                      <Link
                        to="/employer/billing"
                        className="text-[#24483F] font-semibold underline"
                      >
                        Complete Payment
                      </Link>
                    ) : job.status === 'Published' ? (
                      <Link
                        to={`/jobs/${job.slug}`}
                        className="text-[#24483F] font-semibold hover:underline"
                      >
                        View Live
                      </Link>
                    ) : (
                      <span className="text-[#747A74]">In Moderation</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Applications */}
      <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E6DE] flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#292D2A]">Candidate Applications</h2>
          <span className="text-xs text-[#747A74]">{myApps.length} received</span>
        </div>

        <div className="divide-y divide-[#E8E6DE]">
          {myApps.length === 0 ? (
            <p className="p-6 text-sm text-[#747A74]">No applications yet.</p>
          ) : (
            myApps.map((app) => (
              <div
                key={app.id}
                className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-[#F7F6F1]/50"
              >
                <div>
                  <p className="text-sm font-semibold text-[#292D2A]">
                    {app.answers.fullName}
                  </p>
                  <p className="text-xs text-[#747A74]">
                    {app.jobTitle} • {app.submittedDate} • Ref: {app.referenceNumber}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={app.status}
                    onChange={(e) =>
                      updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-[#E8E6DE] bg-[#F7F6F1] text-xs font-medium"
                  >
                    <option value="New">New</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => setSelectedApp(app)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Summary</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Company Profile */}
      <div className="bg-white border border-[#E8E6DE] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl text-[#292D2A]">Company Profile</h2>
          {!editingProfile && (
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="text-xs font-semibold text-[#24483F] hover:underline"
            >
              Edit Details
            </button>
          )}
        </div>

        {profileSaved && (
          <div className="mb-4 p-3 rounded-lg bg-[#47765C]/15 text-[#47765C] text-xs font-medium flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Company profile updated locally.</span>
          </div>
        )}

        {editingProfile ? (
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Contact Person</label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Contact Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#24483F] text-white text-xs font-semibold"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-4 py-2 rounded-lg border border-[#E8E6DE] text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-[#747A74] block">Legal Name</span>
              <span className="font-semibold">{employer.legalName}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Contact Person</span>
              <span className="font-semibold">{employer.contactPerson}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Contact Email</span>
              <span className="font-semibold">{employer.contactEmail}</span>
            </div>
          </div>
        )}
      </div>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="bg-[#F7F6F1] border border-[#E8E6DE] rounded-2xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-2xl text-[#292D2A]">
                  {selectedApp.answers.fullName}
                </h3>
                <p className="text-xs text-[#747A74]">
                  Applied for {selectedApp.jobTitle} • Ref: {selectedApp.referenceNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-lg bg-white border border-[#E8E6DE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <TranslationPreview
              answers={selectedApp.answers}
              jobTitle={selectedApp.jobTitle}
              companyName={selectedApp.companyName}
            />
          </div>
        </div>
      )}
    </div>
  );
};
