import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Check, Clock, Play } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';

export const EducationPage: React.FC = () => {
  const { events, recordings, registeredEventSlugs, toggleEventRegistration, showToast } = useDemo();
  const [activeRecording, setActiveRecording] = useState<(typeof recordings)[0] | null>(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultForm, setConsultForm] = useState({
    topic: 'Project Art Curation & Sizing',
    date: '2027-01-20',
    time: '11:00 AM EST',
    notes: ''
  });

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultOpen(false);
    showToast('Private Zoom consultation request recorded (demonstration)');
  };

  return (
    <PublicLayout>
      <section className="py-20 sm:py-24 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <p className="editorial-label-bronze">PROFESSIONAL EDUCATION</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
              Curatorial learning for design practices.
            </h1>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
              Join Discover the World of Sheffield sessions, Live Lunch & Learn programs, recorded
              presentations, and private Zoom consultations. All dates below are demonstration
              schedules.
            </p>
          </div>
          <Button variant="primary" onClick={() => setConsultOpen(true)}>
            Request Private Zoom Consultation
          </Button>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="editorial-label-bronze mb-3">UPCOMING SESSIONS (SAMPLE)</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-10">
            Live Webinars & Lunch & Learn
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {events.map((ev) => {
              const isRegistered = registeredEventSlugs.includes(ev.slug);
              return (
                <article key={ev.slug} className="bg-gallery border border-limestone flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-porcelain">
                    <img src={ev.image} alt={ev.title} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <p className="editorial-label-bronze">{ev.category}</p>
                      <h3 className="font-serif text-2xl text-charcoal leading-snug">{ev.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-stone">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-bronze" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-bronze" />
                          {ev.duration}
                        </span>
                      </div>
                      <p className="font-sans text-sm text-stone leading-relaxed">{ev.description}</p>
                    </div>

                    <div className="pt-4 border-t border-limestone flex items-center justify-between gap-3">
                      <Link
                        to={`/education/${ev.slug}`}
                        className="link-underline inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.14em] text-charcoal"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleEventRegistration(ev.slug)}
                        className={`px-4 py-2 font-sans text-[11px] uppercase tracking-[0.14em] border transition-colors inline-flex items-center gap-1.5 ${
                          isRegistered
                            ? 'bg-ivory text-olive border-olive'
                            : 'bg-olive text-porcelain border-olive hover:bg-olive-dark'
                        }`}
                      >
                        {isRegistered && <Check className="w-3.5 h-3.5" />}
                        <span>{isRegistered ? 'Registered' : 'Register'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recorded Presentations */}
      <section className="py-20 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="editorial-label-bronze mb-3">ON-DEMAND ARCHIVE</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-10">
            Recorded Presentations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recordings.map((rec) => (
              <div key={rec.id} className="bg-gallery border border-limestone grid grid-cols-1 sm:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setActiveRecording(rec)}
                  className="sm:col-span-5 relative group overflow-hidden bg-woodland-deep aspect-[4/3] sm:aspect-auto"
                >
                  <img
                    src={rec.thumbnail}
                    alt={rec.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-porcelain/90 text-charcoal flex items-center justify-center">
                      <Play className="w-4 h-4 ml-0.5" />
                    </span>
                  </span>
                </button>
                <div className="sm:col-span-7 p-6 space-y-3">
                  <p className="editorial-label">{rec.category} · {rec.duration}</p>
                  <h3 className="font-serif text-2xl text-charcoal">{rec.title}</h3>
                  <p className="font-sans text-sm text-stone leading-relaxed">{rec.description}</p>
                  <button
                    type="button"
                    onClick={() => setActiveRecording(rec)}
                    className="link-underline pt-1 font-sans text-xs uppercase tracking-[0.16em] text-olive"
                  >
                    Preview Presentation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recording Preview Modal */}
      <Modal
        open={Boolean(activeRecording)}
        onClose={() => setActiveRecording(null)}
        title={activeRecording?.title}
        subtitle={`${activeRecording?.category ?? ''} · ${activeRecording?.duration ?? ''}`}
      >
        {activeRecording && (
          <div className="space-y-5">
            <div className="relative aspect-video bg-woodland-deep overflow-hidden flex items-center justify-center">
              <img
                src={activeRecording.thumbnail}
                alt={activeRecording.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 text-center px-6 space-y-3 text-porcelain">
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-bronze">
                  DEMONSTRATION MEDIA PREVIEW
                </p>
                <p className="font-serif text-2xl sm:text-3xl">{activeRecording.title}</p>
                <p className="font-sans text-xs text-porcelain/75 max-w-md mx-auto">
                  In production, recorded presentations stream through the authenticated member
                  video platform.
                </p>
              </div>
            </div>
            <p className="font-sans text-sm text-stone leading-relaxed">
              {activeRecording.description}
            </p>
          </div>
        )}
      </Modal>

      {/* Consultation Modal */}
      <Modal
        open={consultOpen}
        onClose={() => setConsultOpen(false)}
        title="Request a Private Zoom Consultation"
        subtitle="CURATORIAL ADVISORY (DEMONSTRATION)"
      >
        <form onSubmit={handleConsultSubmit} className="space-y-4">
          <div>
            <label className="block editorial-label mb-1.5">Preferred Topic</label>
            <input
              type="text"
              required
              value={consultForm.topic}
              onChange={(e) => setConsultForm({ ...consultForm, topic: e.target.value })}
              className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block editorial-label mb-1.5">Preferred Date</label>
              <input
                type="date"
                required
                value={consultForm.date}
                onChange={(e) => setConsultForm({ ...consultForm, date: e.target.value })}
                className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Preferred Time</label>
              <input
                type="text"
                required
                value={consultForm.time}
                onChange={(e) => setConsultForm({ ...consultForm, time: e.target.value })}
                className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block editorial-label mb-1.5">Additional Project Context</label>
            <textarea
              rows={3}
              value={consultForm.notes}
              onChange={(e) => setConsultForm({ ...consultForm, notes: e.target.value })}
              placeholder="Share project type, room dimensions, or specific collections of interest..."
              className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>
          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setConsultOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Submit Consultation Request
            </Button>
          </div>
        </form>
      </Modal>
    </PublicLayout>
  );
};
