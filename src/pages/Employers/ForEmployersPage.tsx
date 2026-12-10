import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, ArrowRight, Users, Languages, FileCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const ONBOARDING_STEPS = [
  '01 — Register your company',
  '02 — Submit verification documents',
  '03 — Choose a listing package',
  '04 — Create your job listing',
  '05 — Complete checkout',
  '06 — Wait for manual approval',
  '07 — Receive applications',
];

export const ForEmployersPage: React.FC = () => {
  const navigate = useNavigate();
  const { packages, setSelectedPackageId } = useAppStore();

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPackageId(pkgId);
    navigate('/employer/register');
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#24483F] text-[#F7F6F1] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCCCB4] mb-3">
              FOR EUROPEAN EMPLOYERS
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight mb-5">
              Find the people your business needs.
            </h1>
            <p className="text-base sm:text-lg text-[#F7F6F1]/85 leading-relaxed max-w-xl mb-8">
              Connect with Hungarian candidates and simplify your international recruitment process with EUROBRIDGE.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/employer/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#DCCCB4] text-[#24483F] text-sm font-semibold hover:bg-white transition-colors"
              >
                <span>Publish a job</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="px-6 py-3.5 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                How it works
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                alt="European industrial team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Users className="w-5 h-5 text-[#24483F]" />,
              title: 'Access to Hungarian candidates',
              desc: 'Reach motivated workers looking for verified opportunities in DE, AT, CH, and NL.',
            },
            {
              icon: <FileCheck className="w-5 h-5 text-[#24483F]" />,
              title: 'Structured applications',
              desc: 'Receive standardized candidate profiles instead of inconsistent CVs.',
            },
            {
              icon: <Languages className="w-5 h-5 text-[#24483F]" />,
              title: 'Multilingual communication',
              desc: 'Hungarian answers are automatically mapped into German or English summaries.',
            },
            {
              icon: <ShieldCheck className="w-5 h-5 text-[#24483F]" />,
              title: 'Verified employer listings',
              desc: 'Every company passes KYB verification, building immediate candidate trust.',
            },
          ].map((b, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E8E6DE] rounded-xl p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F7F6F1] flex items-center justify-center mb-4">
                {b.icon}
              </div>
              <h3 className="font-semibold text-sm text-[#292D2A] mb-1.5">{b.title}</h3>
              <p className="text-xs text-[#747A74] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7-Step Onboarding & Verification */}
      <section id="how-it-works" className="bg-white border-y border-[#E8E6DE] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl text-[#292D2A] mb-3">
              Structured Employer Onboarding
            </h2>
            <p className="text-sm text-[#747A74] mb-6">
              Listings are never published automatically. Every employer and job listing passes manual review.
            </p>
            <div className="space-y-2.5">
              {ONBOARDING_STEPS.map((s, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm font-medium text-[#292D2A]"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div
            id="verification"
            className="lg:col-span-6 bg-[#F7F6F1] border border-[#E8E6DE] rounded-2xl p-6 sm:p-8"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24483F] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>KYB Trust Standard</span>
            </div>
            <h3 className="font-serif text-2xl text-[#292D2A] mb-3">
              Why Company Verification Matters
            </h3>
            <p className="text-sm text-[#747A74] leading-relaxed mb-6">
              Before any listing becomes publicly visible, employers submit business registration and VAT details. Our administration team reviews each submission to protect candidates and maintain marketplace quality.
            </p>
            <Link
              to="/employer/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F]"
            >
              <span>Start Company Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-2">
            Transparent Listing Packages
          </h2>
          <p className="text-sm text-[#747A74]">
            Illustrative demonstration prices only — no real payment is processed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                pkg.recommended
                  ? 'bg-[#24483F] text-white border-[#24483F]'
                  : 'bg-white text-[#292D2A] border-[#E8E6DE]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-2xl">{pkg.name}</h3>
                  {pkg.recommended && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DCCCB4] text-[#24483F] text-[11px] font-bold">
                      Recommended
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs mb-6 ${
                    pkg.recommended ? 'text-[#DCCCB4]' : 'text-[#747A74]'
                  }`}
                >
                  {pkg.description}
                </p>
                <p className="font-serif text-4xl mb-6">
                  €{pkg.priceEur}
                  <span className="text-xs font-sans font-normal opacity-75">
                    {' '}
                    / package (demo)
                  </span>
                </p>
                <ul className="space-y-2.5 mb-8">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          pkg.recommended ? 'text-[#DCCCB4]' : 'text-[#47765C]'
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(pkg.id)}
                className={`w-full py-3 rounded-lg text-sm font-semibold transition-colors ${
                  pkg.recommended
                    ? 'bg-[#DCCCB4] text-[#24483F] hover:bg-white'
                    : 'bg-[#24483F] text-white hover:bg-[#1B362F]'
                }`}
              >
                Select Package
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
