import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Bookmark } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../hooks/useTranslation';
import { JobCard } from '../../components/job-cards/JobCard';
import { ContractType, Country, JobCategory } from '../../types';

const COUNTRIES: Country[] = ['Germany', 'Austria', 'Switzerland', 'Netherlands'];
const CATEGORIES: JobCategory[] = [
  'Logistics',
  'Manufacturing',
  'Construction',
  'Hospitality',
  'Healthcare',
  'Cleaning',
  'Transportation',
  'Agriculture',
];
const CONTRACTS: ContractType[] = [
  'Full-time',
  'Part-time',
  'Permanent',
  'Temporary',
  'Seasonal',
];

export const JobsPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs, savedJobIds } = useAppStore();

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [contractType, setContractType] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [accommodationOnly, setAccommodationOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(searchParams.get('saved') === 'true');
  const [sortBy, setSortBy] = useState<'recent' | 'salary_desc' | 'salary_asc'>('recent');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const publishedJobs = useMemo(
    () => jobs.filter((j) => j.status === 'Published'),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    let list = publishedJobs.filter((job) => {
      if (savedOnly && !savedJobIds.includes(job.id)) return false;
      if (country && job.country !== country) return false;
      if (category && job.category !== category) return false;
      if (contractType && job.contractType !== contractType) return false;
      if (verifiedOnly && !job.verified) return false;
      if (accommodationOnly && !job.accommodationAvailable) return false;
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        const match =
          job.title.toLowerCase().includes(q) ||
          job.companyName.toLowerCase().includes(q) ||
          job.city.toLowerCase().includes(q) ||
          job.shortDescription.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === 'salary_desc') {
      list = [...list].sort((a, b) => b.salaryMax - a.salaryMax);
    } else if (sortBy === 'salary_asc') {
      list = [...list].sort((a, b) => a.salaryMin - b.salaryMin);
    } else {
      list = [...list].sort((a, b) => b.postedDate.localeCompare(a.postedDate));
    }

    return list;
  }, [
    publishedJobs,
    savedOnly,
    savedJobIds,
    country,
    category,
    contractType,
    verifiedOnly,
    accommodationOnly,
    keyword,
    sortBy,
  ]);

  const clearAll = () => {
    setKeyword('');
    setCountry('');
    setCategory('');
    setContractType('');
    setVerifiedOnly(false);
    setAccommodationOnly(false);
    setSavedOnly(false);
    setSearchParams({});
  };

  const handleBookmarkToast = (saved: boolean) => {
    setToast(saved ? 'Job saved to your demo bookmarks.' : 'Removed from saved jobs.');
    setTimeout(() => setToast(null), 2500);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#292D2A]">{t.jobs.filters}</h2>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-medium text-[#24483F] hover:underline"
        >
          {t.jobs.clearAll}
        </button>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#747A74] mb-2">
          Country
        </label>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
        >
          <option value="">All countries</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#747A74] mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#747A74] mb-2">
          Contract Type
        </label>
        <select
          value={contractType}
          onChange={(e) => setContractType(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
        >
          <option value="">All contract types</option>
          {CONTRACTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3 pt-2 border-t border-[#E8E6DE]">
        <label className="flex items-center gap-2.5 text-sm text-[#292D2A] cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="h-4 w-4 accent-[#24483F]"
          />
          <span>Verified employers only</span>
        </label>

        <label className="flex items-center gap-2.5 text-sm text-[#292D2A] cursor-pointer">
          <input
            type="checkbox"
            checked={accommodationOnly}
            onChange={(e) => setAccommodationOnly(e.target.checked)}
            className="h-4 w-4 accent-[#24483F]"
          />
          <span>Accommodation available</span>
        </label>

        <label className="flex items-center gap-2.5 text-sm text-[#292D2A] cursor-pointer">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => setSavedOnly(e.target.checked)}
            className="h-4 w-4 accent-[#24483F]"
          />
          <span className="inline-flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5 text-[#24483F]" />
            <span>Saved jobs ({savedJobIds.length})</span>
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-2">
          {t.jobs.heading}
        </h1>
        <p className="text-sm sm:text-base text-[#747A74]">{t.jobs.subtext}</p>
      </div>

      {/* Top Search & Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E6DE]">
          <Search className="w-4 h-4 text-[#747A74] shrink-0" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search by job title, city, or company..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          {keyword && (
            <button
              type="button"
              onClick={() => setKeyword('')}
              className="text-[#747A74] hover:text-[#292D2A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E8E6DE] text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t.jobs.filters}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort jobs"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E6DE] text-sm text-[#292D2A]"
          >
            <option value="recent">Most recent</option>
            <option value="salary_desc">Salary: highest first</option>
            <option value="salary_asc">Salary: lowest first</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white border border-[#E8E6DE] rounded-xl p-5 sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        {/* Job Results */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#747A74]">
              Showing {filteredJobs.length} demo opportunities
            </p>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white border border-[#E8E6DE] rounded-xl p-10 text-center">
              <h3 className="font-serif text-2xl text-[#292D2A] mb-2">
                {t.jobs.noResults}
              </h3>
              <p className="text-sm text-[#747A74] mb-6">{t.jobs.noResultsDesc}</p>
              <button
                type="button"
                onClick={clearAll}
                className="px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F]"
              >
                {t.jobs.clearAll}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onBookmarkToggle={handleBookmarkToast}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto w-80 max-w-full bg-white h-full p-6 flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-xl">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 rounded-lg border border-[#E8E6DE]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <FilterPanel />
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold"
            >
              {t.jobs.applyFilters}
            </button>
          </div>
        </div>
      )}

      {/* Bookmark Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#24483F] text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
};
