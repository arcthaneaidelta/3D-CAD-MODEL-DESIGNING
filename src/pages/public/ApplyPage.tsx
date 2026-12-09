import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Upload } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';
import { MembershipApplication } from '../../types';

const STEPS = [
  'Individual Information',
  'Business Information',
  'Professional Classification',
  'Professional Credentials',
  'Review & Submit'
];

const CLASSIFICATIONS = [
  'Interior Designer',
  'Architect',
  'Hospitality Design Professional',
  'Residential Design Professional',
  'Commercial Design Professional',
  'Other Professional Participant'
];

export const ApplyPage: React.FC = () => {
  const { submitApplication } = useDemo();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submittedApp, setSubmittedApp] = useState<MembershipApplication | null>(null);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'United States',
    region: '',
    city: '',
    companyName: '',
    website: '',
    businessAddress: '',
    businessPhone: '',
    businessType: 'Interior Design Studio',
    yearsInOperation: '5–10 years',
    classification: 'Interior Designer',
    qualifications: '',
    credentials: '',
    specializations: ['Residential'] as string[],
    primaryMarket: 'North America',
    documentName: '',
    privacyAccepted: false,
    termsAccepted: false
  });

  const toggleSpecialization = (spec: string) => {
    setForm((prev) => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter((s) => s !== spec)
        : [...prev.specializations, spec]
    }));
  };

  const validateStep = (s: number): boolean => {
    setError(null);
    if (s === 0) {
      if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.phone.trim()) {
        setError('Please complete all required individual information fields.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError('Please enter a valid professional email address.');
        return false;
      }
    }
    if (s === 1) {
      if (!form.companyName.trim() || !form.businessAddress.trim()) {
        setError('Please provide your company name and business address.');
        return false;
      }
    }
    if (s === 2) {
      if (!form.classification) {
        setError('Please select your professional classification.');
        return false;
      }
    }
    if (s === 3) {
      if (!form.qualifications.trim() || form.specializations.length === 0) {
        setError('Please enter your qualifications and select at least one specialization.');
        return false;
      }
    }
    if (s === 4) {
      if (!form.privacyAccepted || !form.termsAccepted) {
        setError('Please acknowledge both the privacy notice and membership terms to submit.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    const created = submitApplication({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      country: form.country.trim(),
      region: form.region.trim(),
      city: form.city.trim(),
      companyName: form.companyName.trim(),
      website: form.website.trim(),
      businessAddress: form.businessAddress.trim(),
      businessPhone: form.businessPhone.trim(),
      businessType: form.businessType,
      yearsInOperation: form.yearsInOperation,
      classification: form.classification,
      qualifications: form.qualifications.trim(),
      credentials: form.credentials.trim(),
      specializations: form.specializations,
      primaryMarket: form.primaryMarket,
      documentName: form.documentName || undefined
    });
    setSubmittedApp(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedApp) {
    return (
      <PublicLayout>
        <section className="py-24 bg-porcelain">
          <div className="max-w-2xl mx-auto px-6 bg-gallery border border-limestone p-10 sm:p-14 text-center space-y-6">
            <span className="w-14 h-14 mx-auto rounded-full bg-ivory border border-olive/30 flex items-center justify-center text-olive">
              <Check className="w-6 h-6" />
            </span>
            <p className="editorial-label-bronze">APPLICATION CONFIRMATION</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Your application has been received.
            </h1>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
              Thank you for your interest in Sheffield Design Associates. Your professional
              information is ready for administrative review.
            </p>
            <div className="bg-porcelain border border-limestone py-4 px-6 inline-block">
              <p className="editorial-label">APPLICATION REFERENCE ID</p>
              <p className="font-sans text-lg font-medium tracking-wider text-charcoal mt-1">
                {submittedApp.referenceId}
              </p>
            </div>
            <p className="font-sans text-xs text-stone leading-relaxed max-w-md mx-auto">
              Demonstration tip: You can now open the Demonstration Administration interface to
              review and approve this application, then sign in as this applicant.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Button to="/demo-admin/applications" variant="primary" withArrow>
                Review in Demo Admin
              </Button>
              <Button to="/" variant="secondary">
                Return to Homepage
              </Button>
            </div>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <div className="space-y-4 mb-10">
            <p className="editorial-label-bronze">PROFESSIONAL ADMISSION</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Apply for Professional Membership
            </h1>
            <p className="font-sans text-sm sm:text-base text-stone leading-relaxed max-w-2xl">
              Sheffield Design Associates welcomes applications from qualified interior designers,
              architects, hospitality professionals, and other approved design professionals.
            </p>
          </div>

          {/* Step Indicator */}
          <div className="mb-10">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-stone mb-3">
              <span>
                Step {step + 1} of {STEPS.length}
              </span>
              <span className="text-olive font-medium">{STEPS[step]}</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {STEPS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => idx < step && setStep(idx)}
                  aria-label={label}
                  className={`h-1.5 transition-colors ${
                    idx <= step ? 'bg-olive' : 'bg-limestone'
                  }`}
                />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-gallery border border-limestone p-6 sm:p-10 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-900 px-4 py-3 text-xs">
                {error}
              </div>
            )}

            {/* Step 1: Individual */}
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-charcoal">Individual Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block editorial-label mb-1.5">First Name *</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Last Name *</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Professional Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Telephone *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Country</label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">State / Region</label>
                    <input
                      type="text"
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block editorial-label mb-1.5">City</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Business */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-charcoal">Business Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block editorial-label mb-1.5">Company / Studio Name *</label>
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Website</label>
                    <input
                      type="url"
                      placeholder="https://"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block editorial-label mb-1.5">Business Address *</label>
                    <input
                      type="text"
                      value={form.businessAddress}
                      onChange={(e) => setForm({ ...form, businessAddress: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Business Telephone</label>
                    <input
                      type="tel"
                      value={form.businessPhone}
                      onChange={(e) => setForm({ ...form, businessPhone: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Business Type</label>
                    <select
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    >
                      <option>Interior Design Studio</option>
                      <option>Architecture Practice</option>
                      <option>Hospitality Design Group</option>
                      <option>Commercial Design Firm</option>
                      <option>Independent Art Specifier</option>
                    </select>
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Years in Operation</label>
                    <select
                      value={form.yearsInOperation}
                      onChange={(e) => setForm({ ...form, yearsInOperation: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    >
                      <option>1–3 years</option>
                      <option>3–5 years</option>
                      <option>5–10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Classification */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-charcoal">Professional Classification</h2>
                <p className="text-sm text-stone">
                  Select the primary discipline that best represents your practice.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CLASSIFICATIONS.map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setForm({ ...form, classification: cls })}
                      className={`text-left p-4 border transition-colors ${
                        form.classification === cls
                          ? 'bg-olive text-porcelain border-olive'
                          : 'bg-porcelain text-charcoal border-limestone hover:border-charcoal'
                      }`}
                    >
                      <p className="font-sans text-sm font-medium">{cls}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Credentials */}
            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-charcoal">Professional Credentials</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block editorial-label mb-1.5">Professional Qualifications *</label>
                    <input
                      type="text"
                      placeholder="e.g., BFA Interior Design, M.Arch"
                      value={form.qualifications}
                      onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Credentials or Certifications</label>
                    <input
                      type="text"
                      placeholder="e.g., NCIDQ, ASID, AIA, BIID"
                      value={form.credentials}
                      onChange={(e) => setForm({ ...form, credentials: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-2">Areas of Specialization *</label>
                    <div className="flex flex-wrap gap-3">
                      {['Residential', 'Commercial', 'Hospitality'].map((spec) => {
                        const active = form.specializations.includes(spec);
                        return (
                          <button
                            key={spec}
                            type="button"
                            onClick={() => toggleSpecialization(spec)}
                            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors ${
                              active
                                ? 'bg-olive text-porcelain border-olive'
                                : 'bg-porcelain text-charcoal border-limestone'
                            }`}
                          >
                            {spec}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Primary Geographic Market</label>
                    <input
                      type="text"
                      value={form.primaryMarket}
                      onChange={(e) => setForm({ ...form, primaryMarket: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">
                      Sample Trade Credential / Resale Certificate (Demonstration Only)
                    </label>
                    <label className="flex items-center justify-between gap-4 border border-dashed border-limestone bg-porcelain px-4 py-4 cursor-pointer hover:border-olive transition-colors">
                      <span className="inline-flex items-center gap-3 text-sm text-stone">
                        <Upload className="w-4 h-4 text-olive" />
                        <span>
                          {form.documentName
                            ? `Selected: ${form.documentName}`
                            : 'Select a sample file (stored locally in demo state only)'}
                        </span>
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            documentName: e.target.files?.[0]?.name ?? ''
                          })
                        }
                      />
                      <span className="text-xs uppercase tracking-[0.14em] text-olive">Browse</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Review & Submit */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl text-charcoal">Review & Submit</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-porcelain border border-limestone p-5 text-sm">
                  <div className="space-y-1">
                    <p className="editorial-label-bronze">INDIVIDUAL</p>
                    <p className="font-medium">
                      {form.firstName} {form.lastName}
                    </p>
                    <p className="text-stone">{form.email}</p>
                    <p className="text-stone">{form.phone}</p>
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="text-xs text-olive underline pt-1"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="space-y-1">
                    <p className="editorial-label-bronze">BUSINESS</p>
                    <p className="font-medium">{form.companyName}</p>
                    <p className="text-stone">{form.businessType} · {form.yearsInOperation}</p>
                    <p className="text-stone">{form.businessAddress}</p>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-olive underline pt-1"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="space-y-1 sm:col-span-2 pt-3 border-t border-limestone">
                    <p className="editorial-label-bronze">CLASSIFICATION & CREDENTIALS</p>
                    <p className="font-medium">{form.classification}</p>
                    <p className="text-stone">
                      {form.qualifications} {form.credentials ? `· ${form.credentials}` : ''}
                    </p>
                    <p className="text-stone">
                      Specializations: {form.specializations.join(', ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs text-olive underline pt-1"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacyAccepted}
                      onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
                      className="mt-1 accent-olive"
                    />
                    <span className="text-stone">
                      I acknowledge the Sheffield Design Associates demonstration privacy notice.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.termsAccepted}
                      onChange={(e) => setForm({ ...form, termsAccepted: e.target.checked })}
                      className="mt-1 accent-olive"
                    />
                    <span className="text-stone">
                      I confirm that the professional information provided is accurate and agree to
                      the membership review terms.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="pt-6 border-t border-limestone flex items-center justify-between">
              {step > 0 ? (
                <Button type="button" variant="secondary" onClick={() => setStep((s) => s - 1)}>
                  Previous
                </Button>
              ) : (
                <Link to="/membership" className="text-xs uppercase tracking-[0.14em] text-stone hover:text-charcoal">
                  View Benefits
                </Link>
              )}

              {step < STEPS.length - 1 ? (
                <Button type="button" variant="primary" onClick={handleNext} withArrow>
                  Continue
                </Button>
              ) : (
                <Button type="submit" variant="primary" withArrow>
                  Submit Application
                </Button>
              )}
            </div>
          </form>
        </div>
      </section>
    </PublicLayout>
  );
};
