import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 space-y-6">
        <h1 className="font-serif text-4xl text-[#292D2A]">Contact EUROBRIDGE</h1>
        <p className="text-sm text-[#747A74] leading-relaxed">
          Have questions about the demonstration, employer onboarding, or candidate support? Send us a message below.
        </p>

        <div className="space-y-4 pt-2 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#24483F] mt-1" />
            <div>
              <p className="font-semibold text-[#292D2A]">Demo Contact Email</p>
              <p className="text-[#747A74]">demo@eurobridge-example.eu</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#24483F] mt-1" />
            <div>
              <p className="font-semibold text-[#292D2A]">Target Markets</p>
              <p className="text-[#747A74]">
                Germany • Austria • Switzerland • Netherlands
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8">
        {sent ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#47765C] mx-auto" />
            <h2 className="font-serif text-2xl text-[#292D2A]">Message Received (Demo)</h2>
            <p className="text-sm text-[#747A74]">
              Thank you for your inquiry. In this frontend demonstration, no external email is sent.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Message *</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
