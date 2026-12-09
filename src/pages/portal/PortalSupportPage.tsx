import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalSupportPage: React.FC = () => {
  const { userProjects, supportTickets, submitSupportTicket } = useDemo();
  const [form, setForm] = useState({
    category: 'Artwork Inquiries',
    subject: '',
    description: '',
    projectId: userProjects[0]?.id ?? '',
    contactPreference: 'Email'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSupportTicket(form);
    setSubmitted(true);
    setForm({ ...form, subject: '', description: '' });
  };

  return (
    <PortalLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">DEDICATED ADVISORY DESK</p>
          <h1 className="font-serif text-4xl text-charcoal">Professional Support</h1>
          <p className="text-sm text-stone">
            Reach our team for membership assistance, artwork specifications, project support, or
            commercial questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-gallery border border-limestone p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <span className="w-11 h-11 mx-auto rounded-full bg-ivory border border-olive/30 flex items-center justify-center text-olive">
                  <Check className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-3xl text-charcoal">Support Request Logged</h2>
                <p className="text-sm text-stone">
                  Your inquiry has been recorded in your demonstration account activity.
                </p>
                <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block editorial-label mb-1.5">Inquiry Category</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    >
                      <option>Membership Assistance</option>
                      <option>Artwork Inquiries</option>
                      <option>Project Assistance</option>
                      <option>Resource Support</option>
                      <option>Commercial Questions</option>
                    </select>
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Related Project</label>
                    <select
                      value={form.projectId}
                      onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    >
                      <option value="">None / General</option>
                      {userProjects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block editorial-label mb-1.5">Subject *</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block editorial-label mb-1.5">Description *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block editorial-label mb-1.5">Contact Preference</label>
                  <div className="flex gap-4 text-sm">
                    {['Email', 'Telephone', 'Zoom Consultation'].map((pref) => (
                      <label key={pref} className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="pref"
                          checked={form.contactPreference === pref}
                          onChange={() => setForm({ ...form, contactPreference: pref })}
                          className="accent-olive"
                        />
                        <span>{pref}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button type="submit" variant="primary" withArrow>
                  Submit Support Request
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gallery border border-limestone p-6 space-y-3">
              <p className="editorial-label-bronze">RECENT SUPPORT REQUESTS</p>
              {supportTickets.length === 0 ? (
                <p className="text-sm text-stone">
                  No support requests submitted in this demonstration session yet.
                </p>
              ) : (
                <div className="divide-y divide-limestone">
                  {supportTickets.map((t) => (
                    <div key={t.id} className="py-3 text-sm">
                      <p className="font-medium text-charcoal">{t.subject}</p>
                      <p className="text-xs text-stone">
                        {t.category} · {t.createdAt} · {t.status}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};
