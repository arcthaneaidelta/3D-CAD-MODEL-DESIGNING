import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  ShieldCheck,
  FileCheck2,
  Languages,
  Eye,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../hooks/useTranslation';
import { JobCard } from '../../components/job-cards/JobCard';
import { TranslationPreview } from '../../components/common/TranslationPreview';
import { SEED_APPLICATIONS } from '../../data/seed';

const COUNTRY_CARDS = [
  {
    name: 'Germany',
    flag: '🇩🇪',
    desc: 'Logistics hubs, precision manufacturing, and industrial engineering.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Austria',
    flag: '🇦🇹',
    desc: 'Production facilities, alpine hospitality, and healthcare residences.',
    image:
      'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Switzerland',
    flag: '🇨🇭',
    desc: 'High-standard freight operations, technical trades, and transport.',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Netherlands',
    flag: '🇳🇱',
    desc: 'Construction, commercial services, and modern horticulture.',
    image:
      'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1000&q=80',
  },
];

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const jobs = useAppStore((s) => s.jobs);

  const [keyword, setKeyword] = useState('');
  const [country, setCountry] = useState('');
  const [category, setCategory] = useState('');

  const publishedJobs = jobs.filter((j) => j.status === 'Published');
  const featuredJobs = publishedJobs.slice(0, 6);

  const countByCountry = (c: string) =>
    publishedJobs.filter((j) => j.country === c).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (country) params.set('country', country);
    if (category) params.set('category', category);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#1B362F] text-[#F7F6F1] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B362F]/80 via-[#24483F]/75 to-[#1B362F]/95" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCCCB4] mb-4"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-white mb-6"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="text-base sm:text-lg text-[#F7F6F1]/85 leading-relaxed max-w-2xl mb-8"
            >
              {t.hero.subtext}
            </motion.p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#DCCCB4] text-[#24483F] text-sm font-semibold hover:bg-white transition-colors"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/for-employers"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* Interactive Hero Search */}
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-xl p-3 sm:p-4 shadow-lg border border-[#E8E6DE] grid grid-cols-1 md:grid-cols-12 gap-3 text-[#292D2A]"
          >
            <div className="md:col-span-5 flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE]">
              <Search className="w-4 h-4 text-[#747A74] shrink-0" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#292D2A] placeholder:text-[#747A74] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                aria-label={t.hero.countryLabel}
                className="w-full h-full px-3 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm text-[#292D2A] focus:outline-none"
              >
                <option value="">{t.hero.allCountries}</option>
                <option value="Germany">Germany</option>
                <option value="Austria">Austria</option>
                <option value="Switzerland">Switzerland</option>
                <option value="Netherlands">Netherlands</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label={t.hero.categoryLabel}
                className="w-full h-full px-3 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm text-[#292D2A] focus:outline-none"
              >
                <option value="">{t.hero.allCategories}</option>
                <option value="Logistics">Logistics</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Construction">Construction</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Transportation">Transportation</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Agriculture">Agriculture</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-full py-2.5 px-4 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] transition-colors"
              >
                {t.hero.searchButton}
              </button>
            </div>
          </form>

          {/* Subtle Floating Country Counts */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#DCCCB4]">
            <span>Germany — {countByCountry('Germany')} opportunities</span>
            <span className="opacity-40">•</span>
            <span>Austria — {countByCountry('Austria')} opportunities</span>
            <span className="opacity-40">•</span>
            <span>Netherlands — {countByCountry('Netherlands')} opportunities</span>
            <span className="opacity-40">•</span>
            <span>Switzerland — {countByCountry('Switzerland')} opportunities</span>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="bg-white border-b border-[#E8E6DE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8E6DE]">
            <div className="flex items-center gap-3 pt-2 lg:pt-0">
              <ShieldCheck className="w-5 h-5 text-[#24483F] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#292D2A]">
                {t.trust.verifiedEmployers}
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2 lg:pt-0 lg:pl-6">
              <FileCheck2 className="w-5 h-5 text-[#24483F] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#292D2A]">
                {t.trust.simpleApplications}
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2 lg:pt-0 lg:pl-6">
              <Languages className="w-5 h-5 text-[#24483F] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#292D2A]">
                {t.trust.hungarianSupport}
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2 lg:pt-0 lg:pl-6">
              <Eye className="w-5 h-5 text-[#24483F] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#292D2A]">
                {t.trust.transparentInfo}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. JOB DISCOVERY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-2">
              {t.home.discoveryHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#747A74]">
              {t.home.discoverySubtext} (Fictional demonstration listings)
            </p>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24483F] hover:underline underline-offset-4 shrink-0"
          >
            <span>View all {publishedJobs.length} opportunities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* 4. COUNTRY DISCOVERY SECTION */}
      <section className="bg-white border-y border-[#E8E6DE] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-10">
            {t.home.countriesHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COUNTRY_CARDS.map((c) => (
              <Link
                key={c.name}
                to={`/jobs?country=${c.name}`}
                className="group relative rounded-2xl overflow-hidden border border-[#E8E6DE] aspect-[16/10] flex items-end p-6 sm:p-8"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B362F]/90 via-[#1B362F]/40 to-transparent" />
                <div className="relative z-10 text-white w-full flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{c.flag}</span>
                      <h3 className="font-serif text-2xl sm:text-3xl">{c.name}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#F7F6F1]/85 max-w-sm">
                      {c.desc}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text-xs font-semibold text-[#DCCCB4]">
                      {countByCountry(c.name)} demo jobs
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold mt-1 group-hover:translate-x-1 transition-transform">
                      <span>{t.home.exploreJobs}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS + LIVE TRANSLATION PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-3">
            {t.home.howItWorksHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          <div className="border-t-2 border-[#24483F] pt-5">
            <h3 className="font-serif text-xl text-[#24483F] mb-2">{t.home.step1Title}</h3>
            <p className="text-sm text-[#747A74] leading-relaxed">{t.home.step1Desc}</p>
          </div>
          <div className="border-t-2 border-[#82998A] pt-5">
            <h3 className="font-serif text-xl text-[#24483F] mb-2">{t.home.step2Title}</h3>
            <p className="text-sm text-[#747A74] leading-relaxed">{t.home.step2Desc}</p>
          </div>
          <div className="border-t-2 border-[#B87962] pt-5">
            <h3 className="font-serif text-xl text-[#24483F] mb-2">{t.home.step3Title}</h3>
            <p className="text-sm text-[#747A74] leading-relaxed">{t.home.step3Desc}</p>
          </div>
        </div>

        {/* Interactive Translation Preview */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B87962] mb-3">
            Interactive Preview — Hungarian Questionnaire to Employer Summary
          </p>
          <TranslationPreview
            answers={SEED_APPLICATIONS[0].answers}
            jobTitle={SEED_APPLICATIONS[0].jobTitle}
            companyName={SEED_APPLICATIONS[0].companyName}
            compact
          />
        </div>
      </section>

      {/* 6. CANDIDATE BENEFITS SPLIT */}
      <section className="bg-white border-y border-[#E8E6DE] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden border border-[#E8E6DE] aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80"
              alt="European workplace"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-4">
              {t.home.benefitsHeading}
            </h2>
            <p className="text-base text-[#747A74] leading-relaxed mb-6">
              {t.home.benefitsText}
            </p>
            <ul className="space-y-3 mb-8">
              {[
                t.home.benefitsPoint1,
                t.home.benefitsPoint2,
                t.home.benefitsPoint3,
                t.home.benefitsPoint4,
                t.home.benefitsPoint5,
              ].map((pt, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#292D2A]">
                  <CheckCircle2 className="w-4 h-4 text-[#47765C] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] transition-colors"
            >
              <span>{t.home.benefitsCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. EMPLOYER CONVERSION SECTION */}
      <section className="bg-[#24483F] text-[#F7F6F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">
              {t.home.employerHeading}
            </h2>
            <p className="text-base text-[#DCCCB4] leading-relaxed mb-8 max-w-xl">
              {t.home.employerText}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/for-employers"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#DCCCB4] text-[#24483F] text-sm font-semibold hover:bg-white transition-colors"
              >
                <span>{t.home.employerCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/for-employers#verification"
                className="text-sm font-medium text-[#F7F6F1] underline underline-offset-4 hover:text-[#DCCCB4]"
              >
                {t.home.employerSecondary}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1B362F] border border-white/10 rounded-2xl p-6 sm:p-8">
            <ul className="space-y-3.5">
              {[
                t.home.employerPoint1,
                t.home.employerPoint2,
                t.home.employerPoint3,
                t.home.employerPoint4,
                t.home.employerPoint5,
              ].map((pt, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#F7F6F1]">
                  <CheckCircle2 className="w-4 h-4 text-[#DCCCB4] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h2 className="font-serif text-3xl sm:text-5xl text-[#292D2A] mb-4">
          {t.home.closingHeading}
        </h2>
        <p className="text-base text-[#747A74] max-w-xl mx-auto mb-8">
          {t.home.closingText}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/jobs"
            className="px-6 py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] transition-colors"
          >
            {t.home.findJob}
          </Link>
          <Link
            to="/for-employers"
            className="px-6 py-3 rounded-lg border border-[#E8E6DE] bg-white text-[#292D2A] text-sm font-semibold hover:border-[#24483F]/50 transition-colors"
          >
            {t.home.hireTalent}
          </Link>
        </div>
      </section>
    </div>
  );
};
