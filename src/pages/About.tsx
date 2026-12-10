import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';
import { DEMO_CONFIG } from '../config/demo';
import { useEnquiry } from '../app/EnquiryContext';

export const About: React.FC = () => {
  useDocumentTitle(
    'About Us',
    'Learn about FIELD & FOREST, our UK importer concept, and our manufacturing partnership with Satus Baltic.'
  );
  const { openEnquiry } = useEnquiry();

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B] mb-3">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25] max-w-3xl leading-[1.08]">
            Bringing architectural Nordic timber buildings to UK gardens.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#77786F] max-w-2xl leading-relaxed">
            Working with {DEMO_CONFIG.manufacturerName}, a Lithuanian timber building manufacturer
            established in {DEMO_CONFIG.manufacturerFounded}, we bring thoughtfully designed log
            cabins to customers across the United Kingdom.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5DED0]">
            <img
              src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85"
              alt="Nordic timber cabin in a natural landscape"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252A25]">
              Clear roles: UK guidance, Lithuanian craftsmanship.
            </h2>
            <p className="text-base text-[#77786F] leading-relaxed">
              {DEMO_CONFIG.brandFullName} is a demonstration identity for an independent UK
              importer. Rather than operating a factory in the UK, we act as your dedicated UK
              point of contact—helping you choose a model, discuss customisations, and request a
              tailored quotation.
            </p>
            <p className="text-base text-[#77786F] leading-relaxed">
              Manufacturing is undertaken in Lithuania by {DEMO_CONFIG.manufacturerName}, which has
              delivered more than {DEMO_CONFIG.manufacturerDelivered} timber buildings across Europe
              since {DEMO_CONFIG.manufacturerFounded} using FSC-certified Nordic spruce and pine.
            </p>
            <div className="p-5 rounded-xl bg-[#E5DED0]/60 border border-[#E5DED0] text-xs text-[#252A25] leading-relaxed">
              <strong>Client Placeholder Notice:</strong> Specific UK company registration,
              years in operation, showroom details, and local warranty terms will be inserted here
              once supplied by the UK importer.
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button to="/cabins" variant="primary" withArrow>
                Explore the collection
              </Button>
              <Button variant="outline" onClick={() => openEnquiry()}>
                Speak with our team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
