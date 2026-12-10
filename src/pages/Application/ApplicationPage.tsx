import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Application, CandidateAnswers } from '../../types';
import { TranslationPreview } from '../../components/common/TranslationPreview';

const INITIAL_ANSWERS: CandidateAnswers = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  nationality: 'Magyar',
  birthYear: '',
  startAvailability: 'immediately',
  preferredSchedule: 'rotating_shifts',
  employmentType: 'full_time',
  preferredCountry: 'Germany',
  ownTransport: 'yes_license',
  hasExperience: 'yes',
  yearsExperience: '1_2',
  previousRole: '',
  relevantQualification: 'no',
  germanLevel: 'basic',
  englishLevel: 'basic',
  willingShiftWork: 'yes',
  needsAccommodation: 'yes',
  longTermAbroad: 'yes',
};

export const ApplicationPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { jobs, submitApplication } = useAppStore();
  const job = jobs.find((j) => j.slug === slug);

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<CandidateAnswers>(() => ({
    ...INITIAL_ANSWERS,
    preferredCountry: job?.country || 'Germany',
  }));
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedApp, setSubmittedApp] = useState<Application | null>(null);

  if (!job) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl mb-3">Az állás nem található</h1>
        <Link to="/jobs" className="text-sm font-semibold text-[#24483F] underline">
          Vissza az állásokhoz
        </Link>
      </div>
    );
  }

  const updateField = <K extends keyof CandidateAnswers>(
    key: K,
    value: CandidateAnswers[K]
  ) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep1 = () => {
    const nextErrors: Record<string, string> = {};
    if (!answers.fullName.trim()) nextErrors.fullName = 'Kérjük, adja meg a teljes nevét.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email))
      nextErrors.email = 'Kérjük, érvényes e-mail címet adjon meg.';
    if (answers.phone.trim().length < 7)
      nextErrors.phone = 'Kérjük, érvényes telefonszámot adjon meg.';
    if (!answers.city.trim()) nextErrors.city = 'Kérjük, adja meg a lakóhelyét.';
    if (!answers.birthYear.trim()) nextErrors.birthYear = 'Kérjük, adja meg a születési évét.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrors({ consent: 'A jelentkezés elküldéséhez el kell fogadnia az adatkezelési tájékoztatót.' });
      return;
    }
    const created = submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      employerId: job.employerId,
      companyName: job.companyName,
      country: job.country,
      answers,
    });
    setSubmittedApp(created);
  };

  if (submittedApp) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-10 text-center">
          <div className="w-14 h-14 rounded-full bg-[#47765C]/15 text-[#47765C] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-2">
            Köszönjük a jelentkezését!
          </h1>
          <p className="text-sm text-[#747A74] max-w-lg mx-auto mb-6">
            Your application has been successfully submitted in this demonstration. No real data was transmitted externally.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] text-left text-xs mb-6">
            <div>
              <span className="text-[#747A74] block">Hivatkozási szám</span>
              <span className="font-bold text-[#24483F]">{submittedApp.referenceNumber}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Pozíció</span>
              <span className="font-semibold text-[#292D2A]">{submittedApp.jobTitle}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Munkaadó</span>
              <span className="font-semibold text-[#292D2A]">{submittedApp.companyName}</span>
            </div>
            <div>
              <span className="text-[#747A74] block">Státusz</span>
              <span className="font-semibold text-[#47765C]">Beküldve (Demó)</span>
            </div>
          </div>

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
          >
            <span>Vissza az állásajánlatokhoz</span>
          </Link>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-[#292D2A] mb-3">
            Így látja a munkaadó a jelentkezését (Automatikus fordítás)
          </h2>
          <TranslationPreview
            answers={submittedApp.answers}
            jobTitle={submittedApp.jobTitle}
            companyName={submittedApp.companyName}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link
        to={`/jobs/${job.slug}`}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#747A74] hover:text-[#24483F] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Vissza az állás részleteihez</span>
      </Link>

      {/* Application Header */}
      <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#24483F]">
            Magyar nyelvű jelentkezési kérdőív
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#747A74]">
            <Clock className="w-3.5 h-3.5" />
            <span>Kb. 3 perc • Önéletrajz nem szükséges</span>
          </span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl text-[#292D2A] mb-1">
          {job.title} — {job.companyName}
        </h1>
        <p className="text-xs text-[#747A74]">
          {job.city}, {job.country} • {job.currency === 'CHF' ? 'CHF ' : '€'}
          {job.salaryMin.toLocaleString()}–{job.salaryMax.toLocaleString()}/{job.salaryFrequency}
        </p>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs font-medium text-[#747A74] mb-2">
            <span>{step}. lépés / 5</span>
            <span>{Math.round((step / 5) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-[#F7F6F1] overflow-hidden">
            <div
              className="h-full bg-[#24483F] transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8"
      >
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#292D2A] mb-4">
              1. Személyes adatok
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  Teljes név *
                </label>
                <input
                  type="text"
                  value={answers.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="pl. Kovács László"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#AD625B] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  E-mail cím *
                </label>
                <input
                  type="email"
                  value={answers.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="nev@pelda.hu"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
                {errors.email && (
                  <p className="text-xs text-[#AD625B] mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  Telefonszám *
                </label>
                <input
                  type="tel"
                  value={answers.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+36 30 123 4567"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
                {errors.phone && (
                  <p className="text-xs text-[#AD625B] mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  Jelenlegi lakóhely (város) *
                </label>
                <input
                  type="text"
                  value={answers.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="pl. Győr"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
                {errors.city && (
                  <p className="text-xs text-[#AD625B] mt-1">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  Állampolgárság
                </label>
                <input
                  type="text"
                  value={answers.nationality}
                  onChange={(e) => updateField('nationality', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                  Születési év *
                </label>
                <input
                  type="text"
                  value={answers.birthYear}
                  onChange={(e) => updateField('birthYear', e.target.value)}
                  placeholder="pl. 1992"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                />
                {errors.birthYear && (
                  <p className="text-xs text-[#AD625B] mt-1">{errors.birthYear}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl text-[#292D2A] mb-4">
              2. Munkavállalási preferenciák
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                Mikor tud munkába állni?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { val: 'immediately', label: 'Azonnal tudok kezdeni' },
                  { val: 'two_weeks', label: '2 héten belül' },
                  { val: 'one_month', label: '1 hónapon belül' },
                  { val: 'flexible', label: 'Rugalmas, megbeszélés szerint' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() =>
                      updateField(
                        'startAvailability',
                        opt.val as CandidateAnswers['startAvailability']
                      )
                    }
                    className={`p-3 rounded-lg border text-left text-sm transition-colors ${
                      answers.startAvailability === opt.val
                        ? 'border-[#24483F] bg-[#24483F]/5 font-semibold text-[#24483F]'
                        : 'border-[#E8E6DE] hover:bg-[#F7F6F1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                Milyen munkarendet keres?
              </label>
              <select
                value={answers.preferredSchedule}
                onChange={(e) =>
                  updateField(
                    'preferredSchedule',
                    e.target.value as CandidateAnswers['preferredSchedule']
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              >
                <option value="day_shift">Nappali műszak</option>
                <option value="night_shift">Éjszakai műszak</option>
                <option value="rotating_shifts">Több műszakos munkarend</option>
                <option value="flexible">Rugalmas munkarend</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Teljes vagy részmunkaidős állást keres?
                </label>
                <select
                  value={answers.employmentType}
                  onChange={(e) =>
                    updateField(
                      'employmentType',
                      e.target.value as CandidateAnswers['employmentType']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="full_time">Teljes munkaidő</option>
                  <option value="part_time">Részmunkaidő</option>
                  <option value="both">Mindkettő érdekel</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Rendelkezik saját közlekedési lehetőséggel?
                </label>
                <select
                  value={answers.ownTransport}
                  onChange={(e) =>
                    updateField(
                      'ownTransport',
                      e.target.value as CandidateAnswers['ownTransport']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="yes_car">Igen, saját autóval</option>
                  <option value="yes_license">Jogosítványom van, autóm nincs</option>
                  <option value="no">Nincs saját járművem</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl text-[#292D2A] mb-4">
              3. Szakmai tapasztalat
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                Hány év tapasztalattal rendelkezik ezen a területen?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { val: '0', label: 'Nincs még' },
                  { val: '1_2', label: '1–2 év' },
                  { val: '3_5', label: '3–5 év' },
                  { val: '5_plus', label: '5+ év' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() =>
                      updateField(
                        'yearsExperience',
                        opt.val as CandidateAnswers['yearsExperience']
                      )
                    }
                    className={`p-3 rounded-lg border text-sm transition-colors ${
                      answers.yearsExperience === opt.val
                        ? 'border-[#24483F] bg-[#24483F]/5 font-semibold text-[#24483F]'
                        : 'border-[#E8E6DE] hover:bg-[#F7F6F1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
                Milyen munkakörben dolgozott korábban?
              </label>
              <input
                type="text"
                value={answers.previousRole}
                onChange={(e) => updateField('previousRole', e.target.value)}
                placeholder="pl. Raktáros, gépkezelő, konyhai kisegítő"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                Rendelkezik releváns képesítéssel vagy jogosítvánnyal?
              </label>
              <select
                value={answers.relevantQualification}
                onChange={(e) =>
                  updateField(
                    'relevantQualification',
                    e.target.value as CandidateAnswers['relevantQualification']
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
              >
                <option value="yes">Igen</option>
                <option value="no">Nem</option>
                <option value="in_progress">Folyamatban van</option>
              </select>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl text-[#292D2A] mb-4">
              4. Gyakorlati feltételek
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Beszél németül?
                </label>
                <select
                  value={answers.germanLevel}
                  onChange={(e) =>
                    updateField(
                      'germanLevel',
                      e.target.value as CandidateAnswers['germanLevel']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="none">Nem beszélem</option>
                  <option value="basic">Alapfok (A1–A2)</option>
                  <option value="intermediate">Középfok (B1–B2)</option>
                  <option value="fluent">Felsőfok (C1)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Beszél angolul?
                </label>
                <select
                  value={answers.englishLevel}
                  onChange={(e) =>
                    updateField(
                      'englishLevel',
                      e.target.value as CandidateAnswers['englishLevel']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="none">Nem beszélem</option>
                  <option value="basic">Alapfok (A1–A2)</option>
                  <option value="intermediate">Középfok (B1–B2)</option>
                  <option value="fluent">Felsőfok (C1)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Szüksége van szállásra?
                </label>
                <select
                  value={answers.needsAccommodation}
                  onChange={(e) =>
                    updateField(
                      'needsAccommodation',
                      e.target.value as CandidateAnswers['needsAccommodation']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="yes">Igen, szállásra van szükségem</option>
                  <option value="no">Nem szükséges szállás</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292D2A] mb-2">
                  Tud hosszabb távon külföldön dolgozni?
                </label>
                <select
                  value={answers.longTermAbroad}
                  onChange={(e) =>
                    updateField(
                      'longTermAbroad',
                      e.target.value as CandidateAnswers['longTermAbroad']
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
                >
                  <option value="yes">Igen</option>
                  <option value="no">Nem</option>
                  <option value="unsure">Még nem döntöttem el</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl text-[#292D2A] mb-2">
              5. Adatok ellenőrzése és beküldés
            </h2>
            <p className="text-xs text-[#747A74] mb-4">
              Kérjük, ellenőrizze válaszait. Bármelyik lépéshez visszatérhet a módosításhoz.
            </p>

            <div className="p-4 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#747A74]">Név:</span>
                <span className="font-semibold">{answers.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">E-mail / Telefon:</span>
                <span className="font-semibold">
                  {answers.email} • {answers.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">Lakóhely:</span>
                <span className="font-semibold">{answers.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">Korábbi munkakör:</span>
                <span className="font-semibold">{answers.previousRole || 'Nincs megadva'}</span>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-xl border border-[#E8E6DE] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors({});
                }}
                className="mt-0.5 h-4 w-4 accent-[#24483F]"
              />
              <span className="text-xs text-[#292D2A] leading-relaxed">
                Hozzájárulok, hogy a megadott adataimat az EUROBRIDGE rendszere rendszerezze, lefordítsa, és a demó keretében megjelenítse a munkaadói felületen.
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-[#AD625B]">{errors.consent}</p>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-[#E8E6DE] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E8E6DE] text-sm font-medium text-[#292D2A] hover:bg-[#F7F6F1]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Előző</span>
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
            >
              <span>Következő</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F]"
            >
              <span>Jelentkezés beküldése</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
