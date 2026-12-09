import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalProfilePage: React.FC = () => {
  const { currentUser, updateCurrentUserProfile, logout, showToast } = useDemo();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: currentUser?.firstName ?? '',
    lastName: currentUser?.lastName ?? '',
    phone: currentUser?.phone ?? '',
    location: currentUser?.location ?? '',
    company: currentUser?.company ?? '',
    website: currentUser?.website ?? '',
    businessAddress: currentUser?.businessAddress ?? '',
    businessPhone: currentUser?.businessPhone ?? '',
    credentials: currentUser?.credentials ?? '',
    primaryMarket: currentUser?.primaryMarket ?? ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile(form);
  };

  if (!currentUser) return null;

  return (
    <PortalLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">ACCOUNT MANAGEMENT</p>
          <h1 className="font-serif text-4xl text-charcoal">Professional Profile</h1>
          <p className="text-sm text-stone">
            Manage your studio details, notification preferences, and demonstration security
            settings.
          </p>
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* Personal */}
            <div className="bg-gallery border border-limestone p-6 space-y-4">
              <h2 className="font-serif text-2xl text-charcoal">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block editorial-label mb-1">First Name</label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Last Name</label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Telephone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Company */}
            <div className="bg-gallery border border-limestone p-6 space-y-4">
              <h2 className="font-serif text-2xl text-charcoal">Company & Credentials</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block editorial-label mb-1">Company Name</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Website</label>
                  <input
                    type="text"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block editorial-label mb-1">Business Address</label>
                  <input
                    type="text"
                    value={form.businessAddress}
                    onChange={(e) => setForm({ ...form, businessAddress: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Credentials</label>
                  <input
                    type="text"
                    value={form.credentials}
                    onChange={(e) => setForm({ ...form, credentials: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block editorial-label mb-1">Primary Market</label>
                  <input
                    type="text"
                    value={form.primaryMarket}
                    onChange={(e) => setForm({ ...form, primaryMarket: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <Button type="submit" variant="primary" size="sm">
                Save Profile Changes
              </Button>
            </div>
          </div>

          {/* Right Sidebar: Membership + Simulated Security */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gallery border border-limestone p-6 space-y-3 text-sm">
              <p className="editorial-label-bronze">MEMBERSHIP SUMMARY</p>
              <div className="flex justify-between py-1.5 border-b border-limestone">
                <span className="text-stone">Status</span>
                <span className="uppercase text-xs font-medium text-olive">{currentUser.status}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-limestone">
                <span className="text-stone">Classification</span>
                <span>{currentUser.classification}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-limestone">
                <span className="text-stone">Trade Privilege</span>
                <span className="font-medium text-olive">{currentUser.tradeDiscount}%</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-stone">Member Since</span>
                <span>{currentUser.createdAt}</span>
              </div>
            </div>

            <div className="bg-gallery border border-limestone p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-bronze" />
                <p className="editorial-label-bronze">SECURITY SETTINGS (SIMULATED)</p>
              </div>
              <label className="flex items-center justify-between text-sm cursor-pointer">
                <span>Multi-Factor Authentication (Demo)</span>
                <input
                  type="checkbox"
                  checked={currentUser.mfaEnabled}
                  onChange={(e) => updateCurrentUserProfile({ mfaEnabled: e.target.checked })}
                  className="accent-olive"
                />
              </label>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() =>
                  showToast('Simulated password update dialog — production uses server auth')
                }
              >
                Change Password (Demo)
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="w-full border border-limestone"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
              >
                Sign Out of Session
              </Button>
              <p className="text-[11px] text-stone leading-relaxed">
                These controls illustrate the planned member UX and do not activate real server
                security mechanisms.
              </p>
            </div>
          </div>
        </form>
      </div>
    </PortalLayout>
  );
};
