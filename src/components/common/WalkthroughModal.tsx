import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Briefcase, Shield, UserCheck, X, ArrowRight } from 'lucide-react';
import { useAppStore, WalkthroughId } from '../../store/useAppStore';

interface WalkthroughModalProps {
  open: boolean;
  onClose: () => void;
}

const WALKTHROUGHS: {
  id: WalkthroughId;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  startRoute: string;
  steps: string[];
}[] = [
  {
    id: 'candidate',
    title: 'Walkthrough A — Candidate Journey',
    subtitle: 'Discover jobs, filter by Germany, and submit the Hungarian questionnaire.',
    icon: <UserCheck className="w-5 h-5 text-[#24483F]" />,
    startRoute: '/jobs?country=Germany',
    steps: [
      'Filter jobs by Germany',
      'Open a job detail page',
      'Complete the 5-step Hungarian questionnaire',
      'View the translated German/English summary',
    ],
  },
  {
    id: 'employer',
    title: 'Walkthrough B — Employer Journey',
    subtitle: 'Register a company, submit KYB documents, create a job, and simulate payment.',
    icon: <Briefcase className="w-5 h-5 text-[#24483F]" />,
    startRoute: '/for-employers',
    steps: [
      'Explore employer onboarding & packages',
      'Register company & upload KYB documents',
      'Create a job listing & complete demo checkout',
      'Monitor Pending Review status in dashboard',
    ],
  },
  {
    id: 'admin',
    title: 'Walkthrough C — Admin Journey',
    subtitle: 'Verify employers, moderate paid job listings, and publish to the marketplace.',
    icon: <Shield className="w-5 h-5 text-[#24483F]" />,
    startRoute: '/admin',
    steps: [
      'Review pending employer verification',
      'Approve Helvetia Cargo AG',
      'Moderate pending job listings',
      'Approve & publish to public job search',
    ],
  },
];

export const WalkthroughModal: React.FC<WalkthroughModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const setActiveWalkthrough = useAppStore((s) => s.setActiveWalkthrough);

  if (!open) return null;

  const startWalkthrough = (id: WalkthroughId, route: string) => {
    setActiveWalkthrough(id);
    onClose();
    navigate(route);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="bg-[#F7F6F1] border border-[#E8E6DE] rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B87962] mb-1">
              <Compass className="w-4 h-4" />
              <span>Interactive Evaluation</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292D2A]">
              Explore EUROBRIDGE Demo
            </h2>
            <p className="text-sm text-[#747A74] mt-1">
              Choose a guided journey to test the connected candidate, employer, and admin workflows.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#747A74] hover:bg-white border border-transparent hover:border-[#E8E6DE]"
            aria-label="Close demo guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WALKTHROUGHS.map((w) => (
            <div
              key={w.id}
              className="bg-white border border-[#E8E6DE] rounded-xl p-5 flex flex-col justify-between hover:border-[#24483F]/50 transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#F7F6F1] flex items-center justify-center mb-4">
                  {w.icon}
                </div>
                <h3 className="font-semibold text-sm text-[#292D2A] mb-1.5">{w.title}</h3>
                <p className="text-xs text-[#747A74] leading-relaxed mb-4">{w.subtitle}</p>
                <ol className="space-y-1.5 mb-5">
                  {w.steps.map((step, idx) => (
                    <li key={idx} className="text-xs text-[#292D2A] flex items-start gap-2">
                      <span className="text-[#82998A] font-semibold">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <button
                type="button"
                onClick={() => startWalkthrough(w.id, w.startRoute)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F] transition-colors"
              >
                <span>Start Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
