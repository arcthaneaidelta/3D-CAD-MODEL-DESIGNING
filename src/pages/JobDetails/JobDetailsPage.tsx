import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Clock,
  Calendar,
  Home,
  Code2,
  Bookmark,
  ArrowRight,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { JobCard } from '../../components/job-cards/JobCard';

export const JobDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { jobs, savedJobIds, toggleSavedJob } = useAppStore();
  const [showSchema, setShowSchema] = useState(false);

  const job = jobs.find((j) => j.slug === slug);

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#292D2A] mb-3">
          Opportunity not found
        </h1>
        <p className="text-sm text-[#747A74] mb-6">
          This listing may have been removed or is not yet published.
        </p>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Jobs</span>
        </Link>
      </div>
    );
  }

  const isSaved = savedJobIds.includes(job.id);
  const currencySymbol = job.currency === 'CHF' ? 'CHF ' : '€';

  const relatedJobs = jobs
    .filter(
      (j) =>
        j.id !== job.id &&
        j.status === 'Published' &&
        (j.country === job.country || j.category === job.category)
    )
    .slice(0, 3);

  const jsonLdPreview = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: job.overview,
    identifier: {
      '@type': 'PropertyValue',
      name: job.companyName,
      value: job.id,
    },
    datePosted: job.postedDate,
    validThrough: job.applicationDeadline,
    employmentType: job.contractType.toUpperCase(),
    hiringOrganization: {
      '@type': 'Organization',
      name: job.companyName,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.city,
        addressCountry: job.country,
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: job.currency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: job.salaryMin,
        maxValue: job.salaryMax,
        unitText: job.salaryFrequency.toUpperCase(),
      },
    },
  };

  return (
    <div className="pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#747A74] hover:text-[#24483F] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all opportunities</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] flex items-center justify-center text-lg font-bold text-[#24483F]">
                    {job.companyInitials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-[#747A74]">
                        {job.companyName}
                      </span>
                      {job.verified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#47765C]/15 text-[#47765C] text-[11px] font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Verified Employer</span>
                        </span>
                      )}
                    </div>
                    <h1 className="font-serif text-2xl sm:text-4xl text-[#292D2A]">
                      {job.title}
                    </h1>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleSavedJob(job.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                    isSaved
                      ? 'bg-[#24483F]/10 border-[#24483F]/30 text-[#24483F]'
                      : 'border-[#E8E6DE] text-[#292D2A] hover:bg-[#F7F6F1]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#E8E6DE] text-xs">
                <div>
                  <span className="text-[#747A74] block mb-0.5">Location</span>
                  <span className="font-semibold text-[#292D2A] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#24483F]" />
                    {job.city}, {job.country}
                  </span>
                </div>
                <div>
                  <span className="text-[#747A74] block mb-0.5">Salary</span>
                  <span className="font-semibold text-[#24483F]">
                    {currencySymbol}
                    {job.salaryMin.toLocaleString()}–{currencySymbol}
                    {job.salaryMax.toLocaleString()}/{job.salaryFrequency}
                  </span>
                </div>
                <div>
                  <span className="text-[#747A74] block mb-0.5">Schedule</span>
                  <span className="font-semibold text-[#292D2A] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#747A74]" />
                    {job.workSchedule}
                  </span>
                </div>
                <div>
                  <span className="text-[#747A74] block mb-0.5">Deadline</span>
                  <span className="font-semibold text-[#292D2A] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#747A74]" />
                    {job.applicationDeadline}
                  </span>
                </div>
              </div>
            </div>

            {/* 7 Structured Sections */}
            <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8 space-y-7">
              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  1. About the position
                </h2>
                <p className="text-sm text-[#292D2A]/85 leading-relaxed">{job.overview}</p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  2. Responsibilities
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#292D2A]/85">
                  {job.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  3. Requirements
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#292D2A]/85">
                  {job.requirements.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  4. What the employer offers
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#292D2A]/85">
                  {job.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  5. Working conditions
                </h2>
                <p className="text-sm text-[#292D2A]/85 leading-relaxed">
                  {job.workingConditions} ({job.shifts})
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  6. Accommodation and relocation information
                </h2>
                <div className="p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] flex items-start gap-3">
                  <Home className="w-5 h-5 text-[#B87962] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#292D2A]">{job.accommodationDetails}</p>
                </div>
              </section>

              <section>
                <h2 className="font-serif text-xl text-[#292D2A] mb-2">
                  7. Application information
                </h2>
                <p className="text-sm text-[#292D2A]/85 leading-relaxed">
                  {job.applicationInfo}
                </p>
              </section>
            </div>

            {/* Google for Jobs JSON-LD Preview */}
            <div className="bg-white border border-[#E8E6DE] rounded-xl p-5">
              <button
                type="button"
                onClick={() => setShowSchema((s) => !s)}
                className="w-full flex items-center justify-between text-xs font-semibold text-[#24483F]"
              >
                <span className="inline-flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  <span>Google for Jobs — JobPosting JSON-LD Preview (Demo)</span>
                </span>
                <span>{showSchema ? 'Hide' : 'Show'}</span>
              </button>
              {showSchema && (
                <pre className="mt-4 p-4 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-[11px] overflow-x-auto text-[#292D2A]">
                  {JSON.stringify(jsonLdPreview, null, 2)}
                </pre>
              )}
            </div>
          </div>

          {/* Sticky Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sticky top-24 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#747A74]">
                  Monthly Compensation
                </p>
                <p className="font-serif text-3xl text-[#24483F] mt-1">
                  {currencySymbol}
                  {job.salaryMin.toLocaleString()}–{currencySymbol}
                  {job.salaryMax.toLocaleString()}
                </p>
                <p className="text-xs text-[#747A74]">per {job.salaryFrequency}</p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#E8E6DE] text-xs">
                <div className="flex justify-between">
                  <span className="text-[#747A74]">Contract</span>
                  <span className="font-semibold text-[#292D2A]">{job.contractType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#747A74]">Location</span>
                  <span className="font-semibold text-[#292D2A]">
                    {job.city}, {job.country}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#747A74]">Language</span>
                  <span className="font-semibold text-[#292D2A] text-right max-w-[180px]">
                    {job.languageRequirements}
                  </span>
                </div>
              </div>

              <Link
                to={`/apply/${job.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] transition-colors"
              >
                <span>Apply Now (Hungarian Form)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="text-[11px] text-[#747A74] text-center">
                No CV required. Takes ~3 minutes in Hungarian.
              </p>
            </div>
          </aside>
        </div>

        {/* Related Jobs */}
        {relatedJobs.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E8E6DE]">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292D2A] mb-6">
              Related Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedJobs.map((rj) => (
                <JobCard key={rj.id} job={rj} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E8E6DE] px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#24483F]">
            {currencySymbol}
            {job.salaryMin.toLocaleString()}–{currencySymbol}
            {job.salaryMax.toLocaleString()}/{job.salaryFrequency}
          </p>
          <p className="text-[11px] text-[#747A74] truncate max-w-[170px]">{job.title}</p>
        </div>
        <Link
          to={`/apply/${job.slug}`}
          className="px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold shrink-0"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};
