import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { ContractType, Country, JobCategory } from '../../types';

export const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { employers, activeEmployerId, createJob } = useAppStore();
  const employer = employers.find((e) => e.id === activeEmployerId) || employers[0];

  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<JobCategory>('Logistics');
  const [country, setCountry] = useState<Country>(employer.country || 'Germany');
  const [city, setCity] = useState(employer.city || 'Munich');
  const [contractType, setContractType] = useState<ContractType>('Full-time');
  const [salaryMin, setSalaryMin] = useState(2400);
  const [salaryMax, setSalaryMax] = useState(2900);
  const [currency, setCurrency] = useState<'EUR' | 'CHF'>(
    employer.country === 'Switzerland' ? 'CHF' : 'EUR'
  );
  const [workSchedule, setWorkSchedule] = useState('40 hours/week, Monday–Friday');
  const [accommodationAvailable, setAccommodationAvailable] = useState(true);
  const [accommodationDetails, setAccommodationDetails] = useState(
    'Subsidized single or double room arranged near the workplace.'
  );
  const [languageRequirements, setLanguageRequirements] = useState(
    'Basic German or English helpful.'
  );
  const [overview, setOverview] = useState('');
  const [error, setError] = useState('');

  const handleContinueToBilling = () => {
    if (!title.trim()) {
      setError('Please enter a job title.');
      return;
    }
    createJob({
      title,
      employerId: employer.id,
      companyName: employer.legalName,
      companyInitials: employer.initials,
      country,
      city,
      workLocation: `${city} Facility`,
      category,
      contractType,
      salaryMin,
      salaryMax,
      currency,
      salaryFrequency: 'month',
      workSchedule,
      shifts: '2-shift rotation',
      accommodationAvailable,
      accommodationDetails,
      languageRequirements,
      applicationDeadline: '2027-02-28',
      shortDescription:
        overview.slice(0, 120) ||
        `Join ${employer.legalName} in ${city}, ${country} as a ${title}.`,
      overview:
        overview ||
        `${employer.legalName} is seeking a reliable ${title} to join our team in ${city}.`,
      responsibilities: [
        'Perform core operational duties according to safety standards',
        'Collaborate with team supervisors and colleagues',
      ],
      requirements: [
        'Reliability and willingness to work abroad',
        languageRequirements,
      ],
      benefits: [
        `${currency} ${salaryMin}–${salaryMax}/month`,
        accommodationAvailable ? 'Accommodation arranged' : 'Relocation support',
      ],
      workingConditions: 'Modern, well-equipped European workplace.',
      applicationInfo:
        'Apply via the structured Hungarian questionnaire. No CV required.',
    });
    navigate('/employer/billing');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A] mb-1">
          Create a Job Listing
        </h1>
        <p className="text-sm text-[#747A74]">
          Step {step} of 4 — Complete the details, preview, and proceed to package checkout.
        </p>
      </div>

      <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8 space-y-6">
        {error && (
          <div className="p-3 rounded-lg bg-[#AD625B]/10 text-xs text-[#AD625B] font-medium">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#292D2A]">1. Job Information</h2>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Job Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError('');
                }}
                placeholder="e.g. Warehouse Associate"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as JobCategory)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="Logistics">Logistics</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Construction">Construction</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Agriculture">Agriculture</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Contract Type</label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value as ContractType)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Permanent">Permanent</option>
                  <option value="Temporary">Temporary</option>
                  <option value="Seasonal">Seasonal</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value as Country)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="Germany">Germany</option>
                  <option value="Austria">Austria</option>
                  <option value="Switzerland">Switzerland</option>
                  <option value="Netherlands">Netherlands</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#292D2A]">
              2. Salary & Working Conditions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Min Salary</label>
                <input
                  type="number"
                  value={salaryMin}
                  onChange={(e) => setSalaryMin(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Max Salary</label>
                <input
                  type="number"
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as 'EUR' | 'CHF')}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="CHF">CHF</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Work Schedule</label>
              <input
                type="text"
                value={workSchedule}
                onChange={(e) => setWorkSchedule(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={accommodationAvailable}
                onChange={(e) => setAccommodationAvailable(e.target.checked)}
                className="h-4 w-4 accent-[#24483F]"
              />
              <span>Accommodation available</span>
            </label>

            {accommodationAvailable && (
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Accommodation Details
                </label>
                <input
                  type="text"
                  value={accommodationDetails}
                  onChange={(e) => setAccommodationDetails(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#292D2A]">3. Job Description</h2>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Language Requirements
              </label>
              <input
                type="text"
                value={languageRequirements}
                onChange={(e) => setLanguageRequirements(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Position Overview
              </label>
              <textarea
                rows={4}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                placeholder="Describe the role, workplace environment, and team..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>
            <div className="p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] text-xs text-[#747A74]">
              Standard EUROBRIDGE Hungarian-language candidate questionnaire will be attached automatically.
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#292D2A]">4. Listing Preview</h2>
            <div className="p-5 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] space-y-2">
              <p className="text-xs font-semibold text-[#747A74]">{employer.legalName}</p>
              <h3 className="font-serif text-2xl text-[#292D2A]">
                {title || 'Untitled Position'}
              </h3>
              <p className="text-xs text-[#24483F] font-semibold">
                {city}, {country} • {currency} {salaryMin}–{salaryMax}/month • {contractType}
              </p>
              <p className="text-sm text-[#292D2A]/85 pt-2">
                {overview ||
                  `${employer.legalName} is seeking a reliable ${title || 'candidate'} in ${city}.`}
              </p>
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-[#E8E6DE] flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E8E6DE] text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinueToBilling}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
            >
              <span>Continue to Package & Checkout</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
