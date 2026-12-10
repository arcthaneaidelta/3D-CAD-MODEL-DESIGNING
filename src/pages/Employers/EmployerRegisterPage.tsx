import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Country, EmployerDocument } from '../../types';

export const EmployerRegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerEmployer } = useAppStore();

  const [legalName, setLegalName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [country, setCountry] = useState<Country>('Germany');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [businessType, setBusinessType] = useState('Logistics & Warehousing');
  const [documents, setDocuments] = useState<EmployerDocument[]>([
    {
      id: 'demo-doc-1',
      name: 'company_registration_extract_demo.pdf',
      type: 'application/pdf',
      size: '1.2 MB',
      category: 'registration',
      uploadedAt: new Date().toISOString().split('T')[0],
    },
  ]);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const added: EmployerDocument[] = Array.from(files).map((f, i) => ({
      id: `doc-${Date.now()}-${i}`,
      name: f.name,
      type: f.type || 'application/pdf',
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
      category: 'business',
      uploadedAt: new Date().toISOString().split('T')[0],
    }));
    setDocuments((prev) => [...prev, ...added]);
  };

  const removeDoc = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!legalName.trim() || !registrationNumber.trim() || !contactEmail.trim()) {
      setError('Please complete all required company and contact fields.');
      return;
    }
    registerEmployer({
      legalName,
      registrationNumber,
      vatNumber: vatNumber || 'DE000000000',
      country,
      address: address || 'Industriestraße 10',
      postalCode: postalCode || '80331',
      city: city || 'Munich',
      contactPerson: contactPerson || 'HR Manager',
      contactEmail,
      contactPhone: contactPhone || '+49 89 0000 000',
      website: website || 'https://example-demo.eu',
      businessType,
      documents,
    });
    navigate('/employer/verification');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#24483F] mb-2">
          <ShieldCheck className="w-4 h-4" />
          <span>Employer Onboarding & KYB</span>
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#292D2A] mb-2">
          Register your company
        </h1>
        <p className="text-sm text-[#747A74]">
          Submit your business details and verification documents. Files remain in local browser state only.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E8E6DE] rounded-2xl p-6 sm:p-8 space-y-6"
      >
        {error && (
          <div className="p-3 rounded-lg bg-[#AD625B]/10 border border-[#AD625B]/30 text-xs text-[#AD625B] font-medium">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Company legal name *
            </label>
            <input
              type="text"
              value={legalName}
              onChange={(e) => setLegalName(e.target.value)}
              placeholder="e.g. Example Logistik GmbH"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Registration number *
            </label>
            <input
              type="text"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              placeholder="e.g. HRB 123456"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              VAT identification number
            </label>
            <input
              type="text"
              value={vatNumber}
              onChange={(e) => setVatNumber(e.target.value)}
              placeholder="e.g. DE123456789"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Country *
            </label>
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
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Business type
            </label>
            <input
              type="text"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Munich"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Postal code
            </label>
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="e.g. 80331"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Company address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street and number"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Contact person
            </label>
            <input
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="Full name"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Contact email *
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="hr@company-demo.de"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Contact phone
            </label>
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+49 89 1234 567"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292D2A] mb-1.5">
              Company website
            </label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://company-demo.de"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-sm"
            />
          </div>
        </div>

        {/* Document Upload Simulation */}
        <div className="pt-4 border-t border-[#E8E6DE]">
          <label className="block text-xs font-semibold text-[#292D2A] mb-2">
            Verification Documents (Demo — not transmitted to any server)
          </label>
          <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-[#E8E6DE] bg-[#F7F6F1]/60 hover:border-[#24483F]/50 cursor-pointer transition-colors mb-4">
            <Upload className="w-6 h-6 text-[#24483F] mb-2" />
            <span className="text-xs font-semibold text-[#292D2A]">
              Select registration, VAT, or business document
            </span>
            <span className="text-[11px] text-[#747A74] mt-0.5">
              PDF, PNG, or JPG (local browser preview only)
            </span>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {documents.length > 0 && (
            <div className="space-y-2">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-[#24483F] shrink-0" />
                    <span className="font-medium truncate">{doc.name}</span>
                    <span className="text-[#747A74] shrink-0">({doc.size})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDoc(doc.id)}
                    className="p-1 text-[#747A74] hover:text-[#AD625B]"
                    aria-label="Remove document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#24483F] text-white text-sm font-semibold hover:bg-[#1B362F] transition-colors"
        >
          <span>Submit Verification (Demo)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
