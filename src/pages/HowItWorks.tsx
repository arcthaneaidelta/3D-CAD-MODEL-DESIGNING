import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';
import { useEnquiry } from '../app/EnquiryContext';
import { DEMO_CONFIG } from '../config/demo';

const STAGES = [
  {
    num: '01',
    title: 'Find your cabin',
    desc: 'Explore the collection and discover a standard Satus Baltic model that fits your intended use—or note down ideas for a bespoke footprint.',
  },
  {
    num: '02',
    title: 'Discuss the details',
    desc: 'Discuss specifications, dimensions, wall thickness, glazing, and optional features with the UK importer.',
  },
  {
    num: '03',
    title: 'Receive your quotation',
    desc: 'The UK business reviews your enquiry and site access details to prepare a tailored quotation.',
  },
  {
    num: '04',
    title: 'Production and preparation',
    desc: `Manufacturing is undertaken in Lithuania by ${DEMO_CONFIG.manufacturerName}, subject to the confirmed order and agreed arrangements.`,
  },
  {
    num: '05',
    title: 'Delivery and assembly',
    desc: 'Delivery logistics and assembly arrangements are coordinated and confirmed directly by the UK importer.',
  },
];

export const HowItWorks: React.FC = () => {
  useDocumentTitle(
    'How It Works',
    'From selecting a log cabin to quotation, manufacturing by Satus Baltic, and UK delivery arrangements.'
  );
  const { openEnquiry } = useEnquiry();

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'How It Works' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B] mb-3">
            The Process
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25] max-w-3xl">
            From first idea to your garden.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77786F] max-w-2xl leading-relaxed">
            A clear, unhurried five-stage journey—combining UK-based guidance with precision
            Lithuanian manufacturing.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {STAGES.map((stage) => (
              <div
                key={stage.num}
                className="bg-white rounded-2xl border border-[#E5DED0] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#B39A78]">
                    STAGE {stage.num}
                  </span>
                  <h2 className="font-serif text-2xl text-[#252A25] mt-3">{stage.title}</h2>
                  <p className="mt-3 text-sm text-[#77786F] leading-relaxed">{stage.desc}</p>
                </div>
                <div className="mt-6 h-[2px] w-10 bg-[#35483B]" />
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button onClick={() => openEnquiry()} variant="primary" size="lg" withArrow>
              Start your enquiry
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
