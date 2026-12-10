import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CheckCircle2, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';

interface WizardState {
  cabinType: string;
  sizePreset: string;
  customWidth: string;
  customDepth: string;
  features: string[];
  postcode: string;
  town: string;
  accessNotes: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_STATE: WizardState = {
  cabinType: '',
  sizePreset: '',
  customWidth: '',
  customDepth: '',
  features: [],
  postcode: '',
  town: '',
  accessNotes: '',
  fullName: '',
  email: '',
  phone: '',
  message: '',
};

const CABIN_TYPES = [
  'Garden cabin',
  'Garden office',
  'Summerhouse',
  'Residential cabin',
  'Something else',
];

const SIZE_PRESETS = [
  { label: 'Small', desc: 'Approx. under 20 m²' },
  { label: 'Medium', desc: 'Approx. 20 – 45 m²' },
  { label: 'Large', desc: 'Approx. 45 m²+' },
  { label: 'Custom dimensions', desc: 'Specify your own width & depth' },
];

const FEATURE_OPTIONS = [
  'Additional windows',
  'Double doors',
  'Covered terrace',
  'Multiple rooms',
  'Insulation',
  'Custom layout',
];

export const Bespoke: React.FC = () => {
  useDocumentTitle(
    'Bespoke Cabins',
    'Outline your bespoke log cabin requirements using our interactive 5-step demonstration wizard.'
  );

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<WizardState>(() => {
    try {
      const saved = sessionStorage.getItem('ff_bespoke_wizard');
      return saved ? JSON.parse(saved) : INITIAL_STATE;
    } catch {
      return INITIAL_STATE;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('ff_bespoke_wizard', JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const toggleFeature = (feat: string) => {
    setData((prev) => ({
      ...prev,
      features: prev.features.includes(feat)
        ? prev.features.filter((f) => f !== feat)
        : [...prev.features, feat],
    }));
  };

  const nextStep = () => {
    setError('');
    if (step === 1 && !data.cabinType) {
      setError('Please select a cabin type to continue.');
      return;
    }
    if (step === 2 && !data.sizePreset) {
      setError('Please select an approximate size.');
      return;
    }
    if (step === 2 && data.sizePreset === 'Custom dimensions' && (!data.customWidth || !data.customDepth)) {
      setError('Please enter both width and depth for custom dimensions.');
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const prevStep = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!data.fullName.trim() || !data.email.trim() || !data.email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  const resetWizard = () => {
    setData(INITIAL_STATE);
    setStep(1);
    setSubmitted(false);
    setError('');
    sessionStorage.removeItem('ff_bespoke_wizard');
  };

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Bespoke Cabins' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B]">
            Your Cabin Project · Demo
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25] mt-2">
            Dream it. Design it. Make space for it.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77786F] max-w-2xl leading-relaxed">
            Explore modifications to a standard Satus Baltic model or outline a bespoke timber
            building. Availability and suitability are confirmed by the UK importer.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl border border-[#E5DED0] p-8 sm:p-12 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#35483B]/15 text-[#35483B] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-serif text-3xl text-[#252A25]">
                Demonstration Enquiry Recorded
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#77786F] max-w-lg mx-auto leading-relaxed">
                Thank you, <strong className="text-[#252A25]">{data.fullName}</strong>. This is a
                frontend-only demonstration—your selections remain locally in your browser and have
                not been sent to any server.
              </p>

              <div className="mt-8 text-left max-w-lg mx-auto bg-[#F4F1E9] rounded-xl p-5 text-sm space-y-2 border border-[#E5DED0]">
                <p>
                  <span className="text-[#77786F]">Cabin type:</span>{' '}
                  <strong>{data.cabinType}</strong>
                </p>
                <p>
                  <span className="text-[#77786F]">Size:</span>{' '}
                  <strong>
                    {data.sizePreset}
                    {data.sizePreset === 'Custom dimensions'
                      ? ` (${data.customWidth}m × ${data.customDepth}m)`
                      : ''}
                  </strong>
                </p>
                {data.features.length > 0 && (
                  <p>
                    <span className="text-[#77786F]">Features:</span>{' '}
                    <strong>{data.features.join(', ')}</strong>
                  </p>
                )}
                {data.postcode && (
                  <p>
                    <span className="text-[#77786F]">Location:</span>{' '}
                    <strong>
                      {data.town ? `${data.town}, ` : ''}
                      {data.postcode}
                    </strong>
                  </p>
                )}
              </div>

              <div className="mt-8">
                <Button onClick={resetWizard} variant="outline">
                  <RotateCcw className="w-4 h-4" />
                  <span>Start another demonstration</span>
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E5DED0] p-6 sm:p-10">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#77786F] mb-3">
                  <span>Step {step} of 5</span>
                  <span>
                    {step === 1 && 'Cabin type'}
                    {step === 2 && 'Approximate size'}
                    {step === 3 && 'Preferred features'}
                    {step === 4 && 'Site & location'}
                    {step === 5 && 'Contact & review'}
                  </span>
                </div>
                <div className="h-1.5 bg-[#E5DED0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#35483B] transition-all duration-300"
                    style={{ width: `${(step / 5) * 100}%` }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 1 && (
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25]">
                        What are you imagining?
                      </h2>
                      <p className="mt-2 text-sm text-[#77786F]">
                        Choose the type of space you&apos;d love to create.
                      </p>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CABIN_TYPES.map((type) => {
                          const selected = data.cabinType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setData({ ...data, cabinType: type })}
                              className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                                selected
                                  ? 'border-[#35483B] bg-[#35483B]/5 text-[#252A25]'
                                  : 'border-[#E5DED0] hover:border-[#B39A78]'
                              }`}
                            >
                              <span className="font-serif text-xl">{type}</span>
                              {selected && (
                                <span className="w-6 h-6 rounded-full bg-[#35483B] text-white flex items-center justify-center">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25]">
                        Approximate size
                      </h2>
                      <p className="mt-2 text-sm text-[#77786F]">
                        Select a guide footprint or enter custom dimensions.
                      </p>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {SIZE_PRESETS.map((preset) => {
                          const selected = data.sizePreset === preset.label;
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setData({ ...data, sizePreset: preset.label })}
                              className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                                selected
                                  ? 'border-[#35483B] bg-[#35483B]/5'
                                  : 'border-[#E5DED0] hover:border-[#B39A78]'
                              }`}
                            >
                              <p className="font-serif text-xl text-[#252A25]">{preset.label}</p>
                              <p className="mt-1 text-xs text-[#77786F]">{preset.desc}</p>
                            </button>
                          );
                        })}
                      </div>

                      {data.sizePreset === 'Custom dimensions' && (
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F4F1E9] border border-[#E5DED0]">
                          <div>
                            <label htmlFor="cw" className="block text-xs font-semibold uppercase tracking-wider mb-1">
                              Width (metres)
                            </label>
                            <input
                              id="cw"
                              type="number"
                              step="0.1"
                              value={data.customWidth}
                              onChange={(e) => setData({ ...data, customWidth: e.target.value })}
                              placeholder="e.g. 6.0"
                              className="w-full rounded-lg border border-[#E5DED0] bg-white px-3.5 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="cd" className="block text-xs font-semibold uppercase tracking-wider mb-1">
                              Depth (metres)
                            </label>
                            <input
                              id="cd"
                              type="number"
                              step="0.1"
                              value={data.customDepth}
                              onChange={(e) => setData({ ...data, customDepth: e.target.value })}
                              placeholder="e.g. 4.5"
                              className="w-full rounded-lg border border-[#E5DED0] bg-white px-3.5 py-2 text-sm"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25]">
                        Preferred features
                      </h2>
                      <p className="mt-2 text-sm text-[#77786F]">
                        Select any features you&apos;d like to discuss. Availability and suitability
                        require confirmation by the importer.
                      </p>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {FEATURE_OPTIONS.map((feat) => {
                          const selected = data.features.includes(feat);
                          return (
                            <button
                              key={feat}
                              type="button"
                              onClick={() => toggleFeature(feat)}
                              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                                selected
                                  ? 'border-[#35483B] bg-[#35483B]/5'
                                  : 'border-[#E5DED0] hover:border-[#B39A78]'
                              }`}
                            >
                              <span className="text-sm font-medium text-[#252A25]">{feat}</span>
                              <span
                                className={`w-5 h-5 rounded border flex items-center justify-center ${
                                  selected
                                    ? 'bg-[#35483B] border-[#35483B] text-white'
                                    : 'border-[#77786F]/40'
                                }`}
                              >
                                {selected && <Check className="w-3.5 h-3.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25]">
                        Site and delivery location
                      </h2>
                      <p className="mt-2 text-sm text-[#77786F]">
                        Optional details to help the UK importer assess delivery access.
                      </p>
                      <div className="mt-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="wiz-postcode" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                              UK Postcode
                            </label>
                            <input
                              id="wiz-postcode"
                              type="text"
                              value={data.postcode}
                              onChange={(e) => setData({ ...data, postcode: e.target.value })}
                              placeholder="e.g. GU1 4AB"
                              className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="wiz-town" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                              Town / City
                            </label>
                            <input
                              id="wiz-town"
                              type="text"
                              value={data.town}
                              onChange={(e) => setData({ ...data, town: e.target.value })}
                              placeholder="e.g. Guildford"
                              className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="wiz-access" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                            Site access notes
                          </label>
                          <textarea
                            id="wiz-access"
                            rows={3}
                            value={data.accessNotes}
                            onChange={(e) => setData({ ...data, accessNotes: e.target.value })}
                            placeholder="e.g. Narrow lane, side gate width, or sloped garden..."
                            className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <form id="bespoke-final-form" onSubmit={handleSubmit}>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#252A25]">
                        Contact details &amp; review
                      </h2>
                      <p className="mt-2 text-sm text-[#77786F]">
                        Review your selections below and enter your details for the demonstration.
                      </p>

                      {/* Summary Box */}
                      <div className="mt-5 p-4 rounded-xl bg-[#F4F1E9] border border-[#E5DED0] text-sm space-y-1.5">
                        <div className="flex justify-between">
                          <span className="text-[#77786F]">Type:</span>
                          <span className="font-medium">{data.cabinType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#77786F]">Size:</span>
                          <span className="font-medium">
                            {data.sizePreset}
                            {data.sizePreset === 'Custom dimensions'
                              ? ` (${data.customWidth}m × ${data.customDepth}m)`
                              : ''}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#77786F]">Features:</span>
                          <span className="font-medium">
                            {data.features.length > 0 ? data.features.join(', ') : 'None selected'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="wiz-name" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                              Full Name *
                            </label>
                            <input
                              id="wiz-name"
                              type="text"
                              required
                              value={data.fullName}
                              onChange={(e) => setData({ ...data, fullName: e.target.value })}
                              className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="wiz-email" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                              Email Address *
                            </label>
                            <input
                              id="wiz-email"
                              type="email"
                              required
                              value={data.email}
                              onChange={(e) => setData({ ...data, email: e.target.value })}
                              className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="wiz-phone" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                            Telephone (Optional)
                          </label>
                          <input
                            id="wiz-phone"
                            type="tel"
                            value={data.phone}
                            onChange={(e) => setData({ ...data, phone: e.target.value })}
                            className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="wiz-msg" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                            Additional Message
                          </label>
                          <textarea
                            id="wiz-msg"
                            rows={3}
                            value={data.message}
                            onChange={(e) => setData({ ...data, message: e.target.value })}
                            className="w-full rounded-lg border border-[#E5DED0] px-4 py-2.5 text-sm"
                          />
                        </div>
                      </div>
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && <p className="mt-4 text-xs font-medium text-red-700">{error}</p>}

              {/* Wizard Footer Controls */}
              <div className="mt-8 pt-6 border-t border-[#E5DED0] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={prevStep}>
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </Button>
                  )}
                  <button
                    type="button"
                    onClick={resetWizard}
                    className="text-xs text-[#77786F] hover:text-[#252A25] underline underline-offset-4 cursor-pointer"
                  >
                    Start again
                  </button>
                </div>

                {step < 5 ? (
                  <Button type="button" variant="primary" onClick={nextStep}>
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button type="submit" form="bespoke-final-form" variant="primary" withArrow>
                    Submit demonstration enquiry
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
