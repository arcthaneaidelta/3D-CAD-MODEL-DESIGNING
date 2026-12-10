import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

type VatScenario = 'eu_reverse_charge' | 'domestic_hu' | 'non_eu_ch';

export const BillingPage: React.FC = () => {
  const {
    packages,
    selectedPackageId,
    setSelectedPackageId,
    employers,
    activeEmployerId,
    jobs,
    pendingJobIdForBilling,
    completeJobPayment,
  } = useAppStore();

  const employer = employers.find((e) => e.id === activeEmployerId) || employers[0];
  const selectedPkg = packages.find((p) => p.id === selectedPackageId) || packages[1];
  const pendingJob = pendingJobIdForBilling
    ? jobs.find((j) => j.id === pendingJobIdForBilling)
    : undefined;

  const [vatScenario, setVatScenario] = useState<VatScenario>(
    employer.country === 'Switzerland' ? 'non_eu_ch' : 'eu_reverse_charge'
  );
  const [processing, setProcessing] = useState(false);
  const [completedTxRef, setCompletedTxRef] = useState<string | null>(null);

  const subtotal = selectedPkg.priceEur;
  const vatRate = vatScenario === 'domestic_hu' ? 0.27 : 0;
  const vatAmount = Math.round(subtotal * vatRate * 100) / 100;
  const total = subtotal + vatAmount;

  const vatLabel =
    vatScenario === 'eu_reverse_charge'
      ? 'Reverse charge — VAT to be accounted for by the recipient.'
      : vatScenario === 'domestic_hu'
      ? 'Domestic standard VAT (27% illustrative rate)'
      : 'Non-EU export of services (0% illustrative VAT)';

  const handleConfirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      const tx = completeJobPayment({
        employerId: employer.id,
        packageId: selectedPkg.id,
        jobId: pendingJob?.id,
        subtotalEur: subtotal,
        vatRate,
        vatAmountEur: vatAmount,
        totalEur: total,
        vatTreatment: vatLabel,
      });
      setProcessing(false);
      setCompletedTxRef(tx.reference);
    }, 900);
  };

  if (completedTxRef) {
    return (
      <div className="max-w-2xl bg-white border border-[#E8E6DE] rounded-2xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#47765C]/15 text-[#47765C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl text-[#292D2A]">
          Demo Payment Completed
        </h1>
        <p className="text-sm text-[#747A74]">
          Transaction Reference: <strong>{completedTxRef}</strong>. Your listing is now{' '}
          <strong>Pending Review</strong> and visible in the Admin Moderation Queue.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link
            to="/employer/dashboard"
            className="px-5 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-semibold"
          >
            Return to Employer Dashboard
          </Link>
          <Link
            to="/admin/jobs"
            className="px-5 py-2.5 rounded-lg border border-[#E8E6DE] text-xs font-semibold text-[#292D2A]"
          >
            Open Admin Moderation Queue →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#292D2A] mb-1">
          Package & Checkout Simulation
        </h1>
        <p className="text-sm text-[#747A74]">
          Conceptual Stripe checkout & EU VAT demonstration. No real payment is processed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Package & VAT */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#E8E6DE] rounded-xl p-6">
            <h2 className="font-serif text-xl text-[#292D2A] mb-4">
              1. Select Listing Package
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {packages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    selectedPkg.id === pkg.id
                      ? 'border-[#24483F] bg-[#24483F]/5'
                      : 'border-[#E8E6DE] hover:bg-[#F7F6F1]'
                  }`}
                >
                  <p className="font-semibold text-sm text-[#292D2A]">{pkg.name}</p>
                  <p className="font-serif text-2xl text-[#24483F] mt-1">€{pkg.priceEur}</p>
                  <p className="text-[11px] text-[#747A74] mt-1">
                    {pkg.listingsCount} listing(s) • {pkg.durationDays} days
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E8E6DE] rounded-xl p-6 space-y-4">
            <h2 className="font-serif text-xl text-[#292D2A]">
              2. EU VAT Handling Simulation
            </h2>
            <p className="text-xs text-[#747A74]">
              Illustrative tax scenarios for demonstration only.
            </p>
            <div className="space-y-2">
              {[
                {
                  id: 'eu_reverse_charge' as VatScenario,
                  label: 'Cross-border EU B2B (DE / AT / NL) — Reverse Charge (0%)',
                },
                {
                  id: 'domestic_hu' as VatScenario,
                  label: 'Domestic Standard VAT Example (27%)',
                },
                {
                  id: 'non_eu_ch' as VatScenario,
                  label: 'Non-EU Employer Example (Switzerland — 0%)',
                },
              ].map((sc) => (
                <label
                  key={sc.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[#E8E6DE] cursor-pointer text-xs font-medium"
                >
                  <input
                    type="radio"
                    name="vatScenario"
                    checked={vatScenario === sc.id}
                    onChange={() => setVatScenario(sc.id)}
                    className="accent-[#24483F]"
                  />
                  <span>{sc.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Stripe-style Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[#E8E6DE] rounded-2xl p-6 space-y-5 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E6DE]">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24483F]">
                <CreditCard className="w-4 h-4" />
                <span>Stripe Checkout (Demo)</span>
              </span>
              <ShieldCheck className="w-4 h-4 text-[#47765C]" />
            </div>

            {pendingJob && (
              <div className="p-3 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs">
                <span className="text-[#747A74]">Listing: </span>
                <span className="font-semibold text-[#292D2A]">{pendingJob.title}</span>
              </div>
            )}

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#747A74]">Company</span>
                <span className="font-semibold">{employer.legalName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">Package</span>
                <span className="font-semibold">{selectedPkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">Subtotal</span>
                <span className="font-semibold">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747A74]">VAT ({Math.round(vatRate * 100)}%)</span>
                <span className="font-semibold">€{vatAmount.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-[#747A74] italic">{vatLabel}</p>
              <div className="pt-3 border-t border-[#E8E6DE] flex justify-between text-base font-bold text-[#24483F]">
                <span>Total (Demo)</span>
                <span>€{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={processing}
              onClick={handleConfirmPayment}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] disabled:opacity-70 transition-colors"
            >
              {processing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Demo Payment...</span>
                </>
              ) : (
                <span>Confirm Demo Payment</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
