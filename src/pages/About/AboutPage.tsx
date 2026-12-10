import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Languages, Globe2, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B87962] mb-3">
            ABOUT EUROBRIDGE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#292D2A] mb-6">
            Bringing European opportunities closer.
          </h1>
          <p className="text-base sm:text-lg text-[#747A74] leading-relaxed">
            EUROBRIDGE is a multilingual recruitment marketplace designed to connect Hungarian job seekers with verified employers across Germany, Austria, Switzerland, and the Netherlands.
          </p>
        </div>

        <div className="mt-12 rounded-2xl overflow-hidden border border-[#E8E6DE] aspect-[21/9]">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80"
            alt="European recruitment collaboration"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="bg-white border-y border-[#E8E6DE] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Globe2 className="w-6 h-6 text-[#24483F] mb-3" />
            <h2 className="font-serif text-2xl text-[#292D2A] mb-2">Four Core Markets</h2>
            <p className="text-sm text-[#747A74] leading-relaxed">
              We focus on Germany, Austria, Switzerland, and the Netherlands—connecting logistics, manufacturing, construction, hospitality, and care employers with reliable talent.
            </p>
          </div>
          <div>
            <Languages className="w-6 h-6 text-[#24483F] mb-3" />
            <h2 className="font-serif text-2xl text-[#292D2A] mb-2">Structured Translation</h2>
            <p className="text-sm text-[#747A74] leading-relaxed">
              Candidates apply in Hungarian without needing a traditional CV. Their structured answers are mapped into clear German or English summaries for employers.
            </p>
          </div>
          <div>
            <ShieldCheck className="w-6 h-6 text-[#24483F] mb-3" />
            <h2 className="font-serif text-2xl text-[#292D2A] mb-2">Verified Trust</h2>
            <p className="text-sm text-[#747A74] leading-relaxed">
              Every employer undergoes KYB verification and every job listing passes manual moderation before becoming publicly visible.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="font-serif text-3xl text-[#292D2A] mb-4">
          Explore the marketplace
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold"
          >
            <span>Browse Opportunities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/for-employers"
            className="px-6 py-3 rounded-lg border border-[#E8E6DE] bg-white text-sm font-semibold text-[#292D2A]"
          >
            For Employers
          </Link>
        </div>
      </section>
    </div>
  );
};
