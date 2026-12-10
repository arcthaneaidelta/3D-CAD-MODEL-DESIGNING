import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { useStride } from '../../context/StrideContext';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, subtitle }) => (
  <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858982]">{eyebrow}</p>
    <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#292D2B] max-w-3xl leading-tight">
      {title}
    </h1>
    <p className="mt-4 text-lg text-[#5A5E58] max-w-2xl leading-relaxed">{subtitle}</p>
  </section>
);

export const FeaturesPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader
      eyebrow="Platform Overview"
      title="One unified performance environment."
      subtitle="Replace scattered spreadsheets and disconnected apps with a single source of truth for readiness, training load, and athlete progression."
    />
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { title: 'Squad Readiness', desc: 'Daily readiness scoring combining fitness, strength, endurance, and recovery.' },
        { title: 'Athlete Profiles', desc: 'Complete individual trajectories, personal records, goals, and coaching notes.' },
        { title: 'Training Calendar', desc: 'Plan strength, endurance, speed, and recovery blocks across your entire squad.' },
        { title: 'Goal Tracking', desc: 'Assign measurable targets to athletes or position groups and track completion.' },
        { title: 'PDF Reporting', desc: 'Generate clean, exportable performance reports for coaching staff and leadership.' },
        { title: 'Team Collaboration', desc: 'Celebrate personal bests and milestones in an internal team activity feed.' },
      ].map((f) => (
        <div key={f.title} className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-[#292D2B]">{f.title}</h3>
          <p className="mt-2 text-sm text-[#5A5E58] leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </section>
    <div className="mt-12 text-center">
      <Link
        to="/login"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#20362F] text-white text-sm font-semibold hover:bg-[#172923] transition-colors"
      >
        <span>Launch interactive demo</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
);

export const PerformancePage: React.FC = () => (
  <div className="pb-24">
    <PageHeader
      eyebrow="Performance Intelligence"
      title="Four pillars. Connected."
      subtitle="Understand how aerobic fitness, maximal strength, repeat-sprint endurance, and overnight recovery interact across a season."
    />
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { name: 'Fitness Monitoring', items: ['VO2 max estimates', 'Resting heart rate', 'Training load balance'] },
        { name: 'Strength Development', items: ['Back squat, bench & deadlift', 'Vertical jump power', 'Position-group benchmarks'] },
        { name: 'Endurance & Work Capacity', items: ['Weekly running distance', 'High-intensity efforts', 'Sprint distribution'] },
        { name: 'Recovery Monitoring', items: ['Overnight HRV trends', 'Sleep duration tracking', 'Baseline deviation alerts'] },
      ].map((p) => (
        <div key={p.name} className="bg-white border border-[#E7E6E0] rounded-2xl p-7">
          <h3 className="text-xl font-semibold text-[#292D2B]">{p.name}</h3>
          <ul className="mt-4 space-y-2.5">
            {p.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-[#5A5E58]">
                <CheckCircle2 className="w-4 h-4 text-[#20362F]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  </div>
);

export const AthletesMarketingPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader
      eyebrow="Athlete Development"
      title="Every athlete has a different trajectory."
      subtitle="Give athletes a clear, motivating view of their own readiness, personal records, recovery trends, and assigned goals."
    />
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <h3 className="text-2xl font-semibold text-[#292D2B]">Dedicated Athlete Experience</h3>
          <p className="text-sm text-[#5A5E58] leading-relaxed">
            Inside the interactive demo, switch to the Athlete role at any time to explore Jordan
            Bennett’s personal dashboard, goals, recovery metrics, and achievement sharing.
          </p>
        </div>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#20362F] text-white text-sm font-semibold hover:bg-[#172923] transition-colors shrink-0"
        >
          <span>Try Athlete View</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </div>
);

export const TeamsMarketingPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader
      eyebrow="Team Management"
      title="Built for clubs, academies, and performance staff."
      subtitle="Compare position groups, spot athletes needing attention, and coordinate strength, conditioning, and recovery from one workspace."
    />
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#20362F] text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <h3 className="text-2xl font-semibold">Northstar Athletics · Demo Squad</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            Explore a complete 24-athlete fictional squad with realistic readiness, HRV, strength,
            and endurance data.
          </p>
        </div>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#20362F] text-sm font-semibold hover:bg-[#F5F4EF] transition-colors shrink-0"
        >
          <span>Open Coach Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </div>
);

export const AboutPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader
      eyebrow="About STRIDE"
      title="Designed for sports science clarity."
      subtitle="STRIDE is an interactive commercial product demonstration showcasing how modern teams can unify athlete monitoring, strength & conditioning, and recovery."
    />
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-8 max-w-3xl space-y-4">
        <h3 className="text-lg font-semibold text-[#292D2B]">Demonstration Notice</h3>
        <p className="text-sm text-[#5A5E58] leading-relaxed">
          All athletes, organizations, physiological measurements, and wearable synchronizations in
          this application are illustrative demonstration data running locally in your browser.
        </p>
      </div>
    </section>
  </div>
);

export const ContactPage: React.FC = () => {
  const { addToast } = useStride();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    addToast('Inquiry received (Demo)', 'Thank you for exploring STRIDE.');
  };

  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Contact"
        title="Start a conversation."
        subtitle="Interested in building a custom performance intelligence platform for your organization? Send us a note."
      />
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 bg-white border border-[#E7E6E0] rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#4E7A5B] mx-auto" />
              <h3 className="text-xl font-semibold text-[#292D2B]">Message received</h3>
              <p className="text-sm text-[#5A5E58]">
                This is a demo contact form. You can also jump straight into the live platform.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium mt-2"
              >
                Enter interactive demo
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] bg-[#F5F4EF]/50 text-sm focus:outline-none focus:border-[#20362F]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
                  Organization Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="alex@club.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] bg-[#F5F4EF]/50 text-sm focus:outline-none focus:border-[#20362F]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your team and performance goals..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] bg-[#F5F4EF]/50 text-sm focus:outline-none focus:border-[#20362F]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#20362F] text-white text-sm font-semibold hover:bg-[#172923] transition-colors"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex items-start gap-4">
            <Mail className="w-5 h-5 text-[#20362F] mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#292D2B]">Demo Environment</p>
              <p className="text-xs text-[#858982] mt-1">
                All features are unlocked in the interactive client demonstration.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex items-start gap-4">
            <MapPin className="w-5 h-5 text-[#20362F] mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#292D2B]">Northstar Athletics</p>
              <p className="text-xs text-[#858982] mt-1">
                Fictional demonstration club · Season 2026–2027
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
