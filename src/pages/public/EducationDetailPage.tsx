import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, Clock, User } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const EducationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { events, registeredEventSlugs, toggleEventRegistration } = useDemo();
  const event = events.find((e) => e.slug === slug) ?? events[0];
  const isRegistered = registeredEventSlugs.includes(event.slug);

  return (
    <PublicLayout>
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-10">
          <Link
            to="/education"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Professional Education</span>
          </Link>

          <div className="space-y-6">
            <p className="editorial-label-bronze">{event.category}</p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-charcoal">
              {event.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 py-4 border-y border-limestone text-xs text-stone">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-bronze" />
                {event.date} · {event.time}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-bronze" />
                {event.duration}
              </span>
              <span className="inline-flex items-center gap-2">
                <User className="w-4 h-4 text-bronze" />
                {event.presenter}
              </span>
            </div>

            <div className="aspect-[16/8] overflow-hidden bg-ivory">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6">
              <div className="lg:col-span-8 space-y-6">
                <h2 className="font-serif text-3xl text-charcoal">Program Overview</h2>
                <p className="font-sans text-base leading-relaxed text-stone">
                  {event.description}
                </p>

                <div className="space-y-3 pt-2">
                  <p className="editorial-label-bronze">KEY LEARNING OBJECTIVES</p>
                  <ul className="space-y-2.5 text-sm text-charcoal/85">
                    {event.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 mt-2 bg-olive rounded-full shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-gallery border border-limestone p-6 space-y-5">
                  <p className="editorial-label-bronze">REGISTRATION</p>
                  <p className="font-serif text-2xl text-charcoal">{event.format}</p>
                  <p className="font-sans text-xs text-stone leading-relaxed">
                    Complimentary for approved Sheffield Design Associates members and qualified
                    design applicants.
                  </p>
                  <Button
                    variant={isRegistered ? 'secondary' : 'primary'}
                    className="w-full"
                    onClick={() => toggleEventRegistration(event.slug)}
                  >
                    {isRegistered ? (
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Registered (Cancel)
                      </span>
                    ) : (
                      'Register for Session'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
