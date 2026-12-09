import React, { useState } from 'react';
import { Calendar, Check, Clock, Play } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';

export const PortalEducationPage: React.FC = () => {
  const { events, recordings, registeredEventSlugs, toggleEventRegistration, showToast } = useDemo();
  const [consultOpen, setConsultOpen] = useState(false);
  const [playingRec, setPlayingRec] = useState<(typeof recordings)[0] | null>(null);

  const handleConsult = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultOpen(false);
    showToast('Private Zoom consultation request submitted (demonstration)');
  };

  return (
    <PortalLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">MEMBER LEARNING</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">Professional Education</h1>
            <p className="text-sm text-stone mt-1">
              Manage your webinar registrations, watch recorded studio presentations, or schedule a
              private Zoom consultation.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setConsultOpen(true)}>
            Request Zoom Consultation
          </Button>
        </div>

        {/* Upcoming Events */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl text-charcoal">Upcoming Programs (Sample Dates)</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {events.map((ev) => {
              const registered = registeredEventSlugs.includes(ev.slug);
              return (
                <article key={ev.slug} className="bg-gallery border border-limestone flex flex-col">
                  <div className="aspect-[16/10] bg-ivory overflow-hidden">
                    <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="editorial-label-bronze">{ev.category}</p>
                      <h3 className="font-serif text-2xl text-charcoal leading-snug">{ev.title}</h3>
                      <div className="flex flex-wrap gap-3 text-xs text-stone">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-bronze" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-bronze" />
                          {ev.duration}
                        </span>
                      </div>
                      <p className="text-xs text-stone leading-relaxed">{ev.description}</p>
                    </div>
                    <Button
                      variant={registered ? 'secondary' : 'primary'}
                      size="sm"
                      className="w-full"
                      onClick={() => toggleEventRegistration(ev.slug)}
                    >
                      {registered ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5" />
                          Registered (Cancel)
                        </span>
                      ) : (
                        'Register for Session'
                      )}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Recorded Presentations */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl text-charcoal">Recorded Presentations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recordings.map((rec) => (
              <div key={rec.id} className="bg-gallery border border-limestone p-5 flex gap-5 items-center">
                <button
                  type="button"
                  onClick={() => setPlayingRec(rec)}
                  className="relative w-32 aspect-[4/3] bg-woodland-deep overflow-hidden shrink-0"
                >
                  <img src={rec.thumbnail} alt={rec.title} className="w-full h-full object-cover opacity-80" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-9 h-9 rounded-full bg-porcelain/90 text-charcoal flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    </span>
                  </span>
                </button>
                <div className="space-y-1.5">
                  <p className="editorial-label">{rec.duration}</p>
                  <h3 className="font-serif text-xl text-charcoal">{rec.title}</h3>
                  <button
                    type="button"
                    onClick={() => setPlayingRec(rec)}
                    className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
                  >
                    Watch Preview →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Modal open={consultOpen} onClose={() => setConsultOpen(false)} title="Private Zoom Consultation">
        <form onSubmit={handleConsult} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Preferred Topic (e.g., Hospitality Lobby Curation)"
            className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
          />
          <div className="grid grid-cols-2 gap-4">
            <input type="date" required className="bg-gallery border border-limestone px-4 py-2.5 text-sm" />
            <input
              type="text"
              required
              placeholder="Preferred Time (EST)"
              className="bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Additional project notes..."
            className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
          />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setConsultOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Request Consultation
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(playingRec)}
        onClose={() => setPlayingRec(null)}
        title={playingRec?.title}
        subtitle="RECORDED PRESENTATION PREVIEW"
      >
        {playingRec && (
          <div className="space-y-4">
            <div className="aspect-video bg-woodland-deep relative flex items-center justify-center overflow-hidden">
              <img
                src={playingRec.thumbnail}
                alt={playingRec.title}
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <p className="relative z-10 text-porcelain font-serif text-2xl text-center px-6">
                Demonstration Media Preview ({playingRec.duration})
              </p>
            </div>
            <p className="text-sm text-stone">{playingRec.description}</p>
          </div>
        )}
      </Modal>
    </PortalLayout>
  );
};
