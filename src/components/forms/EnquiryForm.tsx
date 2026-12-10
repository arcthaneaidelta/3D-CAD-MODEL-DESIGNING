import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2 } from 'lucide-react';
import { CABINS } from '../../data/products';
import { Button } from '../common/Button';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  cabinInterest: z.string().optional(),
  postcode: z.string().optional(),
  message: z.string().min(10, 'Please tell us a little about your project (at least 10 characters)'),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultCabin?: string;
  onSuccess?: () => void;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ defaultCabin = '', onSuccess }) => {
  const [submittedData, setSubmittedData] = useState<EnquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      cabinInterest: defaultCabin,
    },
  });

  useEffect(() => {
    setValue('cabinInterest', defaultCabin);
  }, [defaultCabin, setValue]);

  const onSubmit = (data: EnquiryValues) => {
    setSubmittedData(data);
    onSuccess?.();
  };

  if (submittedData) {
    return (
      <div className="py-6 text-center">
        <div className="w-12 h-12 rounded-full bg-[#35483B]/15 text-[#35483B] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="font-serif text-2xl text-[#252A25]">Demonstration Enquiry Recorded</h4>
        <p className="mt-2 text-sm text-[#77786F] max-w-md mx-auto leading-relaxed">
          Thank you, <span className="text-[#252A25] font-medium">{submittedData.fullName}</span>.
          This is a frontend-only demonstration—no personal data has been transmitted to a server.
        </p>
        {submittedData.cabinInterest && (
          <p className="mt-3 text-xs uppercase tracking-wider text-[#35483B] font-semibold">
            Selected model: {submittedData.cabinInterest}
          </p>
        )}
        <div className="mt-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmittedData(null);
              reset();
            }}
          >
            Send another demonstration enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            {...register('fullName')}
            className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
            placeholder="e.g. Eleanor Vance"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            {...register('email')}
            className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
            placeholder="eleanor@example.co.uk"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
            Telephone (Optional)
          </label>
          <input
            id="enq-phone"
            type="tel"
            {...register('phone')}
            className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
            placeholder="UK phone number"
          />
        </div>

        <div>
          <label htmlFor="enq-cabin" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
            Cabin of Interest
          </label>
          <select
            id="enq-cabin"
            {...register('cabinInterest')}
            className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
          >
            <option value="">General / Undecided</option>
            <option value="Bespoke Design">Bespoke Cabin Design</option>
            {CABINS.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.dimensions.width} × {c.dimensions.depth} m)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-postcode" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
          UK Postcode / Town (Optional)
        </label>
        <input
          id="enq-postcode"
          type="text"
          {...register('postcode')}
          className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
          placeholder="e.g. GL54 or Cheltenham"
        />
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-semibold uppercase tracking-wider text-[#252A25] mb-1.5">
          Project Details *
        </label>
        <textarea
          id="enq-message"
          rows={4}
          {...register('message')}
          className="w-full rounded-lg border border-[#E5DED0] bg-white px-4 py-2.5 text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none"
          placeholder="Tell us how you plan to use the cabin, preferred dimensions, or any questions..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>}
      </div>

      <p className="text-[11px] text-[#77786F]">
        Demo notice: This form validates locally in your browser and does not transmit data externally.
      </p>

      <div className="pt-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto" withArrow>
          Submit Demonstration Enquiry
        </Button>
      </div>
    </form>
  );
};
