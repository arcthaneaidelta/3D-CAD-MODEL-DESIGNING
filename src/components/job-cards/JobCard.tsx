import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  Bookmark,
  ArrowRight,
  Home,
} from 'lucide-react';
import { Job } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../hooks/useTranslation';

const COUNTRY_FLAGS: Record<string, string> = {
  Germany: '🇩🇪',
  Austria: '🇦🇹',
  Switzerland: '🇨🇭',
  Netherlands: '🇳🇱',
};

interface JobCardProps {
  job: Job;
  onBookmarkToggle?: (saved: boolean) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onBookmarkToggle }) => {
  const { t } = useTranslation();
  const { savedJobIds, toggleSavedJob } = useAppStore();
  const isSaved = savedJobIds.includes(job.id);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nowSaved = toggleSavedJob(job.id);
    onBookmarkToggle?.(nowSaved);
  };

  const currencySymbol = job.currency === 'CHF' ? 'CHF ' : '€';

  return (
    <Link
      to={`/jobs/${job.slug}`}
      className="group block bg-white border border-[#E8E6DE] rounded-xl p-5 sm:p-6 hover:border-[#24483F]/50 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] flex items-center justify-center text-sm font-bold text-[#24483F] shrink-0">
            {job.companyInitials}
          </div>
          <div>
            <p className="text-xs font-medium text-[#747A74]">{job.companyName}</p>
            <h3 className="text-base sm:text-lg font-semibold text-[#292D2A] group-hover:text-[#24483F] transition-colors leading-snug">
              {job.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBookmark}
          aria-label={isSaved ? t.jobs.saved : t.jobs.saveJob}
          className={`p-2 rounded-lg border transition-colors shrink-0 ${
            isSaved
              ? 'bg-[#24483F]/10 border-[#24483F]/30 text-[#24483F]'
              : 'border-[#E8E6DE] text-[#747A74] hover:text-[#24483F] hover:border-[#24483F]/30'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <p className="text-xs sm:text-sm text-[#747A74] line-clamp-2 leading-relaxed mb-4">
        {job.shortDescription}
      </p>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F6F1] text-xs font-medium text-[#292D2A]">
          <span>{COUNTRY_FLAGS[job.country]}</span>
          <span>
            {job.city}, {job.country}
          </span>
        </span>

        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F7F6F1] text-xs font-semibold text-[#24483F]">
          {currencySymbol}
          {job.salaryMin.toLocaleString()}–{currencySymbol}
          {job.salaryMax.toLocaleString()}/{job.salaryFrequency}
        </span>

        <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-[#E8E6DE] text-xs text-[#747A74]">
          {job.contractType}
        </span>

        {job.accommodationAvailable && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#DCCCB4]/35 text-xs text-[#292D2A]">
            <Home className="w-3 h-3 text-[#B87962]" />
            <span>Accommodation</span>
          </span>
        )}
      </div>

      <div className="pt-4 border-t border-[#E8E6DE] flex items-center justify-between gap-3">
        {job.verified ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#47765C]">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.jobs.verified}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-[#747A74]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Demo Listing</span>
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24483F]">
          <span>{t.home.viewOpportunity}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};
